import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
const abs=src=>{try{return new URL(src,document.baseURI).href;}catch(e){return src;}};
function Chevron(){return(<svg className="cb__chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.455 6.909 8 9.455l2.545-2.546" stroke="currentColor" strokeWidth="0.667" strokeLinecap="round" strokeLinejoin="round"/></svg>);}
function Icon({icon}){
  if(!icon)return null;
  if(typeof icon==="string")return(<span className="cb__icon cb__icon--mask" style={{"--cb-icon":`url("${abs(icon)}")`}} aria-hidden="true"/>);
  return(<span className="cb__icon" aria-hidden="true">{icon}</span>);
}
export function ControlButton({label,icon,dropdown=false,onDark=false,disabled=false,onClick,onDropdownClick,dropdownLabel="More options","aria-label":ariaLabel,className,...props}){
  const iconOnly=!!icon&&!label;
  return (<div className={cx("cb",dropdown&&"cb--split",iconOnly&&"cb--icon-only",onDark&&"cb--on-dark",disabled&&"cb--disabled",className)} {...props}>
    <button type="button" className="cb__main" disabled={disabled} onClick={onClick} aria-label={iconOnly?(ariaLabel||"Control"):ariaLabel}>
      <Icon icon={icon}/>{label&&<span className="cb__label">{label}</span>}
    </button>
    {dropdown&&(<button type="button" className="cb__caret" disabled={disabled} onClick={onDropdownClick} aria-label={dropdownLabel} aria-haspopup="menu"><Chevron/></button>)}
  </div>);
}
