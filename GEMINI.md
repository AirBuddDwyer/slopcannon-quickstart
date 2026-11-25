# SlopCannon Quickstart: House Rules for Gemini CLI

Read and follow **all rules in `AGENTS.md`** first — they are the shared house rules for this workspace.

## Gemini-specific notes
- **SlopCannon MCP connection:** `.gemini/settings.json` pre-configures the `slopcannon` remote MCP server (`https://api.slop.cc/mcp`). Authenticate once via `/mcp auth slopcannon` (or see `docs/connect-gemini.md`).
- **Skills path:** Read the official SlopCannon skill at `.agents/skills/slopcannon-music-video/SKILL.md` (and its `references/` files) before quoting, generating, or assembling.
- **Spend safety:** Because Gemini CLI does not run Claude Code's `.claude/hooks/spend-guard.mjs` hook, you must enforce the `AGENTS.md` spend rules strictly yourself: **never** call `slopcannon_submit_generation`, `slopcannon_create_render_request`, `slopcannon_create_audio_spot`, or any publishing/payment tool until the human explicitly approves the exact credit amount in this session.
