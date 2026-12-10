Full-width status message inside a page or form. 1px border, 4px radius, 12/16 padding, 16px status icon, B4-medium headline and B4 body.

```jsx
<InlineBanner headline="Data is still syncing">Reports may be up to 10 minutes behind.</InlineBanner>
<InlineBanner status="error" headline="Import failed">Check the file has a header row.</InlineBanner>
<InlineBanner status="success" onDark>Your workspace is ready.</InlineBanner>
```

- Colours follow the Tag hues: information = purple, error = lava, warning = mustard, success = grass.
- Error banners use `role="alert"`; the rest use `role="status"`.
- For a temporary notification that floats over the page, use Toast.
