import React from "react";
import { CoreTypeLockups } from "../patterns/CoreTypeLockups.jsx";
import { ImageRatio } from "../patterns/ImageRatio.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function ZLayout({color="purple",imagePosition="right",pageBackground="light",tagText="Label",headline="Headline goes here",subhead="Bacon ipsum dolor amet flank brisket prosciutto, pork swine ham strip steak boudin bacon.",desktopSize="desktop-plus",children,className}){
  const isDark=pageBackground==="dark";
  return (<section className={cx("zl","zl--"+color,"zl--bg-"+pageBackground,imagePosition==="left"&&"zl--img-left","zl--"+desktopSize,className)}>
    <div className="zl__container">
      <div className="zl__content">
        <div className="zl__content-inner">
          <CoreTypeLockups heading="H3" alignment="left" hue={color} tag tagText={tagText} button includeSecondary onDark={isDark} desktopSize={desktopSize} headline={headline} subhead={subhead} className="zl__lockup"/>
        </div>
      </div>
      <div className="zl__image">{children||<ImageRatio className="zl__placeholder" aria-hidden="true"/>}</div>
    </div>
  </section>);
}
