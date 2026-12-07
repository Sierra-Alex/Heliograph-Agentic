import React from "react";
import { FormCard, FormField, FormRow, FormChoice } from "./FormCard.jsx";
import { TextInput } from "../forms/TextInput.jsx";
import { PhoneInput } from "../forms/PhoneInput.jsx";
import { NumberInput } from "../forms/NumberInput.jsx";
import { Checkbox } from "../forms/Checkbox.jsx";
import { Button } from "../core/Button.jsx";

export function BillingDetailsForm({framed=false,headline="Billing details",subhead="Used on invoices and receipts.",headingTag="h2",defaultSeats=1,submitLabel="Save Changes",desktopSize="desktop-plus",className,...props}){
  return (<FormCard size="lg" framed={framed} headline={headline} subhead={subhead} headingTag={headingTag} desktopSize={desktopSize} className={className}
    actions={<Button type="submit">{submitLabel}</Button>} {...props}>
    <FormRow>
      <FormField label="First name"><TextInput name="firstName" autoComplete="given-name" placeholder="Jordan"/></FormField>
      <FormField label="Last name"><TextInput name="lastName" autoComplete="family-name" placeholder="Lee"/></FormField>
    </FormRow>
    <FormRow>
      <FormField label="Work email"><TextInput type="email" name="email" autoComplete="email" placeholder="you@company.com"/></FormField>
      <FormField label="Phone number"><PhoneInput name="phone" placeholder="555 0100"/></FormField>
    </FormRow>
    <FormRow>
      <FormField label="City"><TextInput name="city" autoComplete="address-level2" placeholder="Portland"/></FormField>
      <FormField label="Postal code"><TextInput name="postalCode" autoComplete="postal-code" placeholder="97201"/></FormField>
    </FormRow>
    <FormRow>
      <FormField label="Seats"><NumberInput name="seats" defaultValue={defaultSeats} min={1}/></FormField>
    </FormRow>
    <FormChoice control={<Checkbox name="emailInvoices" defaultChecked/>}>Email invoices to this address</FormChoice>
  </FormCard>);
}
