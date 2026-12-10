Full-width 3px pill track with a near-black indicator (light on dark) and a centred B5 percentage label 8px above.

```jsx
<LinearProgressBar value={50} />
<LinearProgressBar value={3} max={4} label="Step 3 of 4" />
<LinearProgressBar onDark value={80} showLabel={false} aria-label="Upload progress" />
```

Use it for continuous progress (uploads, imports). For a fixed number of steps use SteppedProgressBar.
