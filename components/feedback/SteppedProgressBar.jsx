import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function SteppedProgressBar({steps=4,progress=0,onDark=false,fill=false,"aria-label":ariaLabel="Progress",className,...props}){
  const n=Math.max(1,Math.floor(steps));const p=Math.max(0,Math.min(n,Math.floor(progress)));
  return (<div role="progressbar" aria-label={ariaLabel} aria-valuemin={0} aria-valuemax={n} aria-valuenow={p} aria-valuetext={`Step ${p} of ${n}`}
    className={cx("stepped-progress",onDark&&"stepped-progress--on-dark",fill&&"stepped-progress--fill",className)} {...props}>
    {Array.from({length:n},(_,i)=><span key={i} className={cx("stepped-progress__segment",i<p&&"stepped-progress__segment--active")}/>)}
  </div>);
}
