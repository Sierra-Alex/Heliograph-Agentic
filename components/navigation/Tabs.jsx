import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
const norm=o=>typeof o==="object"&&o!==null?{label:o.label,value:o.value!==undefined?o.value:o.label,disabled:!!o.disabled,error:!!o.error,id:o.id,controls:o.controls}:{label:String(o),value:o,disabled:false,error:false};
export function Tabs({tabs=["Overview","Reports","Settings"],value,defaultValue,onChange,onDark=false,"aria-label":ariaLabel="Tabs",className,...props}){
  const opts=tabs.map(norm);
  const controlled=value!==undefined;
  const [inner,setInner]=React.useState(defaultValue!==undefined?defaultValue:(opts.find(o=>!o.disabled)||{}).value);
  const current=controlled?value:inner;
  const select=v=>{if(!controlled)setInner(v);if(onChange)onChange(v);};
  const onKeyDown=(e,i)=>{
    const step={ArrowRight:1,ArrowLeft:-1}[e.key];
    if(step===undefined&&e.key!=="Home"&&e.key!=="End")return;
    e.preventDefault();
    const idx=opts.map((o,j)=>j).filter(j=>!opts[j].disabled);
    if(!idx.length)return;
    let pos=idx.indexOf(i);
    pos=e.key==="Home"?0:e.key==="End"?idx.length-1:(pos+step+idx.length)%idx.length;
    const next=idx[pos];select(opts[next].value);
    const btn=e.currentTarget.parentNode.children[next];if(btn)btn.focus();
  };
  return (<div role="tablist" aria-label={ariaLabel} className={cx("tabs",onDark&&"tabs--on-dark",className)} {...props}>
    {opts.map((o,i)=>{const sel=o.value===current;return (
      <button key={String(o.value)} type="button" role="tab" id={o.id} aria-controls={o.controls} aria-selected={sel} aria-invalid={o.error||undefined} disabled={o.disabled} tabIndex={sel?0:-1}
        className={cx("tabs__tab",sel&&"tabs__tab--active",o.error&&"tabs__tab--error")}
        onClick={()=>select(o.value)} onKeyDown={e=>onKeyDown(e,i)}>{o.label}</button>);})}
  </div>);
}
