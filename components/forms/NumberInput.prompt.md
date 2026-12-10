36px number field. Left: the value. Right: a stepper of two 24x24 StepButtons (minus, plus) split by a 1x20 divider. Native browser spinners are hidden. Shares every state with TextInput.

```jsx
<NumberInput defaultValue={1} min={0} max={10} />
<NumberInput value={seats} onChange={setSeats} step={5} />
<NumberInput onDark valid defaultValue={12} />
```

- Works controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).
- Step buttons disable at `min` / `max`, and when the field is disabled.
- StepButton states: hover and pressed get a 10% fill; keyboard focus gets a 1px purple ring, the glow, and a purple icon.
- The shell's focus ring appears only when the number field has focus.
