import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
const FlagUS=()=>(<svg width="21" height="14" viewBox="0 0 21 14" fill="none" aria-hidden="true">
  <path d="M0 0H21V14H0V0Z" fill="#FFFFFF"/>
  <path d="M0 0H21V1.06433H0V0ZM0 2.16959H21V3.23392H0V2.16959ZM0 4.29825H21V5.40351H0V4.29825ZM0 6.46784H21V7.53216H0V6.46784ZM0 8.63743H21V9.70175H0V8.63743ZM0 10.7661H21V11.8304H0V10.7661ZM0 12.9357H21V14H0V12.9357Z" fill="#D80027"/>
  <path d="M0 0H10.5205V7.53216H0V0Z" fill="#2E52B2"/>
  <path d="M1.96479 5.69007L1.80105 5.15791L1.59637 5.69007H1.06421L1.5145 6.01756L1.35076 6.50879L1.80105 6.22224L2.21041 6.50879L2.04667 6.01756L2.49696 5.69007H1.96479ZM4.25719 5.69007L4.09345 5.15791L3.92971 5.69007H3.39754L3.8069 6.01756L3.64316 6.50879L4.09345 6.22224L4.54374 6.50879L4.38 6.01756L4.78935 5.69007H4.25719ZM6.59052 5.69007L6.38585 5.15791L6.2221 5.69007H5.68994L6.14023 6.01756L5.97649 6.50879L6.38585 6.22224L6.83614 6.50879L6.6724 6.01756L7.12269 5.69007H6.59052ZM8.88292 5.69007L8.71918 5.15791L8.55544 5.69007H7.98234L8.43263 6.01756L8.26889 6.50879L8.71918 6.22224L9.16947 6.50879L8.96479 6.01756L9.41509 5.69007H8.88292ZM4.09345 3.07019L3.92971 3.60235H3.39754L3.8069 3.92984L3.64316 4.462L4.09345 4.13452L4.54374 4.462L4.38 3.92984L4.78935 3.60235H4.25719L4.09345 3.07019ZM1.80105 3.07019L1.59637 3.60235H1.06421L1.5145 3.92984L1.35076 4.462L1.80105 4.13452L2.21041 4.462L2.04667 3.92984L2.49696 3.60235H1.96479L1.80105 3.07019ZM6.38585 3.07019L6.2221 3.60235H5.68994L6.14023 3.92984L5.97649 4.462L6.38585 4.13452L6.83614 4.462L6.6724 3.92984L7.12269 3.60235H6.59052L6.38585 3.07019ZM8.71918 3.07019L8.55544 3.60235H7.98234L8.43263 3.92984L8.26889 4.462L8.71918 4.13452L9.16947 4.462L8.96479 3.92984L9.41509 3.60235H8.88292L8.71918 3.07019ZM1.80105 1.02341L1.59637 1.51464H1.06421L1.5145 1.84212L1.35076 2.37428L1.80105 2.0468L2.21041 2.37428L2.04667 1.84212L2.49696 1.51464H1.96479L1.80105 1.02341ZM4.09345 1.02341L3.92971 1.51464H3.39754L3.8069 1.84212L3.64316 2.37428L4.09345 2.0468L4.54374 2.37428L4.38 1.84212L4.78935 1.51464H4.25719L4.09345 1.02341ZM6.38585 1.02341L6.2221 1.51464H5.68994L6.14023 1.84212L5.97649 2.37428L6.38585 2.0468L6.83614 2.37428L6.6724 1.84212L7.12269 1.51464H6.59052L6.38585 1.02341ZM8.71918 1.02341L8.55544 1.51464H7.98234L8.43263 1.84212L8.26889 2.37428L8.71918 2.0468L9.16947 2.37428L8.96479 1.84212L9.41509 1.51464H8.88292L8.71918 1.02341Z" fill="#FFFFFF"/>
</svg>);
export function PhoneInput({dialCode="+1",flag,countryLabel="United States",countryOpen=false,onCountryClick,error=false,valid=false,disabled=false,onDark=false,placeholder="(555) 000-0000",className,...props}){
  const flagNode=flag==null?<FlagUS/>:(typeof flag==="string"?<img src={flag} alt="" width="21" height="14"/>:flag);
  return (<div className={cx("text-input","phone-input",onDark&&"text-input--on-dark",valid&&"text-input--valid",error&&"text-input--error",disabled&&"text-input--disabled",className)}>
    <div className="phone-input__country">
      <button type="button" className="country-trigger" aria-haspopup="listbox" aria-expanded={countryOpen} aria-label={`Country code: ${countryLabel} ${dialCode}`} disabled={disabled} onClick={onCountryClick}>
        <span className="country-trigger__flag">{flagNode}</span>
        <span className="country-trigger__code">{dialCode}</span>
        <svg className="country-trigger__chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d={countryOpen?"M3 7.5L6 4.5L9 7.5":"M3 4.5L6 7.5L9 4.5"} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      <span className="phone-input__divider" aria-hidden="true"/>
    </div>
    <input type="tel" autoComplete="tel-national" className="text-input__field" placeholder={placeholder} disabled={disabled} aria-invalid={error||undefined} {...props}/>
    {valid&&<svg className="text-input__icon" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M11.6662 3.5L5.25017 9.9162L2.3338 6.99975" stroke="var(--interactive-component-text-input-fill-success)" strokeWidth="2" strokeLinecap="round"/></svg>}
  </div>);
}
