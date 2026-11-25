# Connect Claude Code to SlopCannon

You connect by logging in to SlopCannon in your browser. You never copy or paste an API token.

**This is the annoying part, and you only do it once.** Once it's set up, you never touch a terminal command again
except typing `claude`.

## Step 1: Install Claude Code

1. Open a terminal.
    - **Mac:** press Cmd + Space, type `Terminal`, press Enter.
    - **Windows:** press the Windows key, type `PowerShell`, press Enter.
2. Paste the install command for your computer and press Enter.
    - **Mac or Linux:** `curl -fsSL https://claude.ai/install.sh | bash`
    - **Windows:** `irm https://claude.ai/install.ps1 | iex`
3. When it finishes, close the terminal and open a new one.
4. Type `claude` and press Enter. A browser window opens; sign in with your Claude account.
5. Type `/exit` and press Enter to close it for now.

## Step 2: Connect SlopCannon

This kit already contains the connection (`.mcp.json`), so you only log in:

1. Open a terminal **in the kit folder** (see README step 3) and type `claude`.
2. When asked whether to use the **slopcannon** server from this project, choose yes.
3. Type `/mcp` and press Enter. Pick **slopcannon** with the arrow keys, press Enter, choose **Authenticate**.
4. Your browser opens the SlopCannon login page. Log in and click **Approve**.
5. Back in the terminal, **slopcannon** shows as connected. Press Esc.

Claude keeps the login for you. You only do this once.

## Step 3: Check that it works

Type this to Claude. It's free and only reads your account:

> Check my SlopCannon capabilities and credit balance.

Claude should answer with your credit balance. If it does, you're connected.

## Fallback: let Claude use your browser

If the connection in Step 2 won't work, Claude can drive the SlopCannon website in Chrome instead, using the login you
already have there.

1. Install the **Claude in Chrome** extension from the Chrome Web Store and sign in with your Claude account.
2. Log in to [chat.slop.cc](https://chat.slop.cc) in Chrome.
3. Start Claude Code in the kit folder with `claude --chrome` (or type `/chrome` inside Claude Code).
4. Ask: "Use Chrome to open chat.slop.cc and help me make a music video."

The same credit rules apply: Claude must ask before spending anything. In the browser the spend guard can't see the
clicks, so watch for Claude asking you before it presses any generate button.

## If something goes wrong

| Problem | Fix |
| --- | --- |
| `claude: command not found` | Close the terminal, open a new one, try again. |
| The browser didn't open at login | Copy the long link the terminal printed and paste it into your browser. |
| `/mcp` shows slopcannon as failed or needing authentication | Pick it again and choose **Authenticate**. |
| slopcannon isn't in the `/mcp` list | Make sure you started `claude` inside the kit folder, then restart it. |
| Claude says it has no SlopCannon tools | Type `/exit`, start `claude` again in the kit folder, then check `/mcp`. |
| A "hook error" mentioning `node` | Install Node.js 22+ from nodejs.org, then restart Claude Code. |

To disconnect: type `/mcp`, pick **slopcannon**, choose **Clear authentication**.
