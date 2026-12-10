Billing details form (Figma 02 TwoColumnForm, 13445:34194). Built on FormCard, size lg (720px card).

```jsx
<BillingDetailsForm />
<BillingDetailsForm framed defaultSeats={12} />
```

- Rows of two: First/Last name, Work email/Phone, City/Postal code. Seats (NumberInput, min 1) takes the left column.
- Ends with an "Email invoices to this address" checkbox and a Save Changes button.
- At `desktopSize="phone"` every row stacks to one column.
