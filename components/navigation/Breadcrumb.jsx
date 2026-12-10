import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
const Sep=()=>(<svg className="breadcrumb__sep" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10.3635 7.99997C10.3642 8.14475 10.3065 8.28369 10.2035 8.38543L6.56713 12.0218C6.34807 12.1715 6.05305 12.1419 5.86814 11.9516C5.68323 11.7613 5.66208 11.4655 5.81804 11.2509L9.04713 7.99997L5.81804 4.74906C5.68124 4.53808 5.7064 4.26092 5.87895 4.07802C6.0515 3.89512 6.32672 3.85387 6.54531 3.97815L10.1817 7.61452C10.2927 7.71251 10.3585 7.85194 10.3635 7.99997Z" fill="currentColor"/></svg>);
export function Breadcrumb({items=[],maxItems,onDark=false,"aria-label":ariaLabel="Breadcrumb",className,...props}){
  let list=items.map(it=>typeof it==="string"?{label:it}:it);
  if(maxItems&&list.length>maxItems&&maxItems>=2){list=[list[0],{truncated:true},...list.slice(list.length-(maxItems-1))];}
  const last=list.length-1;
  const curIdx=list.findIndex(it=>it.current);
  const current=curIdx>=0?curIdx:last;
  return (<nav aria-label={ariaLabel} className={cx("breadcrumb",onDark&&"breadcrumb--on-dark",className)} {...props}>
    <ol className="breadcrumb__list">
      {list.map((it,i)=>{
        const isCur=i===current;
        const cls=cx("breadcrumb__item",isCur&&"breadcrumb__item--current",it.upcoming&&"breadcrumb__item--upcoming",it.truncated&&"breadcrumb__item--truncated");
        let body;
        if(it.truncated)body=<span className="breadcrumb__label" aria-label="More pages">…</span>;
        else if(isCur||it.upcoming||!it.href)body=<span className="breadcrumb__label" aria-current={isCur?"page":undefined}>{it.label}</span>;
        else body=<a className="breadcrumb__label breadcrumb__link" href={it.href} onClick={it.onClick}>{it.label}</a>;
        return <li key={i} className={cls}>{body}{i<last&&<Sep/>}</li>;
      })}
    </ol>
  </nav>);
}
