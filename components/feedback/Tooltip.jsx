import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function Tooltip({placement="top",onDark=false,children,label,id,className,...props}){
  return (<div role="tooltip" id={id} className={cx("tooltip","tooltip--"+placement,onDark&&"tooltip--on-dark",className)} {...props}>
    <span className="tooltip__bubble">{label!=null?label:children}</span>
    <span className="tooltip__arrow" aria-hidden="true"><svg width="25" height="11" viewBox="0 0 25 11" fill="none"><path d="M24.0416 0L14.8492 9.19239C13.2871 10.7545 10.7545 10.7545 9.19239 9.19239L0 0H24.0416Z" fill="currentColor"/></svg></span>
  </div>);
}
