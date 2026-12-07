import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function NumberInput({value,defaultValue=0,min,max,step=1,onChange,error=false,valid=false,disabled=false,onDark=false,decrementLabel="Decrease",incrementLabel="Increase",className,...props}){
  const controlled=value!==undefined;
  const [inner,setInner]=React.useState(defaultValue);
  const current=controlled?value:inner;
  const clamp=n=>{if(min!=null&&n<min)n=min;if(max!=null&&n>max)n=max;return n;};
  const commit=n=>{if(!controlled)setInner(n);if(onChange)onChange(n);};
  const num=Number(current);
  const stepBy=dir=>{const base=Number.isFinite(num)?num:0;const d=(String(step).split(".")[1]||"").length;commit(clamp(Number((base+dir*step).toFixed(d))));};
  const atMin=min!=null&&Number.isFinite(num)&&num<=min;
  const atMax=max!=null&&Number.isFinite(num)&&num>=max;
  return (<div className={cx("text-input","number-input",onDark&&"text-input--on-dark",valid&&"text-input--valid",error&&"text-input--error",disabled&&"text-input--disabled",className)}>
    <input type="number" inputMode="decimal" className="text-input__field number-input__field" value={current} min={min} max={max} step={step} disabled={disabled} aria-invalid={error||undefined}
      onChange={e=>{const v=e.target.value;commit(v===""?"":Number(v));}} {...props}/>
    {valid&&<svg className="text-input__icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M11.6662 3.5L5.25017 9.9162L2.3338 6.99975" stroke="var(--interactive-component-text-input-fill-success)" strokeWidth="2" strokeLinecap="round"/></svg>}
    <div className="number-input__stepper">
      <button type="button" className="step-button" aria-label={decrementLabel} disabled={disabled||atMin} onClick={()=>stepBy(-1)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.67993 12H16.3199" stroke="currentColor" strokeLinecap="round"/></svg>
      </button>
      <span className="number-input__divider" aria-hidden="true"/>
      <button type="button" className="step-button" aria-label={incrementLabel} disabled={disabled||atMax} onClick={()=>stepBy(1)}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.54541 12H17.4545M12 17.4545V6.54541" stroke="currentColor" strokeLinecap="round"/></svg>
      </button>
    </div>
  </div>);
}
