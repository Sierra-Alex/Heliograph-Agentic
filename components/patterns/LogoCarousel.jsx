import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
// The logo is drawn as a CSS mask from a custom property; resolve it against the page so a relative path cannot resolve against this stylesheet's folder.
const abs=src=>{try{return new URL(src,document.baseURI).href;}catch(e){return src;}};
export function LogoCarousel({includeHeadline=true,headline="Trusted by 29,000+ paying customers",color,onDark=false,hue="purple",size="full",stackSizing="lg",logoCount=11,logos:items,className}){
  const slot=(l,k,hidden)=>l?<div key={k} className="lc__logo lc__logo--img" style={{"--lc-logo":`url("${abs(l.src)}")`}} role={hidden?undefined:"img"} aria-label={hidden?undefined:l.alt||undefined} aria-hidden={hidden||undefined}><img src={l.src} alt=""/></div>:<div key={k} className="lc__logo"/>;
  const list=items&&items.length?items:Array.from({length:logoCount},()=>null);
  const logos=list.map((l,i)=>slot(l,i,false));
  const dupes=list.map((l,i)=>slot(l,"d"+i,true));
  return (<div className={cx("lc","lc--"+stackSizing,color&&"lc--"+color,onDark?"lc--on-dark lc--"+hue:"lc--on-light",size==="tight"&&"lc--tight",className)}>
    {includeHeadline&&<p className="lc__headline">{headline}</p>}
    <div className="lc__row"><div className="lc__track">{logos}{dupes}</div></div>
  </div>);
}
