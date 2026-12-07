import React from "react";
import { Avatar } from "../core/Avatar";
const cx=(...a)=>a.filter(Boolean).join(" ");

const DEFAULT_PEOPLE=[1,2,3,4,5].map(i=>({src:`assets/avatars/headshot-${i}.jpg`,alt:""}));

/**
 * Overlapping row of 32px avatars in a frosted glass pill, with an optional
 * headline. Past `max`, the last slot becomes a "+N" overflow chip.
 */
export function AvatarGroup({people=DEFAULT_PEOPLE,max=5,headline,className,...props}){
  const list=people.map(p=>typeof p==="string"?{src:p,alt:""}:p);
  const over=list.length>max;
  const shown=over?list.slice(0,max-1):list;
  const extra=list.length-shown.length;
  return (<div className={cx("avatar-group",headline&&"avatar-group--headline",className)} {...props}>
    <span className="avatar-group__stack">
      {shown.map((p,i)=><Avatar key={i} src={p.src} alt={p.alt||""}/>)}
      {over&&<Avatar count={extra}/>}
    </span>
    {headline&&<span className="avatar-group__headline">{headline}</span>}
  </div>);
}
