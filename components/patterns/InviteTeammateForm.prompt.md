Modal invite form (Figma 03 ModalForm, 13361:24910). Built on FormCard `variant="modal"`, size md (480px card).

```jsx
<InviteTeammateForm onClose={() => setOpen(false)} />
```

- Header (H6 title, subhead, 32px close button), divider, fields, divider, footer with the Invite button.
- Only the panel is supplied. Put it in your own dialog (role="dialog", aria-modal, focus trap, scrim). Figma shows a grey scrim behind it.
- Fields: Full name, Work email (hint: company domain), Phone number, then a "Send a welcome email" checkbox.
