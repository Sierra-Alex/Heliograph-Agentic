import React from "react";
const cx=(...a)=>a.filter(Boolean).join(" ");
const ICONS={
  information:<><path d="M19.909 12C19.909 16.3681 16.368 19.9091 11.9999 19.9091C7.63184 19.9091 4.09082 16.3681 4.09082 12C4.09082 7.63193 7.63184 4.09091 11.9999 4.09091C16.368 4.09091 19.909 7.63193 19.909 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 11.1818V15.8182" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 9.21819C12.5121 9.21819 12.9273 8.80304 12.9273 8.29092C12.9273 7.7788 12.5121 7.36365 12 7.36365C11.4879 7.36365 11.0728 7.7788 11.0728 8.29092C11.0728 8.80304 11.4879 9.21819 12 9.21819Z" fill="currentColor"/></>,
  error:<><path d="M19.909 12C19.909 16.3681 16.368 19.9091 11.9999 19.9091C7.63184 19.9091 4.09082 16.3681 4.09082 12C4.09082 7.63193 7.63184 4.09091 11.9999 4.09091C16.368 4.09091 19.909 7.63193 19.909 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M9.27246 9.27273L14.727 14.7273M14.727 9.27273L9.27246 14.7273" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></>,
  warning:<><path d="M12 9.81817V13.3636M10.5818 4.90908C10.7253 4.65983 10.9319 4.4528 11.1809 4.30884C11.4299 4.16488 11.7124 4.08908 12 4.08908C12.2876 4.08908 12.5701 4.16488 12.8191 4.30884C13.068 4.4528 13.2747 4.65983 13.4181 4.90908L20.0727 16.6364C20.2164 16.8852 20.292 17.1675 20.2919 17.4548C20.2919 17.7421 20.2162 18.0244 20.0724 18.2732C19.9287 18.522 19.722 18.7285 19.4731 18.8721C19.2242 19.0156 18.9418 19.0911 18.6545 19.0909H5.34542C5.05809 19.0911 4.77578 19.0156 4.52687 18.8721C4.27797 18.7285 4.07125 18.522 3.9275 18.2732C3.78376 18.0244 3.70805 17.7421 3.70801 17.4548C3.70796 17.1675 3.78357 16.8852 3.92724 16.6364L10.5818 4.90908Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 16.8545C12.5121 16.8545 12.9273 16.4394 12.9273 15.9273C12.9273 15.4152 12.5121 15 12 15C11.4879 15 11.0728 15.4152 11.0728 15.9273C11.0728 16.4394 11.4879 16.8545 12 16.8545Z" fill="currentColor"/></>,
  success:<><path d="M19.909 12C19.909 16.3681 16.368 19.9091 11.9999 19.9091C7.63184 19.9091 4.09082 16.3681 4.09082 12C4.09082 7.63193 7.63184 4.09091 11.9999 4.09091C16.368 4.09091 19.909 7.63193 19.909 12Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.5 12.25L10.75 14.5L15.5 9.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></>,
};
const StatusIcon=({status})=>(<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">{ICONS[status]||ICONS.information}</svg>);
export function Toast({status="information",headline,children,onDark=false,icon,onClose,closeLabel="Dismiss",role,className,...props}){
  return (<div role={role||(status==="error"?"alert":"status")} className={cx("toast","toast--"+status,onDark&&"toast--on-dark",className)} {...props}>
    <span className="toast__icon-row"><span className="toast__icon">{icon!==undefined?icon:<StatusIcon status={status}/>}</span></span>
    <div className="toast__text">
      {headline&&<p className="toast__headline">{headline}</p>}
      {children!=null&&<div className="toast__body">{children}</div>}
    </div>
    {onClose&&<button type="button" className="toast__close" aria-label={closeLabel} onClick={onClose}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.91602 11.0836L11.0833 4.91635M11.0833 11.0836L4.91602 4.91635" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </button>}
  </div>);
}
