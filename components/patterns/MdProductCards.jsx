import React from "react";
import { CoreTypeLockups } from "./CoreTypeLockups.jsx";
import { ImageRatio } from "./ImageRatio.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function MdProductCards({background="gray",color="purple",leftAligned=true,shadow=false,headline="Headline goes here",subhead="Bacon ipsum dolor amet flank brisket prosciutto, pork swine ham strip steak boudin bacon.",primaryLabel="Click Me",secondaryLabel="Click Me",image,imageAlt="",className}){
  const isDark=background==="dark";
  return (<div className={cx("pc","pc--"+color,"pc--bg-"+background,leftAligned&&"pc--align-left",shadow&&"pc--shadow",className)}>
    <div className="pc__content"><CoreTypeLockups className="pc__lockup" heading="H4" alignment={leftAligned?"left":"center"} hue={color} onDark={isDark} headline={headline} subhead={subhead} button primaryLabel={primaryLabel} secondaryLabel={secondaryLabel}/></div>
    <div className="pc__image">{image?<img className="pc__shot" src={image} alt={imageAlt}/>:<ImageRatio className="pc__placeholder" aria-hidden="true"/>}</div>
  </div>);
}
