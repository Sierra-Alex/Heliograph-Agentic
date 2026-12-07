36px search field wrapped in a `role="search"` landmark. Visually identical to TextInput (same states, same tokens); the browser's clear button and search decoration are removed. No search icon, matching Figma.

```jsx
<SearchField />
<SearchField onDark placeholder="Search docs" />
<SearchField error defaultValue="zzzz" />
```

Use it for site or docs search. For any other single-line entry use TextInput.
