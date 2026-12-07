import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
const norm=o=>typeof o==="object"&&o!==null?{label:o.label,value:o.value!==undefined?o.value:o.label,disabled:!!o.disabled}:{label:String(o),value:o,disabled:false};
export function SegmentedController({options=["Monthly","Annual"],value,defaultValue,onChange,onDark=false,error=false,disabled=false,"aria-label":ariaLabel="Options",className,...props}){
  const opts=options.map(norm);
  const controlled=value!==undefined;
  const [inner,setInner]=React.useState(defaultValue!==undefined?defaultValue:(opts[0]&&opts[0].value));
  const current=controlled?value:inner;
  const select=v=>{if(!controlled)setInner(v);if(onChange)onChange(v);};
  const enabled=opts.filter(o=>!disabled&&!o.disabled);
  const tabValue=enabled.some(o=>o.value===current)?current:(enabled[0]&&enabled[0].value);
  const onKeyDown=(e,i)=>{
    const keys={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};
    if(!(e.key in keys)&&e.key!=="Home"&&e.key!=="End")return;
    e.preventDefault();
    const idx=opts.map((o,j)=>j).filter(j=>!disabled&&!opts[j].disabled);
    if(!idx.length)return;
    let pos=idx.indexOf(i);
    if(e.key==="Home")pos=0;else if(e.key==="End")pos=idx.length-1;else pos=(pos+keys[e.key]+idx.length)%idx.length;
    const next=idx[pos];
    select(opts[next].value);
    const btn=e.currentTarget.parentNode.children[next];
    if(btn)btn.focus();
  };
  return (<div role="radiogroup" aria-label={ariaLabel} aria-invalid={error||undefined} aria-disabled={disabled||undefined}
    className={cx("segmented-controller",onDark&&"segmented-controller--on-dark",error&&"segmented-controller--error",disabled&&"segmented-controller--disabled",className)} {...props}>
    {opts.map((o,i)=>{const sel=o.value===current;const off=disabled||o.disabled;return (
      <button key={String(o.value)} type="button" role="radio" aria-checked={sel} disabled={off} tabIndex={o.value===tabValue?0:-1}
        className={cx("segmented-controller__option",sel&&"segmented-controller__option--selected")}
        onClick={()=>select(o.value)} onKeyDown={e=>onKeyDown(e,i)}>{o.label}</button>);})}
  </div>);
}
