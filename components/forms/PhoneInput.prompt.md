36px phone number field. Left: a CountryTrigger button (21x14 flag, dial code, 12px chevron) and a 1x20 divider. Right: a `type="tel"` input. Shares every state with TextInput (hover, focus, valid, error, disabled, onDark).

```jsx
<PhoneInput />
<PhoneInput dialCode="+44" flag="assets/icons/flags/gb.svg" countryLabel="United Kingdom" />
<PhoneInput countryOpen onCountryClick={openCountryList} />
<PhoneInput onDark valid defaultValue="(555) 201-3344" />
```

- The component does not ship a country list. Handle `onCountryClick`, show your own listbox, and pass `countryOpen` while it is open.
- Only the US flag ships today (`assets/icons/flags/us.svg`, also inlined as the default).
- The shell's purple focus ring appears only when the number field has focus. The trigger has its own focus ring.
- Disabled dims the flag to 50%.
