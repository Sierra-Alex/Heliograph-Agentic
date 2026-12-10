import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function LinearProgressBar({value=0,max=100,showLabel=true,label,onDark=false,"aria-label":ariaLabel="Progress",className,...props}){
  const pct=Math.max(0,Math.min(100,max>0?(value/max)*100:0));
  const text=label!=null?label:`${Math.round(pct)}%`;
  return (<div className={cx("linear-progress",onDark&&"linear-progress--on-dark",className)} {...props}>
    {showLabel&&<span className="linear-progress__label" aria-hidden="true">{text}</span>}
    <div className="linear-progress__track" role="progressbar" aria-label={ariaLabel} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} aria-valuetext={typeof text==="string"?text:undefined}>
      <div className="linear-progress__indicator" style={{width:pct+"%"}}/>
    </div>
  </div>);
}
