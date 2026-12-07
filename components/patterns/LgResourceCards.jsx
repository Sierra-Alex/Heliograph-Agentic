import React from "react";
import { CoreTypeLockups } from "./CoreTypeLockups.jsx";
import { ImageRatio } from "./ImageRatio.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
const DARK=new Set(["purple","pool","mint","lava","mustard","grass"]);
export function LgResourceCards({color="gray",imagePosition="right",alignment="center",largeImage=true,tagText="Label",headline="Headline goes here",subhead="Bacon ipsum dolor amet flank brisket prosciutto, pork swine ham strip steak boudin bacon.",ctaLabel="Get Started",children,className}){
  const isDark=DARK.has(color);
  const content=(<div className="rc__content"><CoreTypeLockups className="rc__lockup" heading="H4" alignment={alignment} tag tagText={tagText} hue={isDark?color:"purple"} onDark={isDark} headline={headline} subhead={subhead} button includeSecondary={false} primaryLabel={ctaLabel}/></div>);
  const image=(<div className={cx("rc__image",largeImage?"rc__image--square":"rc__image--wide")}>{children||<ImageRatio className="rc__image-placeholder" aria-hidden="true"/>}</div>);
  return (<div className={cx("rc","rc--"+color,"rc--img-"+imagePosition,"rc--align-"+alignment,className)}>
    {imagePosition==="left"?<>{image}{content}</>:<>{content}{image}</>}
  </div>);
}
