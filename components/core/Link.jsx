import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function Link({href="#",onDark=false,disabled=false,className,children,onClick,...props}){
  return (<a href={disabled?undefined:href} aria-disabled={disabled||undefined} tabIndex={disabled?-1:undefined}
    className={cx("link",onDark&&"link--on-dark",disabled&&"link--disabled",className)}
    onClick={disabled?e=>e.preventDefault():onClick} {...props}>{children}</a>);
}
