# 0003. Three content tiers: public, gated, private

**Status:** accepted (decision: encrypt gated content at build time). The `encrypt-gated` build step and the NdaGate decrypt flow are still to build.

**Context.** The repository is public, so anything committed is readable by anyone. Some case-study detail is covered by NDA. A client-side password check alone does not protect content that is present in public HTML or in the repository.

**Decision.**
- **Public:** committed and deployed.
- **Gated:** plaintext lives only in `_private/` (gitignored); the build commits and deploys an encrypted blob that `NdaGate` decrypts in the browser. Passphrase from an environment variable or GitHub Actions secret.
- **Private:** gitignored; never leaves the machine (source PDFs, raw screenshots, briefs, review logs, zips).

`scripts/check-publish.mjs` blocks a publish if private material or plaintext gated content is staged or built.

**Consequences.** NDA material cannot leak through git history from now on. Cost: one build step and a secret to manage. Old public history (the `legacy-v0` tag) is unchanged; rewriting it is a separate, explicit decision.
