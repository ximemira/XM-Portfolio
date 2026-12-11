# 0001. Astro with React components

**Status:** accepted

**Context.** The portfolio deploys to GitHub Pages (static files only). The previous version was bundled output with no readable source. Existing components were React.

**Decision.** Astro for pages, layouts and routing; design-system components stay React (`.tsx`) so Storybook and Astro share them. Components render to static HTML; only interactive ones (WaveField, Stepper, NdaGate) get a `client:` directive and ship JavaScript.

**Consequences.** Each route is a real HTML file, so reload never 404s and no router code is needed. Fast, accessible by default. Cost: two file types (`.astro` for pages, `.tsx` for components).
