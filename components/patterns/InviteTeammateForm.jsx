import React from "react";
import { FormCard, FormField, FormChoice } from "./FormCard.jsx";
import { TextInput } from "../forms/TextInput.jsx";
import { PhoneInput } from "../forms/PhoneInput.jsx";
import { Checkbox } from "../forms/Checkbox.jsx";
import { Button } from "../core/Button.jsx";

export function InviteTeammateForm({framed=false,headline="Invite a teammate",subhead="They get an email with a link to join this workspace.",headingTag="h2",submitLabel="Invite",onClose,closeLabel="Close",desktopSize="desktop-plus",className,...props}){
  return (<FormCard variant="modal" size="md" framed={framed} headline={headline} subhead={subhead} headingTag={headingTag} onClose={onClose} closeLabel={closeLabel} desktopSize={desktopSize} className={className}
    actions={<Button type="submit">{submitLabel}</Button>} {...props}>
    <FormField label="Full name"><TextInput name="fullName" autoComplete="off" placeholder="Jordan Lee"/></FormField>
    <FormField label="Work email" hint="Must be an address at your company domain."><TextInput type="email" name="email" autoComplete="off" placeholder="name@company.com"/></FormField>
    <FormField label="Phone number"><PhoneInput name="phone" placeholder="555 0100"/></FormField>
    <FormChoice control={<Checkbox name="welcome" defaultChecked/>}>Send a welcome email</FormChoice>
  </FormCard>);
}
