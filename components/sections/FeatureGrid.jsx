import React from "react";
import { CoreTypeLockups } from "../patterns/CoreTypeLockups.jsx";
import { FeatureItem } from "../patterns/FeatureItem.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
const SUB="Bacon ipsum dolor amet flank brisket prosciutto, pork swine ham strip steak boudin bacon. Buffalo jowl brisket meatloaf pancetta boudin, corned beef leberkas rump drumstick shoulder.";
const FEATURES=["Reports","Segmentation","Cohorts","AI insights","Warehouse sync","Governance"].map(headline=>({headline,subhead:SUB}));
export function FeatureGrid({color="default",onDark=false,hue="purple",tagText="Text",headline="Headline goes here",subhead=SUB,headingTag="h2",features=FEATURES,columns=3,desktopSize="desktop-plus",className,...props}){
  const cols=desktopSize==="phone"?1:desktopSize==="tablet"?2:Math.min(4,Math.max(1,columns));
  return (<section className={cx("fgrid",onDark?"fgrid--on-dark":"fgrid--"+color,onDark&&"fgrid--"+hue,"fgrid--"+desktopSize,className)} {...props}>
    <CoreTypeLockups className="fgrid__intro" heading="H3" headingTag={headingTag} alignment="center" tag={!!tagText} tagText={tagText} onDark={onDark} hue={hue} headline={headline} subhead={subhead} desktopSize={desktopSize}/>
    <div className="fgrid__grid" style={{"--fgrid-cols":cols}}>
      {features.map((f,i)=>(<FeatureItem key={i} layout="stacked" icon={f.icon} hue={hue} onDark={onDark} headline={f.headline} subhead={f.subhead} headingTag={headingTag==="h2"?"h3":"h4"}/>))}
    </div>
  </section>);
}
