---
name: codex-image-gen
description: Generate images locally through the installed Codex CLI (no API key) with the tools/gpt-image-2 wrapper. Use when a SlopCannon video needs reference images (characters, damage or costume states, location plates, props) or any other still, title card or insert.
---

# Codex image generation (reference images for SlopCannon)

SlopCannon keeps a character or a place consistent only when a scene has a **reference image** attached. This skill makes
those images for free on the user's own Codex (ChatGPT) plan with `tools/gpt-image-2`, a small wrapper that hands the prompt
to `codex exec` and its built-in image tool. It does not touch SlopCannon credits.

## Needs

- The Codex CLI installed and logged in (`codex --version`, then `codex login`), on a paid ChatGPT plan.
- A bash shell: macOS, Linux, or WSL / Git Bash on Windows.
- If Codex is not available, use any image tool the user has; the method below still applies.

## Usage

```bash
tools/gpt-image-2 --prompt "PROMPT_HERE" --output projects/<name>/refs/hero.png
# with one or more reference images (a photo, a cartoon model sheet, an earlier image):
tools/gpt-image-2 --prompt "..." --output projects/<name>/refs/hero_night.png --image projects/<name>/refs/hero.png
```

- Prints the saved path on success; Codex's own log goes to stderr.
- Never overwrites: pick a new name (`hero v2.png`). Old versions stay for comparison.
- Exits non-zero if Codex finishes without producing the file. Say so; do not pretend it worked.
- **One image per call, one call at a time.** Put a batch in one script that runs the calls in order.
- Each image uses the user's Codex plan quota. When Codex answers "You've hit your usage limit", stop and tell the user
  the reset time it printed; do not loop on it.
- A file name with brackets (`Hero_(1).png`) can fail silently as `--image`: copy it to a plain name first.
- **Look at every image (Read the PNG) before calling it good**, and tell the user plainly which ones work and which don't.

## What a video needs

Decide the list at planning time, show the user the images, and only then write scenes.

| Kind | How many | Notes |
| --- | --- | --- |
| Character | one per character, plus one per **state** | A state is anything that must stay different for several scenes: a costume change, an injury, damage, wet, older. Text alone does not hold a state; a ref does. |
| Face close-up | one per recurring character (especially real people or when eyes show) | Tight head-and-shoulders portrait with covered collar/shoulders (avoid bare-shoulder crops that trigger moderation). Attach it together with the full-body ref in every scene. |
| Location plate | one per location | Empty: no characters, no people. Say "background plate". |
| Prop | only the ones the story turns on | Name the token `PROP_...`. |

SlopCannon takes at most **9 references per scene** (characters + faces + props + location) and each file must be at most
**786,432 bytes**: convert the PNGs to JPEG before upload (`ffmpeg -i ref.png -q:v 3 ref.jpg`).

## How to prompt

- **16:9 always**, and say the medium first: "Photorealistic 35mm film still, 16:9, ..." or "Clean 2D animated-film look, 16:9, ...".
- End with "no text overlays, no watermark, no captions, no brand logos".
- **Character & face backgrounds:** generate character and face refs **on the main location plate** they are mostly seen in (`--image loc_main.png` + `"NO grey studio backdrop"`). Plain grey/white/black studio backdrops can outvote the location plate and cause black voids or mid-take grey-studio dissolves — especially with 2+ characters. Never put a character on an unrelated outdoor background (e.g. snowy trees) if they have indoor close-ups, because that background bleeds into tight shots.
- **Stop beauty bias on real faces:** pass the real source photo as **Reference #1** (`--image "$REAL_SRC"`) and write `"keep exact real face, do NOT beautify; instantly recognisable as the same person"`. When generating the tight `*_FACE` close-up ref, pass **both** the generated full-body ref (to match collar, hat, and lighting) **and** the original real photo (so the face stays anchored to the real source instead of drifting over a generation-of-a-generation chain).
- Whole figure visible, mouth closed, eyes clearly visible (if glasses/mask ever come off, make a real-eye ref), covered collar/shoulders on close-ups, neutral pose. For a band member, the instrument is in the ref.
- **States are edits of the approved master**, not new images: pass the master as `--image` and write "Keep this exact
  character ... change only these things: ...". This is what keeps the face and outfit the same from state to state.
- **Location plates:** describe the place, the light source and the time of day; add "no people, no characters, empty".
  To empty a location that already has a character in it, pass that image and ask for "the same location with the
  character removed".
- **A set that must match** (same film look, same world): pass one approved image as a second `--image` and say "use the
  colour and light of the second reference image".
- **If a prompt is refused or the file is not created**, split it. Make the plain subject first, then add the difficult
  part as an edit of that image with an approved example as the second reference. Rewording once is fine; hammering the
  same prompt is not.
- **Real people:** a likeness of a real person is the user's decision and their rights statement to make, never yours.
  Ask before making one, and never upload one to SlopCannon without the user's explicit yes.

## A batch script

```bash
#!/bin/bash
cd projects/<name>/refs
ST="Photorealistic 35mm film still, 16:9, film grain, no text overlays, no watermark, no captions, no brand logos."
g(){ out=$1; shift; [ -e "$out" ] && { echo "skip $out"; return; }
  echo "=== $out"; log=$(../../../tools/gpt-image-2 "$@" --output "$out" 2>&1); echo "$log" | tail -1
  [ -e "$out" ] || { echo "FAILED $out"; echo "$log" | grep -qi "usage limit" && { echo "CODEX LIMIT - stopping"; exit 3; }; }; }
g loc_street.png    --prompt "$ST Background plate, COMPLETELY EMPTY, no people, no characters: ..."
g hero_full.png     --image ../source/hero_real.jpg --image loc_street.png --prompt "$ST Full-body character portrait of the EXACT person from the first reference image (keep exact real face, do NOT beautify) dressed in ..., standing on the street from the second reference image, mouth closed, exactly two arms, NO grey studio backdrop."
g hero_face.png     --image hero_full.png --image ../source/hero_real.jpg --prompt "$ST Tight head-and-shoulders close-up portrait of the EXACT same person from the first two reference images (keep exact real face, do NOT beautify; matching collar/outfit and lighting from the first reference), eyes clear, mouth closed, NO grey studio backdrop."
g hero_injured.png  --image hero_full.png --image ../source/hero_real.jpg --prompt "$ST Keep this exact character and real face (do NOT beautify). Change only these things: ..."
echo "REFS DONE"
```

Run it in the background, wait for `REFS DONE`, then look at every image. Do not start a second copy while it runs.
