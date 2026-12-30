# Marketplace development

## What belongs in the plugin, and what belongs in this repo

Installations copy the entire plugin directory. Put skills and their runtime
dependencies under `plugins/<name>/`. Keep development checks in `tests/`,
release tooling in `scripts/` and contributor guidance in `docs/`.

## Verification

When changing the harness manifest, edit the Claude manifest and run
`node scripts/harness-manifest.mjs generate` from the repository root to
synchronize Codex metadata. Check the generated diff before committing.

Run `bash tests/run-all.sh` for the offline suite. It checks the skill inventory,
manifest consistency, release transactions in disposable local repositories and
toolkit behavior. It requires Node, Git, jq, Bash and Python 3. When changing
API spec extraction or rendering, run `bash tests/toolkit/api-spec-viewer-check.sh`
separately with permission to fetch the sample repositories.

For skill changes, inspect the instructions against a representative user
request. Metadata checks alone cannot establish agent behavior.
