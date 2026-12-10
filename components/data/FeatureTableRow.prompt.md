Row for plan comparison tables. Label column fills the space, then up to four 200px plan columns. 24px padding, 8px gap. Stack rows to build a full table and alternate `color="light"` / `"muted"` for striping.

```jsx
<FeatureTableRow variant="plan-header" label="Compare plans" plans={["Free","Growth","Enterprise"]} />
<FeatureTableRow variant="accordion-header" label="Reporting" open={open} onToggle={()=>setOpen(!open)} controls="grp-reporting" />
<div id="grp-reporting" hidden={!open}>
  <FeatureTableRow label="Funnels" cells={[true,true,true]} />
  <FeatureTableRow color="muted" label="Retention" cells={[false,true,true]} />
  <FeatureTableRow label="Seats" cells={["5","Unlimited","Unlimited"]} />
</div>
```

- Variants: `row` (4px radius, B3 label, mint check cells), `plan-header` (B3 title, B3-medium plan names, divider below), `accordion-header` (24px chevron + H5 title; chevron rotates when closed).
- Cell values: `true` shows the mint check, `false` / `null` is empty (screen readers hear "Not included"), strings render as B3 text.
- Pass the same number of `plans` and `cells` on every row in a table so columns line up.
- `desktopSize`: tablet shares the plan columns equally and drops padding to 16px; phone puts the label on its own line above the cells, hides the plan-header title and steps the group title to H6.
- `headingTag` sets the HTML heading for the accordion title; keep document order (see CLAUDE.md).
- Light surfaces only; Figma has no on-dark version.
