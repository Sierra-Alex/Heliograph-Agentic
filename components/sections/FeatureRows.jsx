import React from "react";
import { CoreTypeLockups } from "../patterns/CoreTypeLockups.jsx";
import { FeatureItem } from "../patterns/FeatureItem.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
const SUB="Bacon ipsum dolor amet flank brisket prosciutto, pork swine ham strip steak boudin bacon. Buffalo jowl brisket meatloaf pancetta boudin, corned beef leberkas rump drumstick shoulder.";
const FEATURES=["Reports","Segmentation","Cohorts","AI insights"].map(headline=>({headline,subhead:SUB}));
export function FeatureRows({color="default",onDark=false,hue="purple",tagText="Text",headline="Headline goes here",subhead=SUB,headingTag="h2",button=true,primaryLabel="Click Me",secondaryLabel="Click Me",includeSecondary=true,features=FEATURES,desktopSize="desktop-plus",className,...props}){
  return (<section className={cx("frows",onDark?"frows--on-dark":"frows--"+color,onDark&&"frows--"+hue,"frows--"+desktopSize,className)} {...props}>
    <div className="frows__intro">
      <CoreTypeLockups heading="H3" headingTag={headingTag} alignment="left" tag={!!tagText} tagText={tagText} button={button} includeSecondary={includeSecondary} primaryLabel={primaryLabel} secondaryLabel={secondaryLabel} onDark={onDark} hue={hue} headline={headline} subhead={subhead} desktopSize={desktopSize}/>
    </div>
    <ul className="frows__list">
      {features.map((f,i)=>(<li key={i} className="frows__row">
        <FeatureItem layout="inline" icon={f.icon} hue={hue} onDark={onDark} headline={f.headline} subhead={f.subhead} headingTag={headingTag==="h2"?"h3":"h4"}/>
      </li>))}
    </ul>
  </section>);
}
