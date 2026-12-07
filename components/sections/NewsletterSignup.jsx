import React from "react";
import { CoreTypeLockups } from "../patterns/CoreTypeLockups.jsx";
import { TextInput } from "../forms/TextInput.jsx";
import { Button } from "../core/Button.jsx";
import { ImageRatio } from "../patterns/ImageRatio.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");
export function NewsletterSignup({layout="centered",color="default",onDark=false,hue="purple",headline="Newsletter signup",subhead="One email a month with new guides, templates and product updates.",headingTag="h2",placeholder="you@company.com",submitLabel="Sign Up",legal="By subscribing you agree to the privacy policy. Unsubscribe at any time.",onSubmit,desktopSize="desktop-plus",className,children,...props}){
  const id=React.useId();
  const split=layout==="split";
  const submit=e=>{e.preventDefault();if(onSubmit)onSubmit(new FormData(e.currentTarget).get("email"));};
  return (<section className={cx("nls","nls--"+layout,onDark?"nls--on-dark":"nls--"+color,onDark&&"nls--"+hue,"nls--"+desktopSize,className)} {...props}>
    <div className="nls__content">
      <CoreTypeLockups className="nls__lockup" heading="H4" headingTag={headingTag} alignment={split?"left":"center"} onDark={onDark} hue={hue} headline={headline} subhead={subhead} desktopSize={desktopSize}/>
      <form className="nls__signup" onSubmit={submit} noValidate>
        <label className="nls__label" htmlFor={id}>Email address</label>
        <div className="nls__row">
          <TextInput id={id} name="email" type="email" autoComplete="email" required placeholder={placeholder} onDark={onDark} aria-describedby={legal?id+"-legal":undefined}/>
          <Button type="submit" size="sm" onDark={onDark}>{submitLabel}</Button>
        </div>
        {legal&&<p className="nls__legal" id={id+"-legal"}>{legal}</p>}
      </form>
    </div>
    {split&&<div className="nls__media">{children||<ImageRatio ratio="1:2" className="nls__placeholder" aria-hidden="true"/>}</div>}
  </section>);
}
