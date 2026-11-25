# Connect Codex CLI to SlopCannon

Codex CLI automatically reads `AGENTS.md` and the skills in `.agents/skills/` when launched from this folder. As a bonus, if you have a paid ChatGPT plan, Codex can also generate your character and location reference stills for free via `tools/gpt-image-2`.

## Step 1: Install Codex CLI

1. Install Node.js 22+ from [nodejs.org](https://nodejs.org) (LTS).
2. Install Codex CLI:
   ```bash
   npm install -g @openai/codex
   ```
3. Run `codex` once and sign in with your ChatGPT / OpenAI account.

## Step 2: Add & Authenticate the SlopCannon MCP Server

Run these two commands once from a terminal:

```bash
codex mcp add slopcannon --url https://api.slop.cc/mcp
codex mcp login slopcannon
```

Your browser will open the SlopCannon login page. Log in and click **Approve**. You never need to copy or paste an API token.

## Step 3: Start Codex in This Folder

Open a terminal inside the kit folder and run:

```bash
codex
```

Check that everything is connected (free):

> Check my SlopCannon capabilities and credit balance.

## Spend Safety Note

Codex CLI does not run Claude Code's `.claude/hooks/spend-guard.mjs` hook, so keep Codex's normal approval prompts turned on (never pass `--dangerously-bypass-approvals-and-sandbox`), always read the exact credit quote before saying yes, and keep only the credits you need for the current video in your SlopCannon balance.
