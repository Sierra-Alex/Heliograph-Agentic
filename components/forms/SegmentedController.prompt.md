Joined row of single-select segments (8/10 padding, B5 text, 4px outer radius). Built as a `role="radiogroup"`: arrow keys, Home and End move the selection; only the selected segment is in the tab order.

```jsx
<SegmentedController options={["Monthly","Annual"]} />
<SegmentedController options={["Day","Week","Month"]} value={range} onChange={setRange} aria-label="Date range" />
<SegmentedController onDark options={["Events","Users",{label:"Groups",disabled:true}]} />
<SegmentedController error options={["Yes","No"]} />
```

States per segment: default, hover (purple border), focus (purple border + glow, keyboard only), selected (20% purple fill, purple border), error, disabled.

Keep labels to one or two words in Title Case. Use 2 to 5 segments; past that use a select.
