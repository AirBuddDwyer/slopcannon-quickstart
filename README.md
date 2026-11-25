# SlopCannon Quickstart Kit

A ready-to-use workspace, production playbook, and cinematography kit for making **SlopCannon** ([chat.slop.cc](https://chat.slop.cc)) music videos with **any AI agent** — **Muse**, **Claude Code**, **Codex CLI**, or **Gemini CLI**.

What's inside:
- **The official SlopCannon skill** (how to plan, quote, generate, review, and assemble a video), pre-wired in both `.agents/skills/` and `.claude/skills/`.
- **Agent-agnostic house rules** (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`): storyboard first, rights confirmation, no cast leaks, and **no spending without your explicit OK for the exact amount**.
- **Built-in Claude Code spend guard** (`.claude/hooks/spend-guard.mjs`): forces confirmation before any call that can spend credits.
- **Lessons from 75+ finished videos** (`docs/`):
  - [**SlopCannon Guide & *Ironic* Case Study**](docs/slopcannon-guide.md) — start here.
  - [**The Biggest Mistakes You Can Make**](docs/slopcannon-mistakes.md) — real war stories (backwards hoops, oversized gyms, grey-studio dissolves) and how to avoid them.
  - [**Cinematography Brief**](docs/cinematography-brief.md) — standing camera, framing, and acting rules (source: ViceLitty).
  - [**Never Again**](docs/never-again.md) — compact pre-flight checklist of every mistake that already cost credits.
  - [**Playbook**](docs/playbook.md) — end-to-end pitching, planning, free fixes, and assembly.

---

## Pick Your Agent

Any AI agent can plan and direct a SlopCannon video, plus any image generator you like (ChatGPT/Codex image gen, Gemini, Flux, Midjourney, etc.) for your character and location stills.

| Agent | Best for | Setup Guide |
| --- | --- | --- |
| **Muse** *(in-browser on chat.slop.cc)* | Zero terminal setup — paste the docs straight into SlopCannon's built-in agent | [docs/connect-muse.md](docs/connect-muse.md) |
| **Claude Code** | Pre-wired MCP + automatic spend-guard hook | [docs/connect-claude-code.md](docs/connect-claude-code.md) |
| **Codex CLI** | Native `AGENTS.md` + MCP + free `gpt-image-2` reference still generation | [docs/connect-codex.md](docs/connect-codex.md) |
| **Gemini CLI** | Native `GEMINI.md` + `.gemini/settings.json` MCP config | [docs/connect-gemini.md](docs/connect-gemini.md) |

### Quick Start (CLI Agents)

1. **Clone or download** this repository (`git clone` or **Code → Download ZIP**).
2. Follow your agent's 5-minute connect guide above to authenticate SlopCannon via browser OAuth (no manual API tokens needed).
3. Open a terminal **inside this folder** and launch your agent (`claude`, `codex`, or `gemini`).
4. Verify your connection for free:
   > Check my SlopCannon capabilities and credit balance.
5. Start your first video:
   > Let's make a SlopCannon music video. Song: [file or name]. Star: [character]. Original video: [YouTube link].

Your agent will read the house rules, build reference stills (or use ones you supply), present a full storyboard, and show you an exact server quote before spending a single credit.

---

## Reference Images & Ideas

- **Always include a hi-res close-up face shot** of your recurring characters alongside any full-body outfit stills — full-body refs alone don't carry enough facial detail to prevent off-model drift in singing close-ups.
- **Location plates are optional polish.** Empty people-free location stills lock set continuity across cuts, but if you're just getting started, character stills + a face closeup are enough to make a funny video.
- **Working out mash-up ideas first:** See [docs/glass-bead-game.md](docs/glass-bead-game.md) and [examples/](examples/) for real brainstorm conversations and treatment briefs.

---

## Keep Your Credits Safe

- **Always run your agent from inside this folder** so it loads `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` and the official skill.
- **Never disable approval prompts** (for Claude Code, never use `--dangerously-skip-permissions` or bypass mode — that turns off the spend guard).
- **Keep your prepaid balance lean.** Your SlopCannon account cannot go negative. Only load the credits you need for the video you're making, and leave auto-reload off — that way a mistake can never spend more than what's sitting in your balance.

---

## Repository Map

| Path | What it is |
| --- | --- |
| `AGENTS.md` | Universal house rules (auto-loaded by Codex CLI, Cursor, OpenCode, etc.) |
| `CLAUDE.md` | House rules for Claude Code (includes spend-guard notes) |
| `GEMINI.md` | House rules for Gemini CLI |
| `.mcp.json` | SlopCannon MCP server config for Claude Code (`https://api.slop.cc/mcp`) |
| `.gemini/settings.json` | SlopCannon MCP server config for Gemini CLI |
| `.claude/settings.json`, `.claude/hooks/spend-guard.mjs` | Claude Code spend-guard hook |
| `.agents/skills/`, `.claude/skills/` | Official `slopcannon-music-video` skill + optional `codex-image-gen` skill |
| `docs/slopcannon-guide.md` | **Start here:** 3-component breakdown + Gilbert Gottfried *Ironic* case study |
| `docs/ironic-13-refs.jpg` | Visual contact sheet of all 13 reference stills from *Ironic* |
| `docs/slopcannon-mistakes.md` | Biggest mistakes & war stories (Space Jam, Teen Spirit, Moonlight, grey-studio dissolves) |
| `docs/grey-studio-dissolve.jpg` | Visual example of plain-grey refs dissolving a scene into a studio lineup |
| `docs/cinematography-brief.md` | Standing camera, framing, and acting brief (source: ViceLitty) |
| `docs/never-again.md` | Compact one-line-per-mistake pre-flight rules |
| `docs/playbook.md` | Full pitch, plan, fire, free-fix, and finish playbook |
| `docs/glass-bead-game.md` | How to develop a mash-up concept into a brief |
| `docs/connect-*.md` | Step-by-step setup guides for Muse, Claude Code, Codex CLI, and Gemini CLI |
| `examples/` | Real planning conversations and treatment briefs |
| `tools/lint_cast.py` | Optional Python check that catches character cast leaks before quoting |
| `tools/gpt-image-2` | Helper wrapper for generating stills via Codex CLI |
| `projects/` | Local workspace for your video projects (ignored by git) |

To refresh the official skill later, ask your agent:
> Re-download the SlopCannon skill from `slop.cc/.well-known/skills/index.json` into `.agents/skills/slopcannon-music-video` and `.claude/skills/slopcannon-music-video`, and show me what changed.
