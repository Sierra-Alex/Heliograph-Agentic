import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function SearchField({error=false,valid=false,disabled=false,onDark=false,placeholder="Search",className,...props}){
  return (<div role="search" className={cx("text-input","search-field",onDark&&"text-input--on-dark",valid&&"text-input--valid",error&&"text-input--error",disabled&&"text-input--disabled",className)}>
    <input type="search" className="text-input__field search-field__field" placeholder={placeholder} disabled={disabled} aria-invalid={error||undefined} {...props}/>
    {valid&&<svg className="text-input__icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M11.6662 3.5L5.25017 9.9162L2.3338 6.99975" stroke="var(--interactive-component-text-input-fill-success)" strokeWidth="2" strokeLinecap="round"/></svg>}
  </div>);
}
