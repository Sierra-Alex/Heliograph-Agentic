import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
const abs=src=>{try{return new URL(src,document.baseURI).href;}catch(e){return src;}};
export function MenuItem({label,children,header=false,chevron=true,active=false,disabled=false,icon,href,onClick,role="menuitem",className,...props}){
  const Tag=href&&!disabled?"a":"button";
  const iconNode=icon==null?null:typeof icon==="string"?<span className="menu-item__icon menu-item__icon--mask" style={{"--menu-item-icon":`url("${abs(icon)}")`}} aria-hidden="true"/>:<span className="menu-item__icon" aria-hidden="true">{icon}</span>;
  return (<Tag role={role} href={Tag==="a"?href:undefined} type={Tag==="button"?"button":undefined} disabled={Tag==="button"?disabled:undefined} aria-disabled={disabled||undefined} aria-expanded={chevron&&active?true:undefined}
    className={cx("menu-item",header&&"menu-item--header",chevron&&"menu-item--chevron",active&&"menu-item--active",disabled&&"menu-item--disabled",className)} onClick={disabled?undefined:onClick} {...props}>
    {iconNode}
    <span className="menu-item__label">{label!=null?label:children}</span>
    {chevron&&<svg className="menu-item__chevron" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={active?"M8.18164 10.3636L11.9998 14.1818L15.818 10.3636":"M10.3638 8.18182L14.182 12L10.3638 15.8182"} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/></svg>}
  </Tag>);
}
