import React from "react";
import { MenuItem } from "./MenuItem";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function DropdownMenu({items=[],"aria-label":ariaLabel="Menu",className,children,...props}){
  const onKeyDown=e=>{
    const step={ArrowDown:1,ArrowUp:-1}[e.key];
    if(step===undefined&&e.key!=="Home"&&e.key!=="End")return;
    const els=[...e.currentTarget.querySelectorAll('[role="menuitem"]:not([disabled]):not([aria-disabled="true"])')];
    if(!els.length)return;
    e.preventDefault();
    let i=els.indexOf(document.activeElement);
    i=e.key==="Home"?0:e.key==="End"?els.length-1:(i+step+els.length)%els.length;
    els[i].focus();
  };
  return (<div role="menu" aria-label={ariaLabel} className={cx("menu-panel","dropdown-menu",className)} onKeyDown={onKeyDown} {...props}>
    {items.map((it,i)=>{const o=typeof it==="string"?{label:it}:it;const {key,...rest}=o;return <MenuItem key={key!=null?key:i} chevron={false} {...rest}/>;})}
    {children}
  </div>);
}
