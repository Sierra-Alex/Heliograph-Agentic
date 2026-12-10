Account creation form (Figma 01 SingleColumnForm, 13361:24495). Built on FormCard, size sm (440px card).

```jsx
<CreateAccountForm onSubmit={e => { e.preventDefault(); }} />
<CreateAccountForm framed />
```

- Fields: Full name, Work email (with hint), Phone number (PhoneInput), Company size (SegmentedController), then a "Send me product updates" checkbox.
- Use `framed` on a hero gradient and the plain card on light surfaces.
- Figma's hint reads "We will send a confirmation link…". The default is reworded to "A confirmation link goes to this address." because copy uses second person, not "we".
