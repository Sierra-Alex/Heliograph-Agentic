import React from "react";
import { CoreTypeLockups } from "./CoreTypeLockups.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");

/* Labelled field: links the label and hint to the single control inside it.
   Use group for multi-input controls (SegmentedController, a Radio set). */
export function FormField({label,hint,group=false,className,children}){
  const id=React.useId(),hintId=hint?id+"-hint":undefined,labelId=id+"-label";
  const child=React.Children.only(children);
  const extra=group
    ?{"aria-labelledby":labelId,"aria-describedby":hintId}
    :{id:child.props.id||id,"aria-describedby":hintId};
  return (<div className={cx("fcard__field",className)}>
    {group
      ?<span className="fcard__label" id={labelId}>{label}</span>
      :<label className="fcard__label" id={labelId} htmlFor={child.props.id||id}>{label}</label>}
    {React.cloneElement(child,extra)}
    {hint&&<p className="fcard__hint" id={hintId}>{hint}</p>}
  </div>);
}

/* Checkbox or Radio beside its text. The control renders its own <label>, so the text gets a separate one. */
export function FormChoice({control,children,className}){
  const id=React.useId();
  return (<div className={cx("fcard__choice",className)}>
    {React.cloneElement(control,{id:control.props.id||id})}
    <label className="fcard__choice-label" htmlFor={control.props.id||id}>{children}</label>
  </div>);
}

/* Title and description on the left, Toggle on the right. */
export function FormSwitchRow({title,description,control,className}){
  const id=React.useId();
  return (<div className={cx("fcard__switch",className)}>
    <div className="fcard__switch-text">
      <label className="fcard__switch-title" htmlFor={control.props.id||id}>{title}</label>
      {description&&<p className="fcard__switch-desc" id={id+"-desc"}>{description}</p>}
    </div>
    {React.cloneElement(control,{id:control.props.id||id,"aria-describedby":description?id+"-desc":undefined})}
  </div>);
}

/* Two fields side by side; collapses to one column at phone. */
export function FormRow({children,className}){
  return <div className={cx("fcard__row",className)}>{children}</div>;
}

const CloseIcon=()=>(<svg width="24" height="24" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6.76 15.24l8.48-8.48m0 8.48L6.76 6.76"/></svg>);

export function FormCard({variant="card",framed=false,size="md",headline,subhead,headingTag="h2",header,actions,actionsDivider=false,onClose,closeLabel="Close",desktopSize="desktop-plus",className,children,...props}){
  const H=headingTag;
  const intro=(headline||subhead)&&(<CoreTypeLockups className="fcard__intro" heading="H6" headingTag={H} alignment="left" headline={headline||""} subhead={subhead||""}/>);
  const modal=variant==="modal";
  return (<div className={cx("fcard","fcard--"+size,"fcard--"+desktopSize,framed&&"fcard--framed",modal&&"fcard--modal",className)}>
    <form className="fcard__body" noValidate {...props}>
      {modal?(<>
        <div className="fcard__modal-header">
          {intro}
          {onClose&&<button type="button" className="fcard__close" aria-label={closeLabel} onClick={onClose}><CloseIcon/></button>}
        </div>
        <div className="fcard__divider" role="presentation"/>
        <div className="fcard__fields fcard__modal-body">{children}</div>
        {actions&&<><div className="fcard__divider" role="presentation"/><div className="fcard__actions fcard__modal-footer">{actions}</div></>}
      </>):(<>
        {header}
        {intro}
        <div className="fcard__fields">{children}</div>
        {actions&&actionsDivider&&<div className="fcard__divider" role="presentation"/>}
        {actions&&<div className="fcard__actions">{actions}</div>}
      </>)}
    </form>
  </div>);
}
