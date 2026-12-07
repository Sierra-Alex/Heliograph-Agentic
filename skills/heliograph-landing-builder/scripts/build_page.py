#!/usr/bin/env python3
"""Build a single-file Heliograph landing page from a page spec.

    python3 build_page.py spec.json [-o out.html] [--ds-root PATH] [--check]

The spec lists Heliograph sections in page order. Every component name, prop
name and enum value is validated against the component's own `.d.ts` contract,
so nothing outside the design system can be rendered. Copy is linted against
the Heliograph voice rules. `--check` validates without writing a file.

Spec shape:
{
  "title": "Session Replay for Product Teams",
  "description": "One-sentence meta description.",
  "hue": "purple",                      # optional, defaults to purple
  "sections": [
    {"component": "LimitedTopNav", "props": {...}},
    {"component": "SmHero", "props": {...}, "media": {"spot": "session-replay"}},
    ...
  ]
}

`media` fills a section's image / video slot (its `children`):
  {"spot": "analytics" | "experiments" | "metric-trees" | "session-replay" | "agent-panel"}
  {"image": "path/to/file.png", "alt": "..."}         -- embedded as a data URI
  {"video": "path/to/file.mp4"}                       -- embedded as a data URI
  {"embed": "https://www.youtube.com/embed/<id>", "title": "..."}
"""
import argparse, base64, json, mimetypes, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_DS_ROOT = os.path.normpath(os.path.join(HERE, "..", "..", ".."))

HUES = ["purple", "pool", "mint", "lava", "mustard", "grass"]

# Page-level sections a landing page may use. Patterns are only reachable
# through these sections; they are never placed on the page directly.
SECTIONS = [
    "FullTopNav", "LimitedTopNav", "LgHero", "SmHero",
    "ZLayout", "LgProductSection", "MdProductCardLockup", "LgProductCard",
    "SmContentCardLockup", "LgContentCallout", "VideoLockup", "StatLockup",
    "Quotes", "FAQs", "Footer",
]
NAVS = {"FullTopNav", "LimitedTopNav"}
HEROES = {"LgHero", "SmHero"}

# Sections whose `children` slot accepts media.
MEDIA_SLOTS = {"LgHero", "SmHero", "ZLayout", "LgProductSection", "LgProductCard",
               "LgContentCallout", "VideoLockup", "Quotes"}

# Props the builder owns. Authors never set these.
BUILDER_PROPS = {"desktopSize", "viewport", "children", "className", "onNavigate",
                 "onSelect", "logoSrc", "caretSrc", "burgerSrc"}

SPOTS = {
    "analytics": ("ANALYTICS_KF", "ANALYTICS_MARKUP"),
    "experiments": ("EXPERIMENTS_KF", "EXPERIMENTS_MARKUP"),
    "metric-trees": ("METRIC_TREES_KF", "METRIC_TREES_MARKUP"),
    "session-replay": ("SESSION_REPLAY_KF", "SESSION_REPLAY_MARKUP"),
    "agent-panel": None,
}

# Sections / variants that exist in Heliograph but currently render copy the
# author cannot replace (verified by rendering). Blocked until the component
# exposes the missing prop. Keep in sync with reference/sections.md.
BLOCKED = {
    "SmContentCardLockup": "each card renders fixed \"Click Me\" buttons",
}
BLOCKED_CONTENT = {  # LgContentCallout.content
    "quote": "renders a fixed lorem-ipsum quote and \"Full Name - Job Title\"",
    "form": "renders a fixed \"Click Me\" submit button",
    "stats": "renders a fixed \"00 X\" stat",
    "logos": "renders grey placeholder logos",
}

# Copy that renders as placeholder when the author leaves a prop unset.
# Each entry: prop -> condition(props) under which the prop is visible.
always = lambda p: True
REQUIRED_COPY = {
    "LgHero": {"headline": always, "subhead": always},
    "SmHero": {"tagText": always, "headline": always, "subhead": always},
    "ZLayout": {"tagText": always, "headline": always, "subhead": always},
    "LgProductSection": {"headline": always},
    "MdProductCardLockup": {"headline": always, "subhead": always},
    "LgProductCard": {"tagText": always, "headline": always, "subhead": always,
                      "primaryLabel": always, "secondaryLabel": always},
    "SmContentCardLockup": {"headline": lambda p: p.get("includeHeadline", True),
                            "tagText": lambda p: p.get("includeHeadline", True)},
    "LgContentCallout": {"tagText": always, "headline": always},
    "VideoLockup": {k: (lambda p: p.get("includeHeadline", False))
                    for k in ("tagText", "headline", "subhead", "primaryLabel")},
    "StatLockup": {k: (lambda p: p.get("addHeadline", False))
                   for k in ("tagText", "headline", "subhead", "primaryLabel", "secondaryLabel")},
    "LimitedTopNav": {"primaryLabel": lambda p: p.get("desktopSize", "login-primary-secondary") != "empty",
                      "secondaryLabel": lambda p: p.get("desktopSize", "login-primary-secondary")
                      in ("login-primary-secondary", "primary-secondary")},
    "Footer": {"ctaHeadline": lambda p: p.get("includeCta", True),
               "ctaSubhead": lambda p: p.get("includeCta", True)},
}

PLACEHOLDER_RE = re.compile(r"(?i)\b(bacon|ipsum|lorem|goes here|click me|brisket|prosciutto|placeholder|example co|tbd|tk|xx+)\b")
BANNED_RE = re.compile(r"(?i)\b(unlock\w*|supercharg\w*|revolutioni[sz]\w*)\b")
EMOJI_RE = re.compile("[\U0001F300-\U0001FAFF\U00002600-\U000027BF\U0001F000-\U0001F2FF️]")
HEADLINE_KEYS = {"headline", "ctaHeadline", "title"}
BUTTON_KEYS = {"primaryLabel", "secondaryLabel", "ctaLabel"}
SMALL_WORDS = {"a", "an", "the", "and", "or", "for", "of", "to", "in", "on", "at", "by", "with"}


# ---------------------------------------------------------------- contracts

def parse_contract(path):
    """Return {prop: allowed} from a .d.ts. allowed is a list of literals or None (free)."""
    src = open(path).read()
    m = re.search(r"interface \w+Props[^{]*\{(.*)\n\}", src, re.S)
    body = m.group(1) if m else ""
    body = re.sub(r"/\*.*?\*/", "", body, flags=re.S)
    body = body.replace("=>", " returns ")
    props, depth, buf = {}, 0, ""
    for ch in body:  # split top-level members on ';'
        depth += ch in "{(<[" ; depth -= ch in "})>]"
        if ch == ";" and depth == 0:
            mm = re.match(r"\s*(\w+)\??\s*:\s*(.+)", buf.strip(), re.S)
            if mm:
                name, typ = mm.group(1), mm.group(2).strip()
                lits = re.findall(r'"([^"]*)"|\b(\d+)\b', typ)
                pure = re.fullmatch(r'\s*(("[^"]*"|\d+)\s*\|?\s*)+', typ)
                if pure:
                    props[name] = [s if s else int(n) for s, n in lits]
                elif typ == "boolean":
                    props[name] = [True, False]
                else:
                    props[name] = None
            buf = ""
        else:
            buf += ch
    return props


def load_contracts(ds_root):
    out = {}
    for name in SECTIONS:
        out[name] = parse_contract(os.path.join(ds_root, "components", "sections", name + ".d.ts"))
    return out


def hue_prop(contract):
    for k, v in contract.items():
        if isinstance(v, list) and set(v) == set(HUES):
            return k
    return None


# ---------------------------------------------------------------- validation

def title_case_ok(label):
    words = label.split()
    return all(w[0].isupper() or w.lower() in SMALL_WORDS or not w[0].isalpha()
               for i, w in enumerate(words)) and words and words[0][0].isupper()


def lint_copy(where, key, text, errors, warnings, in_faq_question=False):
    if PLACEHOLDER_RE.search(text):
        errors.append(f"{where}.{key}: placeholder copy \"{text[:40]}\" must be replaced")
    if "!" in text:
        errors.append(f"{where}.{key}: no exclamation marks")
    if BANNED_RE.search(text):
        errors.append(f"{where}.{key}: banned word \"{BANNED_RE.search(text).group(0)}\"")
    if EMOJI_RE.search(text):
        errors.append(f"{where}.{key}: no emoji")
    if re.search(r"\bmixpanel\b", text) and "Mixpanel" not in text.replace("mixpanel", ""):
        errors.append(f"{where}.{key}: \"Mixpanel\" must be capitalised")
    if text.rstrip().endswith("?") and not in_faq_question:
        errors.append(f"{where}.{key}: no rhetorical questions")
    if key in HEADLINE_KEYS:
        t = text.strip()
        if t.endswith(".") and not re.search(r"[,;:]", t[:-1]) and t.count(". ") == 0:
            errors.append(f"{where}.{key}: single-clause headline must not end with a period")
        if len(t) > 70:
            warnings.append(f"{where}.{key}: headline is {len(t)} chars — aim for one line (~60)")
    if key in BUTTON_KEYS:
        if len(text.split()) < 5 and not title_case_ok(text):
            errors.append(f"{where}.{key}: button label \"{text}\" must be Title Case")


def walk_copy(where, key, value, errors, warnings, faq=False):
    if isinstance(value, str):
        lint_copy(where, key, value, errors, warnings, in_faq_question=faq and key == "question")
    elif isinstance(value, list):
        for i, v in enumerate(value):
            walk_copy(f"{where}.{key}[{i}]", key, v, errors, warnings, faq)
    elif isinstance(value, dict):
        for k, v in value.items():
            walk_copy(where, k, v, errors, warnings, faq)


def validate(spec, contracts, spec_dir):
    errors, warnings = [], []
    hue = spec.get("hue", "purple")
    if hue not in HUES:
        errors.append(f"hue \"{hue}\" is not a Heliograph hue ({', '.join(HUES)})")
    if not spec.get("title"):
        errors.append("title is required")
    sections = spec.get("sections") or []
    if not sections:
        errors.append("sections is empty")

    names = [s.get("component") for s in sections]
    heroes = [n for n in names if n in HEROES]
    if len(heroes) != 1:
        errors.append(f"page needs exactly one hero (LgHero or SmHero); found {len(heroes)}")
    if names and names[-1] != "Footer":
        errors.append("the last section must be Footer")
    if "LgHero" in names and any(n in NAVS for n in names):
        errors.append("LgHero includes FullTopNav already — remove the separate nav")
    if "SmHero" in names and any(n in NAVS for n in names):
        hero_props = next(s.get("props", {}) for s in sections if s.get("component") == "SmHero")
        if hero_props.get("includeNav", True):
            errors.append("SmHero includes FullTopNav by default — set includeNav:false when using a separate nav")

    for i, sec in enumerate(sections):
        name = sec.get("component")
        where = f"sections[{i}] {name}"
        if name not in contracts:
            errors.append(f"{where}: not a Heliograph section. Allowed: {', '.join(SECTIONS)}")
            continue
        contract, props = contracts[name], sec.get("props", {})
        if name in BLOCKED:
            errors.append(f"{where}: not usable yet — {BLOCKED[name]}")
        if name == "LgContentCallout" and props.get("content", "bullets") in BLOCKED_CONTENT:
            errors.append(f"{where}.content: \"{props.get('content')}\" not usable yet — "
                          f"{BLOCKED_CONTENT[props['content']]}. Use \"bullets\".")
        if name == "LgContentCallout" and props.get("content", "bullets") == "bullets" and not props.get("items"):
            errors.append(f"{where}.items: provide bullet points")
        if name == "SmHero":
            warnings.append(f"{where}: SmHero renders its headline as <h2>, so the page has no <h1> (SEO gap)")
        if name == "LgHero" and not props.get("logos"):
            warnings.append(f"{where}: no logos given, so the strip under the headline shows placeholder boxes")
        for k, v in props.items():
            if k in BUILDER_PROPS and not (name == "LimitedTopNav" and k == "desktopSize"):
                errors.append(f"{where}.{k}: set by the builder — remove it")
            elif k not in contract:
                errors.append(f"{where}.{k}: not a prop of {name}. Allowed: {', '.join(sorted(set(contract) - BUILDER_PROPS))}")
            elif contract[k] is not None and v not in contract[k]:
                errors.append(f"{where}.{k}: \"{v}\" not allowed. Options: {contract[k]}")
        for k, visible in REQUIRED_COPY.get(name, {}).items():
            if visible(props) and not props.get(k):
                errors.append(f"{where}.{k}: required — the component would show placeholder copy")
        if name == "MdProductCardLockup":
            cards = props.get("cards") or []
            if not cards:
                errors.append(f"{where}.cards: provide card copy — defaults are placeholder")
            for ci, c in enumerate(cards):
                for k in ("headline", "subhead", "primaryLabel", "secondaryLabel"):
                    if not c.get(k):
                        errors.append(f"{where}.cards[{ci}].{k}: required — the card would show placeholder copy")
        if name == "SmContentCardLockup" and not props.get("items"):
            errors.append(f"{where}.items: provide card copy — defaults are placeholder")
        if name == "LgProductSection" and props.get("subTextBlocks", 0) and \
                len(props.get("blocks") or []) < props["subTextBlocks"]:
            errors.append(f"{where}.blocks: provide copy for all {props['subTextBlocks']} caption blocks")
        if name == "StatLockup":
            n = props.get("numberOfStats", 2)
            if len(props.get("stats") or []) < n:
                errors.append(f"{where}.stats: provide {n} stats (value, suffix, description)")
        if name == "Quotes" and not props.get("quotes"):
            errors.append(f"{where}.quotes: provide real, approved customer quotes")
        if name == "Quotes" and not any(q.get("logo") for q in props.get("quotes") or []):
            warnings.append(f"{where}: no quote has a logo, so the selectors render as empty boxes")
        if name == "FAQs" and not props.get("items"):
            errors.append(f"{where}.items: provide questions and answers")
        if name == "SmContentCardLockup" and props.get("cards", 3) > 4:
            warnings.append(f"{where}: 5 cards wraps to a second row (max 4 per row)")
        hp = hue_prop(contract)
        if hp and hp in props and props[hp] != hue:
            warnings.append(f"{where}.{hp}: \"{props[hp]}\" differs from page hue \"{hue}\"")
        walk_copy(where, "", props, errors, warnings, faq=(name == "FAQs"))

        media = sec.get("media")
        if media:
            if name not in MEDIA_SLOTS:
                errors.append(f"{where}.media: {name} has no image slot")
            elif "spot" in media and media["spot"] not in SPOTS:
                errors.append(f"{where}.media.spot: \"{media['spot']}\" not in {list(SPOTS)}")
            elif "image" in media or "video" in media:
                p = os.path.join(spec_dir, media.get("image") or media.get("video"))
                if not os.path.exists(p):
                    errors.append(f"{where}.media: file not found {p}")
                if "image" in media and not media.get("alt"):
                    errors.append(f"{where}.media.alt: describe the image for accessibility")
            elif "embed" in media:
                warnings.append(f"{where}.media.embed: plays in the HTML file but not in the preview link (the preview blocks embedded players)")
                if not re.match(r"https://(www\.youtube(-nocookie)?\.com/embed/|player\.vimeo\.com/video/)", media["embed"]):
                    errors.append(f"{where}.media.embed: only YouTube or Vimeo embed URLs")
            elif "spot" not in media:
                errors.append(f"{where}.media: use spot, image, video or embed")
        elif name in ("LgHero", "SmHero", "VideoLockup"):
            errors.append(f"{where}.media: required — the slot shows an empty placeholder otherwise")
        elif name in MEDIA_SLOTS - {"Quotes"}:
            warnings.append(f"{where}: no media — the gradient panel shows empty")
    return errors, warnings


# ---------------------------------------------------------------- bundling

def data_uri(path):
    mime = mimetypes.guess_type(path)[0] or "application/octet-stream"
    if path.endswith(".woff2"):
        mime = "font/woff2"
    with open(path, "rb") as f:
        return f"data:{mime};base64,{base64.b64encode(f.read()).decode()}"


def inline_asset_paths(value, ds_root):
    """Swap design-system asset paths (e.g. logo src) for data URIs so the page is one file."""
    if isinstance(value, str) and value.startswith("assets/"):
        p = os.path.join(ds_root, value)
        return data_uri(p) if os.path.exists(p) else value
    if isinstance(value, list):
        return [inline_asset_paths(v, ds_root) for v in value]
    if isinstance(value, dict):
        return {k: inline_asset_paths(v, ds_root) for k, v in value.items()}
    return value


def inline_css(path, seen=None):
    seen = seen or set()
    path = os.path.normpath(path)
    if path in seen:
        return ""
    seen.add(path)
    base = os.path.dirname(path)
    css = open(path).read()

    def imp(m):
        return inline_css(os.path.join(base, m.group(1).split("?")[0]), seen)
    css = re.sub(r"@import\s+url\(['\"]?([^'\")]+)['\"]?\)\s*;", imp, css)

    def url(m):
        ref = m.group(1)
        if ref.startswith(("data:", "http", "#")):
            return m.group(0)
        p = os.path.normpath(os.path.join(base, ref.split("?")[0]))
        return f"url(\"{data_uri(p)}\")" if os.path.exists(p) else m.group(0)
    return re.sub(r"url\(['\"]?([^'\")]+)['\"]?\)", url, css)


def inline_bundle(ds_root, missing):
    js = open(os.path.join(ds_root, "_ds_bundle.js")).read()

    def rep(m):
        p = os.path.join(ds_root, m.group(1))
        if os.path.exists(p):
            return json.dumps(data_uri(p))
        missing.add(m.group(1))
        return m.group(0)
    return re.sub(r'"(assets/[^"]+\.(?:svg|png|jpg|webp))"', rep, js)


RUNTIME = r"""
(function(){
const NS=window.HeliographMixpanelDesignSystem_8500f4||Object.values(window).find(v=>v&&v.LgHero&&v.Footer);
const h=React.createElement, SPEC=window.__PAGE__;
const tier=w=>w>=1440?"desktop-plus":w>=1200?"desktop":w>=808?"tablet":"phone";
const NAT={"agent-panel":1337};
function Fit({nat,natH,pad=48,children}){
  // Scale a fixed-size spot to fit its slot without letting it widen the slot.
  // natH defaults to nat (square spots). pad leaves room for callouts that sit
  // outside a spot's own box; the wide agent panel fills its slot (pad 0).
  natH=natH||nat;
  const r=React.useRef(null),[s,setS]=React.useState(0);
  React.useLayoutEffect(()=>{const el=r.current;if(!el)return;
    let last=-1;
    const f=()=>{const prev=el.style.minHeight;el.style.minHeight="0px";
      const cw=el.clientWidth,ch=el.clientHeight;el.style.minHeight=prev;
      const k=Math.min(1,cw/(nat+pad),ch>40?ch/(natH+pad):1e9);
      if(Math.abs(k-last)>0.001){last=k;setS(k)}};
    f();const ro=new ResizeObserver(f);ro.observe(el);return()=>ro.disconnect()},[nat,natH,pad]);
  // Square spots take a 1:1 box (like the design system's own image placeholder),
  // so the box never depends on the scaled content.
  const box=nat===natH?{aspectRatio:"1 / 1"}:{minHeight:Math.round(natH*s)};
  return h("div",{ref:r,className:"hlp-fit",style:box},
    h("div",{className:"hlp-fit__inner",style:{width:nat,transform:"translate(-50%,-50%) scale("+s+")"}},children));
}
function Media({m}){
  if(!m)return null;
  if(m.spot==="agent-panel"){const A=window.__AgentChatPanel;return A?h(Fit,{nat:1337,natH:746,pad:0},h(A,{speed:1})):null}
  if(m.spot){const d=window.__PI;const [kf,mk]=SPOT_KEYS[m.spot];
    return h(Fit,{nat:488},h("style",{dangerouslySetInnerHTML:{__html:d[kf]}}),h("div",{style:{width:488,height:488},dangerouslySetInnerHTML:{__html:d[mk]}}))}
  if(m.image)return h("img",{className:"hlp-media",src:m.image,alt:m.alt||""});
  if(m.video)return h("video",{className:"hlp-media",src:m.video,controls:true,playsInline:true});
  if(m.embed)return h("iframe",{className:"hlp-media",src:m.embed,title:m.title||"Video",allow:"autoplay; encrypted-media; picture-in-picture",allowFullScreen:true});
  return null;
}
function Page(){
  const [t,setT]=React.useState(tier(window.innerWidth));
  React.useEffect(()=>{const f=()=>setT(tier(window.innerWidth));window.addEventListener("resize",f);return()=>window.removeEventListener("resize",f)},[]);
  return h(React.Fragment,null,SPEC.sections.map((s,i)=>{
    const C=NS[s.component];const p=Object.assign({},s.props);
    if(s.component==="LimitedTopNav")p.viewport=t;else p.desktopSize=t;
    return h(C,Object.assign({key:i},p),s.media?h(Media,{m:s.media}):undefined);
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(Page));
// Post-render audit: placeholder copy and heading outline. Read from the console.
setTimeout(()=>{
  const txt=document.getElementById("root").innerText;
  const ph=txt.match(/\b(bacon|ipsum|lorem|goes here|click me|brisket)\b/gi);
  const hs=[...document.querySelectorAll("#root h1,#root h2,#root h3,#root h4,#root h5,#root h6")].map(e=>e.tagName+" "+e.textContent.trim().slice(0,40));
  const h1=hs.filter(x=>x.startsWith("H1")).length;
  window.__AUDIT__={placeholders:ph||[],headings:hs,h1Count:h1};
  console.log("[heliograph-audit]",JSON.stringify(window.__AUDIT__));
},1500);
})();
"""

PAGE_CSS = """
html,body{margin:0;background:var(--surface-light,#fff)}
.hlp-fit{position:relative;width:100%;height:100%;min-width:0;overflow:hidden}
.hlp-fit__inner{position:absolute;left:50%;top:50%;transform-origin:center}
/* Inside a fixed-ratio video frame the spot sits on the hue's product-card
   gradient, like the image wells in the other sections. */
.vl__frame .hlp-fit{position:absolute;inset:0;aspect-ratio:auto!important}
.vl--purple .vl__frame .hlp-fit{background:var(--container-fill-gradient-product-card-purple)}
.vl--pool .vl__frame .hlp-fit{background:var(--container-fill-gradient-product-card-pool)}
.vl--mint .vl__frame .hlp-fit{background:var(--container-fill-gradient-product-card-mint)}
.vl--lava .vl__frame .hlp-fit{background:var(--container-fill-gradient-product-card-lava)}
.vl--mustard .vl__frame .hlp-fit{background:var(--container-fill-gradient-product-card-mustard)}
.vl--grass .vl__frame .hlp-fit{background:var(--container-fill-gradient-product-card-mustard-copy)}
.hlp-media{display:block;width:100%;height:100%;object-fit:cover;border:0;border-radius:inherit}
"""


def build(spec, spec_dir, ds_root):
    missing = set()
    hue = spec.get("hue", "purple")
    contracts = load_contracts(ds_root)
    sections = []
    for sec in spec["sections"]:
        props = dict(sec.get("props", {}))
        hp = hue_prop(contracts[sec["component"]])
        if hp and hp not in props:
            props[hp] = hue
        props = inline_asset_paths(props, ds_root)
        media = dict(sec["media"]) if sec.get("media") else None
        if media:
            for k in ("image", "video"):
                if k in media:
                    media[k] = data_uri(os.path.join(spec_dir, media[k]))
        sections.append({"component": sec["component"], "props": props, "media": media})

    css = inline_css(os.path.join(ds_root, "styles.css")) + PAGE_CSS
    bundle = inline_bundle(ds_root, missing)
    spots = {(s["media"] or {}).get("spot") for s in sections} - {None}
    extra = ""
    if spots - {"agent-panel"}:
        extra += open(os.path.join(ds_root, "assets/product-imagery/_spot_constants.js")).read()
    if "agent-panel" in spots:
        extra += "\n" + open(os.path.join(ds_root, "assets/product-imagery/AgentChatPanel.global.js")).read()
    favicon = data_uri(os.path.join(ds_root, "assets/logos/favicon-light.svg"))
    esc = lambda s: (s or "").replace("&", "&amp;").replace("<", "&lt;").replace('"', "&quot;")
    page = json.dumps({"sections": sections}).replace("</", "<\\/")
    spot_keys = json.dumps({k: v for k, v in SPOTS.items() if v})
    head_meta = f"""<title>{esc(spec['title'])}</title>
<meta name="description" content="{esc(spec.get('description'))}">"""
    assets = f"""<style>{css}</style>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js" crossorigin="anonymous"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js" crossorigin="anonymous"></script>"""
    body = f"""<div id="root"></div>
<script>{bundle}</script>
<script>{extra}</script>
<script>window.__PAGE__={page};const SPOT_KEYS={spot_keys};</script>
<script>{RUNTIME}</script>"""
    # Standalone file: a complete document for hand-off.
    html = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
{head_meta}
<link rel="icon" href="{favicon}">
{assets}
</head>
<body>
{body}
</body>
</html>
"""
    # Preview-link variant: the Artifact host supplies the document skeleton,
    # so emit content only, with <title> first (it must sit in the first 8KB).
    artifact = f"""{head_meta}
{assets}
{body}
"""
    return html, artifact, missing


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec")
    ap.add_argument("-o", "--out")
    ap.add_argument("--ds-root", default=DEFAULT_DS_ROOT)
    ap.add_argument("--check", action="store_true", help="validate only")
    a = ap.parse_args()
    spec = json.load(open(a.spec))
    spec_dir = os.path.dirname(os.path.abspath(a.spec))
    errors, warnings = validate(spec, load_contracts(a.ds_root), spec_dir)
    for w in warnings:
        print("WARN ", w)
    for e in errors:
        print("ERROR", e)
    if errors:
        print(f"\n{len(errors)} error(s). Nothing built.")
        sys.exit(1)
    if a.check:
        print("OK — spec is valid.")
        return
    html, artifact, missing = build(spec, spec_dir, a.ds_root)
    for m in sorted(missing):
        print("WARN  design-system asset missing from repo:", m)
    out = a.out or os.path.splitext(a.spec)[0] + ".html"
    open(out, "w").write(html)
    preview = os.path.splitext(out)[0] + ".preview.html"
    open(preview, "w").write(artifact)
    print(f"Built {out} ({len(html)//1024} KB)  <- HTML file to send")
    print(f"Built {preview}  <- publish this one as the preview link")


if __name__ == "__main__":
    main()
