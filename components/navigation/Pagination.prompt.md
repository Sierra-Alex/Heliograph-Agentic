Small round prev/next arrows (RoundIconButton sm) around B4 page numbers. The current page is full strength; other pages are 80% and underline on hover. Long ranges collapse to "…".

```jsx
<Pagination page={page} pageCount={12} onChange={setPage} />
<Pagination page={3} pageCount={8} getHref={p => `/blog?page=${p}`} />
<Pagination onDark page={1} pageCount={3} onChange={setPage} />
```

- Arrows disable on the first and last page.
- Use `getHref` for crawlable page links; otherwise pages are buttons.
- Always shows the first and last page; `siblingCount` sets how many neighbours of the current page show.
