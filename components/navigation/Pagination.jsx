import React from "react";
import { RoundIconButton } from "../core/RoundIconButton";
const cx=(...a)=>a.filter(Boolean).join(" ");
function pages(cur,count,sib){
  const out=[];const lo=Math.max(2,cur-sib),hi=Math.min(count-1,cur+sib);
  out.push(1);
  if(lo>2)out.push("…l");
  for(let p=lo;p<=hi;p++)out.push(p);
  if(hi<count-1)out.push("…r");
  if(count>1)out.push(count);
  return out;
}
export function Pagination({page=1,pageCount=1,onChange,siblingCount=1,onDark=false,getHref,"aria-label":ariaLabel="Pagination",className,...props}){
  const go=(p,e)=>{if(p<1||p>pageCount||p===page)return;if(onChange){if(!getHref&&e)e.preventDefault();onChange(p);}};
  const Num=({p})=>{
    const cur=p===page;
    const cls=cx("pagination__page",cur&&"pagination__page--current");
    if(getHref)return <a className={cls} href={getHref(p)} aria-current={cur?"page":undefined} aria-label={`Page ${p}`} onClick={e=>go(p,e)}>{p}</a>;
    return <button type="button" className={cls} aria-current={cur?"page":undefined} aria-label={`Page ${p}`} onClick={e=>go(p,e)}>{p}</button>;
  };
  const Arrow=({dir})=>{
    const target=dir==="left"?page-1:page+1;const off=target<1||target>pageCount;
    const label=dir==="left"?"Previous page":"Next page";
    return <RoundIconButton size="sm" direction={dir} onDark={onDark} disabled={off} aria-label={label} onClick={e=>go(target,e)}/>;
  };
  return (<nav aria-label={ariaLabel} className={cx("pagination",onDark&&"pagination--on-dark",className)} {...props}>
    <Arrow dir="left"/>
    <ol className="pagination__pages">
      {pages(page,pageCount,siblingCount).map(p=>typeof p==="string"
        ?<li key={p} className="pagination__ellipsis" aria-hidden="true">…</li>
        :<li key={p}><Num p={p}/></li>)}
    </ol>
    <Arrow dir="right"/>
  </nav>);
}
