import React from "react";
import { IconTile } from "../core/IconTile.jsx";
import { CoreTypeLockups } from "./CoreTypeLockups.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function FeatureItem({layout="stacked",icon,hue="purple",onDark=false,headline="Headline goes here",subhead="Bacon ipsum dolor amet flank brisket prosciutto, pork swine ham strip steak boudin bacon.",headingTag="h3",className,...props}){
  return (<div className={cx("fitem","fitem--"+layout,className)} {...props}>
    <IconTile className="fitem__icon" color={hue} onDark={onDark} icon={icon}/>
    <CoreTypeLockups className="fitem__lockup" heading="H6" headingTag={headingTag} alignment="left" onDark={onDark} hue={hue} headline={headline} subhead={subhead}/>
  </div>);
}
