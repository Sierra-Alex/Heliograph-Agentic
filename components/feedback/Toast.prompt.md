Notification card: 8px padding, 24px tinted icon tile, B4-medium headline, B4 subhead and an optional 16px close button. Same hue mapping as InlineBanner.

```jsx
<Toast status="success" headline="Report saved" onClose={dismiss}>Find it under Saved Reports.</Toast>
<Toast status="error" headline="Could not connect" onClose={dismiss} />
<Toast onDark headline="New data available">Refresh to see the last hour.</Toast>
```

The component is the card only. Stack toasts in a fixed region of your layout, give the region `aria-live="polite"`, and auto-dismiss non-error toasts after a few seconds.
