Client-side password gate for NDA'd case-study detail (Peak Financial Group). Intro/impact stay public; detailed slides sit behind this.

```jsx
<NdaGate description="Detailed research, IA, and design-system slides are under NDA." password="peak2026" onUnlock={reveal} />
```

This is a placeholder deterrent, not real security — the password ships in client code.
