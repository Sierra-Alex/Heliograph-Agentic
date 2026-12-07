Trail of B5 labels, each followed by a 16px chevron. Ancestors are links (underline on hover), the current page is 80% and not a link, upcoming steps are 60%.

```jsx
<Breadcrumb items={[{label:"Docs",href:"/docs"},{label:"Reports",href:"/docs/reports"},"Funnels"]} />
<Breadcrumb maxItems={3} items={[{label:"Home",href:"/"},{label:"Docs",href:"/docs"},{label:"Reports",href:"/docs/reports"},"Funnels"]} />
<Breadcrumb onDark items={[{label:"Plan",href:"#"},{label:"Details",current:true},{label:"Payment",upcoming:true}]} />
```

- Renders `<nav aria-label="Breadcrumb"><ol>`; the current item gets `aria-current="page"`.
- The last item has no trailing chevron (Figma shows one; dropped in code as it points nowhere).
- `maxItems` collapses the middle into a single "…" item.
