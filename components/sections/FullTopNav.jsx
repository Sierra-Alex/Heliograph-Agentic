import React from "react";
import { Button } from "../core/Button.jsx";
import { ButtonLockup } from "../patterns/ButtonLockup.jsx";
import { NavLink } from "../core/NavLink.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
const NAV_LINKS=[{label:"Platform",dropdown:true},{label:"Solutions",dropdown:true},{label:"Resources",dropdown:true},{label:"Pricing",dropdown:false}];
export function FullTopNav({desktopSize="desktop-plus",links=NAV_LINKS,logoSrc="assets/logos/main-logo-gray-10.svg",caretSrc="assets/icons/caret-down.svg",burgerSrc="assets/icons/burger-menu.svg",onNavigate,className}){
  const isDesktop=desktopSize==="desktop-plus"||desktopSize==="desktop";
  const isTablet=desktopSize==="tablet", isPhone=desktopSize==="phone";
  return (<nav className={cx("tn","tn--"+desktopSize,className)}>
    <div className="tn__left">
      <img className="tn__logo" src={logoSrc} alt="Mixpanel"/>
      {isDesktop&&<div className="tn__links">{links.map(l=>(
        <NavLink key={l.label} caret={!!l.dropdown} onClick={e=>{if(onNavigate){e.preventDefault();onNavigate(l.label);}}}>{l.label}</NavLink>))}
      </div>}
    </div>
    <div className="tn__right">
      {isDesktop&&<><button className="tn__login">Login</button>
        <ButtonLockup className="tn__actions" size="sm" primaryLabel="Get Started" secondaryLabel="Get Demo"/></>}
      {isTablet&&<><button className="tn__login">Login</button>
        <ButtonLockup className="tn__actions" size="sm" primaryLabel="Get Started" secondaryLabel="Get Demo"/>
        <button className="tn__burger"><img src={burgerSrc} alt="Menu"/></button></>}
      {isPhone&&<><Button variant="primary" size="sm">Get Started</Button>
        <button className="tn__burger"><img src={burgerSrc} alt="Menu"/></button></>}
    </div>
  </nav>);
}
