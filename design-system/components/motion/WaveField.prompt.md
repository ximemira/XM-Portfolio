The signature animated background: dense white contour lines forming a twisted, dune-like surface, drifting slowly with hair-underwater inertia, and bending toward the cursor with spring damping. Respects `prefers-reduced-motion` (renders one static frame).

```jsx
<div style={{ position: 'relative', background: 'var(--dark-accent)', height: 400 }}>
  <WaveField strandCount={46} cols={70} />
</div>
```

Always place inside a `position: relative` dark-background container — the canvas absolutely fills its parent. Use on hero sections and section-break panels only, never behind body text.
