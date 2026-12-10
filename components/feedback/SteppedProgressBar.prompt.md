Row of 40x3 pill segments, 4px apart. The first `progress` segments are solid; the rest are the track colour. Exposes `role="progressbar"` with "Step n of m".

```jsx
<SteppedProgressBar steps={4} progress={2} />
<SteppedProgressBar steps={3} progress={1} fill aria-label="Signup progress" />
<SteppedProgressBar onDark steps={5} progress={5} />
```

Use 3 to 8 steps. For continuous progress use LinearProgressBar.
