import React from "react";
import { FormCard, FormField, FormChoice } from "./FormCard.jsx";
import { TextInput } from "../forms/TextInput.jsx";
import { PhoneInput } from "../forms/PhoneInput.jsx";
import { SegmentedController } from "../forms/SegmentedController.jsx";
import { Checkbox } from "../forms/Checkbox.jsx";
import { Button } from "../core/Button.jsx";

export function CreateAccountForm({framed=false,headline="Create your account",subhead="Tell us a little about you and your team.",headingTag="h2",companySizes=["1–50","51–500","501+"],submitLabel="Create Account",desktopSize="desktop-plus",className,...props}){
  return (<FormCard size="sm" framed={framed} headline={headline} subhead={subhead} headingTag={headingTag} desktopSize={desktopSize} className={className}
    actions={<Button type="submit">{submitLabel}</Button>} {...props}>
    <FormField label="Full name"><TextInput name="fullName" autoComplete="name" placeholder="Jordan Lee"/></FormField>
    <FormField label="Work email" hint="A confirmation link goes to this address."><TextInput type="email" name="email" autoComplete="email" placeholder="you@company.com"/></FormField>
    <FormField label="Phone number"><PhoneInput name="phone" placeholder="555 0100"/></FormField>
    <FormField label="Company size" group><SegmentedController options={companySizes}/></FormField>
    <FormChoice control={<Checkbox name="updates" defaultChecked/>}>Send me product updates</FormChoice>
  </FormCard>);
}
