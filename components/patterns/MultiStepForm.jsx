import React from "react";
import { FormCard, FormField, FormRow, FormChoice, FormSwitchRow } from "./FormCard.jsx";
import { TextInput } from "../forms/TextInput.jsx";
import { PhoneInput } from "../forms/PhoneInput.jsx";
import { NumberInput } from "../forms/NumberInput.jsx";
import { Radio } from "../forms/Radio.jsx";
import { Toggle } from "../forms/Toggle.jsx";
import { SteppedProgressBar } from "../feedback/SteppedProgressBar.jsx";
import { Button } from "../core/Button.jsx";
const cx=(...a)=>a.filter(Boolean).join(" ");

const STEPS=[
  {headline:"Your details",subhead:"Tell us who is setting up the workspace."},
  {headline:"Workspace",subhead:"Name your workspace and set its size."},
  {headline:"Preferences",subhead:"Pick a billing cycle and the emails you get."},
  {headline:"Review and create",subhead:"Check your answers. Go back to change anything."}
];
const EMPTY={fullName:"",email:"",phone:"",workspace:"",city:"",postalCode:"",seats:1,billing:"monthly",productUpdates:true,weeklyDigest:false};

function Summary({title,rows}){
  return (<div className="msf__summary">
    <p className="msf__summary-title">{title}</p>
    <dl className="msf__summary-rows">{rows.map(([k,v])=>(<div className="msf__summary-row" key={k}><dt>{k}</dt><dd>{v===""||v==null?"Not set":v}</dd></div>))}</dl>
  </div>);
}

export function MultiStepForm({framed=false,headingTag="h2",step:stepProp,defaultStep=0,onStepChange,defaultValues,onComplete,submitLabel="Create Workspace",nextLabel="Continue",backLabel="Back",desktopSize="desktop-plus",className,...props}){
  const [own,setOwn]=React.useState(defaultStep);
  const step=Math.max(0,Math.min(STEPS.length-1,stepProp??own));
  const go=n=>{if(stepProp==null)setOwn(n);onStepChange&&onStepChange(n);};
  const [v,setV]=React.useState({...EMPTY,...defaultValues});
  const set=k=>e=>setV(s=>({...s,[k]:e&&e.target?(e.target.type==="checkbox"?e.target.checked:e.target.value):e}));
  const last=step===STEPS.length-1;
  const submit=e=>{e.preventDefault();if(last)onComplete&&onComplete(v);else go(step+1);};
  const s=STEPS[step];

  let content;
  if(step===0)content=(<>
    <FormField label="Full name"><TextInput name="fullName" autoComplete="name" placeholder="Jordan Lee" value={v.fullName} onChange={set("fullName")}/></FormField>
    <FormField label="Work email" hint="A confirmation link goes to this address."><TextInput type="email" name="email" autoComplete="email" placeholder="you@company.com" value={v.email} onChange={set("email")}/></FormField>
    <FormField label="Phone number"><PhoneInput name="phone" placeholder="555 0100" value={v.phone} onChange={set("phone")}/></FormField>
  </>);
  else if(step===1)content=(<>
    <FormField label="Workspace name"><TextInput name="workspace" placeholder="Northwind" value={v.workspace} onChange={set("workspace")}/></FormField>
    <FormRow>
      <FormField label="City"><TextInput name="city" autoComplete="address-level2" placeholder="Portland" value={v.city} onChange={set("city")}/></FormField>
      <FormField label="Postal code"><TextInput name="postalCode" autoComplete="postal-code" placeholder="97201" value={v.postalCode} onChange={set("postalCode")}/></FormField>
    </FormRow>
    <FormRow><FormField label="Seats"><NumberInput name="seats" min={1} value={v.seats} onChange={set("seats")}/></FormField></FormRow>
  </>);
  else if(step===2)content=(<>
    <fieldset className="msf__group">
      <legend className="fcard__label">Billing cycle</legend>
      <FormChoice control={<Radio name="billing" value="monthly" checked={v.billing==="monthly"} onChange={set("billing")}/>}>Monthly</FormChoice>
      <FormChoice control={<Radio name="billing" value="annual" checked={v.billing==="annual"} onChange={set("billing")}/>}>Annual</FormChoice>
    </fieldset>
    <FormSwitchRow title="Product updates" description="New features and improvements." control={<Toggle checked={v.productUpdates} onChange={set("productUpdates")}/>}/>
    <FormSwitchRow title="Weekly digest" description="A summary of activity in your workspace." control={<Toggle checked={v.weeklyDigest} onChange={set("weeklyDigest")}/>}/>
  </>);
  else{
    const emails=[v.productUpdates&&"Product updates",v.weeklyDigest&&"Weekly digest"].filter(Boolean).join(", ")||"None";
    const loc=[v.city,v.postalCode].filter(Boolean).join(", ");
    content=(<>
      <Summary title="Your details" rows={[["Full name",v.fullName],["Work email",v.email],["Phone number",v.phone&&"+1 "+v.phone]]}/>
      <div className="fcard__divider" role="presentation"/>
      <Summary title="Workspace" rows={[["Workspace name",v.workspace],["Location",loc],["Seats",v.seats]]}/>
      <div className="fcard__divider" role="presentation"/>
      <Summary title="Preferences" rows={[["Billing cycle",v.billing==="annual"?"Annual":"Monthly"],["Emails",emails]]}/>
    </>);
  }

  return (<FormCard size="md" framed={framed} headline={s.headline} subhead={s.subhead} headingTag={headingTag} desktopSize={desktopSize} className={cx("msf",className)} onSubmit={submit}
    header={<div className="msf__progress">
      <p className="msf__count" aria-live="polite">Step {step+1} of {STEPS.length}</p>
      <SteppedProgressBar steps={STEPS.length} progress={step+1} fill aria-label="Setup progress"/>
    </div>}
    actionsDivider
    actions={<>
      {step>0&&<Button type="button" variant="secondary" onClick={()=>go(step-1)}>{backLabel}</Button>}
      <Button type="submit">{last?submitLabel:nextLabel}</Button>
    </>} {...props}>
    <div className="msf__content">{content}</div>
  </FormCard>);
}
