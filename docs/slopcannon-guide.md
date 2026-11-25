# SlopCannon Guide

How to make a SlopCannon video — and how to draw the rest of the owl.

At the highest level, every SlopCannon music video is made of **three basic components**:

1. **The audio.** One MP3 — usually a voice-swapped song or a full pre-mixed soundtrack.
2. **The pictures.** Reference stills for your characters and locations.
3. **Instructions to the Producer.** Both the **script** (what happens on every beat) and the **cinematography** (camera, framing, lighting, acting, and continuity locks).

Saying *"just put those three together"* is a classic **"draw the rest of the owl"** joke, because Component #3 is huge — it's the difference between burning credits on chaotic AI fever dreams and getting an entire 4-minute music video to land cleanly on the first pass.

## What you actually need

- **A SlopCannon account** (`chat.slop.cc`).
- **An AI agent to plan and direct.** They all work — **Muse** (built right into SlopCannon), **Claude**, **Codex**, or **Gemini**. *(This kit pre-wires Claude Code with MCP, house rules, and a spend guard — see `README.md` and `docs/connect-claude-code.md`.)*
- **An image generator for your reference stills.** SlopCannon holds characters and sets consistent by referencing still images you supply. Use whatever image generator you like best (ChatGPT/Codex image gen, Gemini, Flux, Midjourney, etc.) to generate your stills before filming.

## Case study: Gilbert Gottfried – *Ironic* (Alanis Morissette)

**Stats:** 3:50 runtime · 22 scenes · **13 reference stills** · **0 rerolls** (22 for 22 on Take 1) · 1,845 credits total in 2K widescreen.

### 1. The audio
One finished MP3 of Gilbert Gottfried singing *Ironic* (created first via an RVC voice swap). Word-level timestamps from the vocal track let scene cuts land cleanly in natural breathing gaps between lyrics — never mid-word.

### 2. The pictures (13 stills — built from 3 source photos)
You don't have to hand-craft these. Starting from **3 real photos of Gilbert Gottfried**, **Codex (`gpt-image-2`)** generated a **13-still reference pack** (see `docs/ironic-13-refs.jpg`):

- **6 character stills:**
  - **Hi-res face closeup (`GILBERT_FACE`) — non-negotiable:** One sharp, unobstructed, high-resolution close-up of the character's face. Full-body or knees-up outfit pictures alone don't give the video model enough facial detail, and without a closeup face anchor your character will drift off-model (especially on singing close-ups). In *Ironic*, `GILBERT_FACE` was attached to 11 scenes alongside the costume ref.
  - **4 car looks + bare-headed finale:** Driver (red beanie, scarf, winter jacket, turquoise gloves), Driver bare-headed (finale), Back-Left (Kelly-green sweater, shaggy hair), Back-Right (yellow cardigan + braids), and Front Passenger (red cable-knit sweater).
- **7 people-free location stills:**
  - **5 empty car-interior angles** (driver seat, front passenger, back-left with opera window, back-right, forward windshield highway POV) + **2 outdoor bookends** (snowy gas station opening, empty car at dusk ending), all generated completely empty (`NO people`).

**The honest part:** if we had skipped all 7 location plates and only used the 4 Gilbert costume stills (plus the hi-res face closeup), the car would have looked different in nearly every shot — **but the video itself would have been largely the same, and just as funny.** Location plates are optional continuity polish, not a barrier to getting started.

### 3. Instructions to the Producer ("the rest of the owl")
This is where script and cinematography combine so the model doesn't improvise badly:

1. **Creative Bible (look & mood only — zero character names):** 1996 35mm film grain, salt-crusted 1978 Lincoln Continental Mark V with warm tan leather seats, cold overcast daylight shifting to dusk, played 100% straight with zero camp. Plus standing camera/acting rules (`docs/cinematography-brief.md`). Never put character names in the shared bible — mentioning a character outside their own scenes causes off-model lookalike leaks.
2. **Beat-by-beat script timed to the lyrics & original video:** Spell out physical acting and expressions with timestamps rather than generic summaries (e.g., Scene 5: *"leans forward mouth wide open screaming 'It's like rain on your wedding day' (0:37.9–0:41.5), throws head all the way back against the headrest eyes squeezed shut (0:41.5–0:43.0), whips head straight down headbanging (0:43.0–0:44.0)"*).
3. **Per-scene continuity locks on every scene:**
   - **Cast Limit:** names the *only* character allowed in that shot (`no lookalikes`).
   - **Space Lock & Locked Sides:** fixes screen geography (`Green Gilbert center-right with oval opera window frame-left`) so seats and windows never flip.
   - **Camera & Lighting blocks:** shot size, angle, lens, single believable camera move (or locked off), and light source.
4. **Storyboard first, spend second:** Review every scene, ref pairing, and timing beat on the storyboard (0 credits) before quoting or firing.

## Giving your agent the job

Give your agent the three pieces and say what you want:

> Here's the song and a picture of the main character. Here's the original video: [link]. Plan a shot-for-shot parody of this.

The agent watches the original, plans the scenes, writes the prompts, tests the riskiest scene, and assembles the film. **It asks before spending any credits, with the exact amount.** In this kit, Claude's working rules are in `CLAUDE.md`, `.claude/skills/slopcannon-music-video/SKILL.md`, and `docs/never-again.md`.

**The simplest safety net: don't keep much in your account.** The balance can't go negative, so the most a mistake can ever cost is what's in there. Buy credits for the video you're making, not a stockpile.

## What matters most

**Funny beats polished.** Before paying to fix a flaw, ask: *does it kill the joke?*

- **Remake a famous video.** Every top-tier video recreates one people already know.
- **Make the joke readable in 3 seconds**, even for someone who doesn't follow you.
- **Use a song and cast people recognize.** Anything unfamiliar costs reach, however much gets spent.
- **Always attach a hi-res close-up face shot** so your lead stays on-model.
- **Make it because you want it.**

## Scaling up (same three pieces at every level)

| Scale | Scenes & stills | Example |
| --- | --- | --- |
| Tight single-set concept | 22–23 scenes, 12–13 stills | *Break Stuff* (Limp Bizkit), *Ironic* (Alanis Morissette) |
| Bigger gag playground | 31 scenes, 27 stills | *Brooklyn Zoo* (Ol' Dirty Bastard) |
| Full ensemble showcase | 36 scenes, 48 stills | *Frogue* (Madonna – *Vogue*) |
| Full dubbed narrative / episode | Pre-mixed dialogue + music + SFX master, full cast & locations | *Return of Legends* |

The same three components apply at every level — only the number of stills and how much planning you put into each one changes.
