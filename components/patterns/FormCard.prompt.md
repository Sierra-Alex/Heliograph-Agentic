Shared shell behind CreateAccountForm, BillingDetailsForm, InviteTeammateForm and MultiStepForm (Figma 04 Forms, 13443:33912). Use it to build a new form from the same parts instead of styling one from scratch.

```jsx
<FormCard headline="Request access" subhead="Tell us about your team." actions={<Button type="submit">Request Access</Button>}>
  <FormField label="Work email" hint="Use your company address."><TextInput type="email"/></FormField>
  <FormRow>
    <FormField label="City"><TextInput/></FormField>
    <FormField label="Postal code"><TextInput/></FormField>
  </FormRow>
  <FormField label="Company size" group><SegmentedController options={["1–50","51–500","501+"]}/></FormField>
  <FormChoice control={<Checkbox/>}>Send me product updates</FormChoice>
</FormCard>
```

- Card body: white, 1px `--cards-on-light-border`, 16px radius, 32px padding, 24px gap. It sits inside 8px border spacing with a 24px outer radius.
- `framed` fills that outer ring with `--cards-on-light-glass-fill`, borders it with `--cards-on-light-glass-border` and adds the purple glow. Use it on hero gradients.
- `variant="modal"`: 24px header (20px bottom) with an optional close button, divider, 24px body, divider, 16/24px footer.
- Fields stack 16px apart; label to control 6px (`--inset-form-field-gap`). Buttons sit 12px apart (`--inset-form-actions-gap`).
- `FormField` gives the control an id and links label and hint. Pass `group` for SegmentedController.
- Light surfaces only. Figma has no on-dark form.

## Composition

Nests CoreTypeLockups (H6, left) for the headline and subhead intro. Restyle through those components, not by re-creating their markup.
