Data table built on a native `<table>`. Muted 36px header row (B5-medium, headline colour), 40px body rows (B5, body colour) with a divider under each row, 12px cell padding.

```jsx
<Table
  selectable
  columns={[
    {key:"name",label:"Name"},
    {key:"status",label:"Status",render:r=><Tag size="sm" color="purple">{r.status}</Tag>},
    {key:"updated",label:"Updated"},
    {key:"events",label:"Events",type:"numeric",sortable:false},
  ]}
  rows={[
    {id:1,name:"Signup funnel",status:"Live",updated:"2 hours ago",events:"12,408"},
    {id:2,name:"Retention by plan",status:"Draft",updated:"Yesterday",events:"3,112",disabled:true},
  ]}
  sort={sort} onSortChange={setSort}
/>
```

- Header cells: default, hover (7% fill), pressed (10%), focus (white, purple border, glow, 4px radius). Sort icon at 50% when unsorted, arrow up or down when sorted. `aria-sort` is set on the `<th>`.
- Rows: default, hover (7%), selected (10%), selected hover (both layered), focus (white, purple outline plus glow; pass `tabIndex={0}` to a `TableRow` to make it focusable), disabled (grey text, disabled checkbox).
- `type: "numeric"` right-aligns the header and cells with tabular figures.
- Slot cells: use `render` to drop in a Tag or other small component. Tags take the section hue (purple by default).
- For custom layouts compose `TableHeaderCell`, `TableRow` and `TableCell` inside your own `<table className="table">`.
- Light surfaces only; Figma has no on-dark table.
