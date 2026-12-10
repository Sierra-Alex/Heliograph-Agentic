import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function FooterLink({href="#",variant="default",className,children,...props}){
  return (<a href={href} className={cx("footer-link","footer-link--"+variant,className)} {...props}>
    <span className="footer-link__label">{children}</span>
    <svg className="footer-link__icon" width="6" height="8" viewBox="0 0 6 8" fill="none" aria-hidden="true"><path d="M5.10275 3.89767L0.922637 7.77651L0 6.87271L2.52313 4.61319L3.39722 3.88867L2.52313 3.16333L0 0.922636L0.922637 0L5.10275 3.89767Z" fill="currentColor"/></svg>
  </a>);
}
