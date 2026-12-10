import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");

const CHEVRON_DOWN="M8.182 10.364L12 14.182L15.818 10.364";
const CHECK="M7.636 12.153L10.44 14.956L16.364 9.044";

function Included(){
  return (<span className="ftr__included">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={CHECK} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
    <span className="ftr__sr">Included</span>
  </span>);
}

function cellContent(v){
  if(v===true)return <Included/>;
  if(v===false||v==null||v==="")return <span className="ftr__sr">Not included</span>;
  return <span className="ftr__value">{v}</span>;
}

/**
 * One row of a plan comparison table: a plan header, a feature row with
 * up to four plan cells, or a collapsible group (accordion) header.
 */
export function FeatureTableRow({variant="row",color="light",label,plans=["Plan 01","Plan 02","Plan 03","Plan 04"],cells=[true,true,true,true],
  open=true,onToggle,headingTag="h3",controls,desktopSize="desktop-plus",className,...props}){
  const base=cx("ftr","ftr--"+variant,color==="muted"&&"ftr--muted","ftr--"+desktopSize,className);
  if(variant==="accordion-header"){
    const H=headingTag;
    return (<div className={base} {...props}>
      <H className="ftr__group-heading">
        <button type="button" className="ftr__toggle" aria-expanded={open} aria-controls={controls} onClick={onToggle}>
          <svg className={cx("ftr__chevron",!open&&"ftr__chevron--closed")} width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={CHEVRON_DOWN} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <span className="ftr__group-title">{label??"Accordion Header"}</span>
        </button>
      </H>
    </div>);
  }
  if(variant==="plan-header"){
    return (<div role="row" className={base} {...props}>
      <span role="columnheader" className="ftr__label">{label??"Compare plans"}</span>
      {plans.slice(0,4).map((p,i)=><span key={i} role="columnheader" className="ftr__plan">{p}</span>)}
    </div>);
  }
  return (<div role="row" className={base} {...props}>
    <span role="rowheader" className="ftr__label">{label??"Feature"}</span>
    {cells.slice(0,4).map((c,i)=><span key={i} role="cell" className="ftr__cell">{cellContent(c)}</span>)}
  </div>);
}
