# Connect Gemini CLI to SlopCannon

Gemini CLI automatically reads `GEMINI.md`, loads the skills in `.agents/skills/`, and picks up the SlopCannon MCP server pre-configured in `.gemini/settings.json`.

## Step 1: Install Gemini CLI

1. Install Node.js 22+ from [nodejs.org](https://nodejs.org) (LTS).
2. Install Gemini CLI:
   ```bash
   npm install -g @google/gemini-cli
   ```
3. Run `gemini` once and sign in with your Google account (or API key).

## Step 2: Authenticate SlopCannon

Because `.gemini/settings.json` already points to `https://api.slop.cc/mcp`, you just log in:

1. Open a terminal **inside this folder** and run `gemini`.
2. Inside Gemini CLI, run:
   ```text
   /mcp auth slopcannon
   ```
3. Log in to SlopCannon in the browser window that opens and click **Approve**.

## Step 3: Check That It Works

Ask Gemini (free):

> Check my SlopCannon capabilities and credit balance.

## Spend Safety Note

Gemini CLI does not run Claude Code's `.claude/hooks/spend-guard.mjs` hook. Keep approval confirmations enabled (never run in YOLO/auto-approve mode), always verify the exact credit quote before approving any generation, and keep your prepaid SlopCannon balance lean.
