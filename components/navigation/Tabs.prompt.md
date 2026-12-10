Joined row of 36px tabs (B5, 8/10 padding, 4px outer radius). Built as a `role="tablist"`: arrow keys, Home and End switch tabs; only the active tab is in the tab order.

```jsx
<Tabs tabs={["Overview","Reports","Settings"]} />
<Tabs tabs={[{label:"Events",value:"e",controls:"panel-e"},{label:"Users",value:"u",controls:"panel-u"}]} value={tab} onChange={setTab} />
<Tabs onDark tabs={["Day","Week",{label:"Month",disabled:true}]} />
```

States per tab: default, hover (purple border), pressed (7% fill), focus (purple border + glow, keyboard only), active (20% purple fill), error (per tab, `error: true`), disabled.

Pair each tab with a `role="tabpanel"` element whose `aria-labelledby` points at the tab's `id`. For a compact filter toggle inside a form, use SegmentedController instead.
