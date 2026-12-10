# SlopCannon playbook

How-to, recipes, pitch advice, free fixes and the pre-quote checklist. The short list of hard rules is `never-again.md`: read that one before every video.

Read sections 1-2 before pitching and section 3 before writing scenes; walk the checklist (section 7) before every quote
and again before firing. A new hard lesson goes into `never-again.md` as one line; put the how-to here only if it needs one.

**[lint]** and **[board]** mark checks the original author's tooling automates; here, check them by hand
(`tools/lint_cast.py` covers cast leaks).

Companion: `cinematography-brief.md` (camera, acting, crowds).

## 1. The 10 slop commandments (the director's idea checklist; check every pitch)
1. Use the agent (the SlopCannon producer workflow), don't work around it.
2. Use banger songs: good even without the voice swap.
3. No cursed AI covers: the RVC vocal must actually sound good.
4. Unmistakably that character, from voice + visuals alone.
5. The singing character actually appears in the video.
6. Stick to one idea; don't stretch a concept thin.
7. Don't get high on your own supply: get more credits rather than stalling.
8. (Retired 2026-09-26: remaking already-great videos is the point now.)
9. Respect character ownership: flag each new unlicensed character. For studio characters the director usually says parody is
   fine; flag it anyway.
10. Keep it non-explicit. Provider moderation applies to the output whatever refs are used.

## 2. Pitch: should we make this? (the director's tier list, 2026-11-01)
1. **Remake a famous video.** Every S-tier video recreates a music video the viewer already knows (Juicy, Tonight Tonight,
   Black Hole Sun, Gimme Some More, Barbie Girl, My Own Prison). Original concepts land in D [Hacker, One].
2. **Get it in 3 seconds.** A stranger must get the joke at once. In-joke concepts stay small: SpongeBob videos drew 3-4K
   while same-week Hank videos drew 16-57K, though SpongeBob song posts did as well as Hank's; AI SpongeBob is also a
   crowded genre [Hotline Bling, Relax, Not Like Us].
3. **Make it because the director wants it.** Commissions and "why did you make this?" picks end up in C [Tip Toe Wing, Wake Me Up].
   Exception he stated: if the target viewer is one person (Asmongold seeing Ænema), niche warnings don't apply.
4. **Mind the niche tax: song, band, parody character AND cast.** Niche songs top out near 5K views whatever the spend
   [November Rain 4,308 cr, Pyramids 4,854 cr, Dead Man's Party ~3,000 cr]. "Who are these people?" costs reach too
   [Opposites Attract, One Night in Bangkok]. A 4,000+ cr plan needs a mainstream song AND a recognizable cast.
5. **The song is finished first.** Never start a video on a song the director hasn't called finished.
6. **Pick what SlopCannon can do.** It does these badly: exact choreography, tunnels, body parts detaching, long story
   continuity, a real space at the right scale. If the joke rests on one, test that beat first or change the concept
   [Tunak Tunak Tun, Not Like Us crip walk, Barbie Girl arm pop, Blinding Lights tunnel].
7. **Check content limits at the pitch.** Provider moderation, and things Claude won't do (a child character in a sexualized
   role: Connie took Nicki's part in her normal clothes [Bedrock]). Hailuo refuses Xi Jinping's face, and likely other
   Chinese leaders; Codex refuses Pooh-in-a-suit [Huang Doggy Dogg]. If the joke only works in the refused version, say so now.
8. Build the twist on the character's signature trait (Hank dies using charcoal) [Dead Man's Party].
9. Never propose cutting the song down once the director said full length [Dead Man's Party, Lateralus].

## 3. Plan: writing the scenes

### From the brief
- Watch the original video before planning. Shot-for-shot remakes copy its cuts, locations and pacing.
- **Account for every shot of the brief.** Before the storyboard goes to the director, show a table: each brief shot -> the scene
  that carries it, or "cut: why". A character losing half their shots is a question for the director, not a merge [Ænema: Thrall
  went from five shots to two and nobody said so].
- A request ("show the Polaroid") = match where it happens in the original, at the strength the director said. Never turn it into
  an every-occurrence rule [Hey Ya].
- Write the story beat order explicitly, and say whether the original's flashback structure is kept [Juicy: rich before arrested].
- Cap scenes per location in the treatment ("2-3 at the boat") [Juicy: 8 boat scenes in a row]. Warn the director before firing if
  ~10% or more of the scenes will look alike [board] [lint].
- **Lead on camera 40-50% of the runtime, not more.** Split long singing windows with no-face story cutaways; lip-sync only
  matters while the face is on screen [Ænema: 60% cast, watched like 80%].
- Silent beats (stares, narrator over a still, cards) can be free local stills with a push or zoom: 8 of 24 scenes cut an
  episode from ~1,650 to ~1,040 cr [Propane Ball Z].
- Every scene 5-15 s, local cards included (the validator checks all of them); fold short cards into a neighbour [lint] [board].
  Beats cap at 2,800 characters: trim location and camera words, never wardrobe or face locks [lint] [Loyal YYH, Slop Cannon ad].

### Original plots and dialogue (Save the Cat)
- **Use Blake Snyder's Save the Cat methodology** whenever you invent the plot or write dialogue (episodes, shorts, skits, narrative music videos). Shot-for-shot music video remakes still lead with the original's beat map (Thong Song lesson) and use Save the Cat for any original framing or B story.
- **Logline + Genre + Save the Cat moment first:** nail the one-sentence logline (irony, mental picture, cast/budget fit, title), pick 1 of the 10 genres (Fool Triumphant, Buddy Love, Monster in the House, Golden Fleece, Out of the Bottle, Dude with a Problem, Rites of Passage, Whydunit, Institutionalized, Superhero), and give the lead an early Save the Cat beat that makes the viewer root for them.
- **Map the 15-beat sheet scaled to runtime %** before writing prompts: Opening Image (0–1%) → Theme Stated (~5%) → Set-Up (1–10%) → Catalyst (~10%) → Debate (10–20%) → Break into Two (~20%) → B Story (~22%) → Fun and Games (20–50%, Promise of the Premise) → Midpoint (~50%, false victory/defeat + stakes rise) → Bad Guys Close In (50–75%) → All Is Lost (~75%, opposite of Midpoint + whiff of death) → Dark Night of the Soul (75–80%) → Break into Three (~80%, A+B collide) → Finale (80–99%) → Final Image (99–100%, mirrors Opening Image). Under 2 min: compress to the 7 core beats.
- **Scene & dialogue craft:** every scene needs an emotional polarity turn (`+ → -` or `- → +`) and clear conflict; bury exposition inside visual action (**Pope in the Pool**); keep to one impossible premise (**Double Mumbo Jumbo**); make every character's voice distinct (**Bad Dialogue Test**); keep lines short enough for clean 5–15 s lip-sync windows.

### Space and locations
- **A wrong space ruins the ENTIRE video** [Moonlight, Smells Like Teen Spirit: both F tier]. Spell out size, crowding and
  distances in every scene of a key location; check scale in the test scene.
- No vague distance words ("distant", "silhouettes", "separated by darkness"). Give concrete proximity: "same room, 20 feet
  away". Emotional distance = turned away, not far away [lint] [Moonlight: Bobby a mile away].
- "Gym" renders arena-sized and empty. Always "small, cramped high-school gym, low ceiling, packed shoulder to shoulder,
  no empty floor" [Teen Spirit].
- No tunnels [lint] [Blinding Lights]. Body parts detaching won't render [Barbie Girl].
- The plate must show everything the scene names (a door that "stays shut" must be in the plate) [Huang Doggy Dogg].
- Location plates are people-free; a ref that shows a pose or a crowd gets copied into every scene it's attached to [Relax].

### Cast
- **No cast leaks.** Never name or describe a character outside the scenes they're cast in, not even in the bible. Every
  scene gets "CAST LIMIT: the only cartoon characters in this scene are X, Y; no lookalikes; everyone else is a photoreal ..."
  [lint] [Opposites Attract, Teen Spirit].
- **Explicit orientation & motion vectors (official `SKILL.md`):** give every named subject in every shot its facing and travel
  direction in parentheses right after its name (`LEAD (profile, facing frame-left; walks right to left, easy pace)`). Use
  `"backward-tracking camera"` when characters walk toward a frontal lens, and `"seen from behind, backs to camera"` when tracking
  behind them. For non-human/mascot characters, keep the camera in front and describe the body positively (never `"no tail"`).
- **Explicit `cast[].kind`:** every quote's `cast[]` entry must declare `character`, `product`, or `location` (missing `kind`
  now returns `409 PRE_RENDER_QUESTION`).
- Named refs bleed onto unnamed body parts (unnamed shoes took a cast member's boots; one character caught another's ear).
  Say what the object is and what it is NOT [Return of Legends].
- **Multi-person rooms need a BLOCKING MAP** written into every scene, or people swap places between cuts [Trapped Ch.3].
- **Anatomy and identity locks:** any one-arm-up pose names where both hands are (phantom third hand) [Strickland]; crowds
  and transformations get "exactly two arms" and "each character appears EXACTLY ONCE" [Dead Man's Party].
- Toon + photoreal mixes follow Roger Rabbit rules: toons flat and on-model, real stays real, real shadows and contact
  [Tip Toe Wing]. Unify mixed-source toon refs to one style first [Dragula].
- Crowds: mix named characters with generated extras [Ridin Spinners]. Big daytime walls of women come out samey: use named
  small groups (G1-G4) or neon/night crowds [Thong Song].
- Transformations: ONE locked-off shot, one-step change (a puff of smoke, then the creature in the same spot), the finished
  creature as a cast ref, "the room never changes". If stages are needed, every stage ref on the SAME base: same spot,
  framing, camera, room [Huang Doggy Dogg: staged refs made him teleport].
- Check who takes a hit against the video's own logic. A slap is written as the slapper's action in her shot ("winding up
  to slap HIM; nothing touches her"), then a HARD CUT to his face; a whip pan next to it renders as her being hit [Loyal YYH S28].
- One actor in two roles: a full-body ref per role sharing one face ref (deduped so the face ref is only attached once),
  separate speaker IDs, and "two separate people with the same face, never swap clothes" whenever both are in a scene [Steal My Sunshine].
- Troupes and big bands: one fixed group ref (`TROUPE_X`) on the stage plate instead of letting SlopCannon invent extras
  [Benny Lava, Frogue, Addicted To Slop].
- Rough action with no contact: "play AT them like a threat ... nobody is hit or touched"; guns: "muzzle pointing straight up,
  never at anyone" [Breaking The Law, Hey Man Nice Shot]. Exaggerated proportions hold with a multi-angle turnaround ref [Come to Life].

### References
- Every concept still, every recurring prop and every set is attached to its scenes; print the per-scene ref
  table before the first quote. Text-only locations come out generic [Blinding Lights: ~5 rerolls].
- **Faces (anti-drift workflow):**
  - **Ref generation:** put the real source photo FIRST (`--image` #1) and prompt `"keep exact real face, do NOT beautify"` so image-gen doesn't smooth distinctive features into a generic actor [Christmas]. When generating the tight `*_FACE` close-up ref, pass **both** the generated full-body ref (for matching collar/hat/light) and the original real photo (to prevent generation-of-a-generation facial drift).
  - **Eyes & angles:** if eyes show (glasses or mask come off), attach a ref showing the real eyes [Family Tradition]. For any real person or obscured-eye character, attach a dedicated hi-res face close-up ref (`X_FACE`) beside the full-body ref (`X`) in every scene [Slop Cannon ad, It Wasn't Me: no drift in 21 scenes]. Real people who drift across angles benefit from 2–3 face refs (front, 3/4, profile) [Ænema].
  - **Scene binding syntax:** explicitly bind the two refs as ONE person in every scene prompt:
    `CAST LIMIT: the only named characters in this scene are X (+X_FACE, the same person's face); no lookalikes; everyone else is a photoreal ...`
    followed by `X = the X and X_FACE refs: <concise invariant features>; FACE LOCK: same face and outfit in every shot.`
    On solo push-ins or tight close-ups, also write `"exactly ONE <name>, nobody else"` so the face ref never spawns a background duplicate [Trapped Ch.12, Truth Between Us], and keep drift-prone faces in MCU/CU for singing lines [Breaking The Law].
- **Black voids & grey-studio dissolves:** every scene with a character has a location ref attached [lint], every tight
  close-up has a BACKGROUND LOCK naming the plate, and no ref sits on a grey/white/black studio backdrop (make refs on the
  location they are mostly seen in; a white-void shot gets a white cyclorama ref and "stays inside the location"). A tight cutout can
  still beat the lock, so check close-ups and the END of every take on the review sheet [Black Hole Sun, Gimme Some More, Pyramids, Loyal YYH,
  Return of Legends S10, Ænema S05/S07/S41, SexyBack].
- A reference beats the prompt for wardrobe. An outfit change needs a second ref per look, attached only to its scenes
  [Trapped Ch.1].
- A cutout prop ref is used as that literal object. Describe screen graphics; don't attach a prop for them [Loyal YYH S09].
- A changed gag image = generate a new ref with the change; the prompt won't edit it [Hypnotize].
- Stylised worlds: anchor every new ref on 1 fps frames of the original or on one approved style image; food and products on
  a real product photo [Take On Me, Chinese Peptides].
- Empty plates and alternate looks are edits of an approved ref (remove the character; "keep the exact same scene" for a VHS
  look) [I'm Blue, Hey Man Nice Shot]. Signs baked into a plate survive generation [Breaking The Law].
- Hard stunts get their own mid-air ref (`PROP_` token) [Never Gonna Give You Up]; band gags an instrument-locked group ref
  [Chinese Peptides].
- Generated title cards can add a stray character on their own: every card prompt says "NO characters, NO people", and
  every card gets looked at [Propane Ball Z].

### Vocals and lip-sync
- Generate from a LEAD-ONLY mix and time the tags against the lead stem; assemble with the best-sounding render, checked by
  cross-correlation before the swap [Pyramids: 26/64 tags off; Baker Street: 88 ms].
- Mouths closed until the first lyric; take the first-lyric time from timing data, never memory [Moonlight].
- **The mouth follows the audio, not the script.** Any character in frame mouths whatever voice plays. So:
  - the singer is on screen for every lyric; others appear only in the gaps or as tiny figures [board] [It Wasn't Me S20];
  - no second character gets timed ad-lib tags inside someone else's verse; give them a closed-mouth action [Hypnotize];
  - non-singers may smile or gasp, never mouth words; every generated scene carries an explicit closed-mouth sentence
    (the validator requires it) [lint] [Propane Ball Z];
  - intercut or split-screen scenes get a SCREEN ORDER with exact second ranges, cuts in the gaps BEFORE each speaker
    [It Wasn't Me S01, 82 cr; Do Not Come];
  - a one-voice narrator gets pulled into shots where his voice plays; same fix [Trapped Ch.1 S19];
  - speaking scenes get a CUT RULE: models cut 0.5-1 s early and the next speaker mouths the end of the line [Return of Legends S23].
- **Stand-in words in `<d>` tags** (the tag only steers the mouth; the audio is untouched): drug words and "kill" get
  rejected, "fuck"/"dick" did not. Never write "toddler" for size; say "miniature" [Loyal YYH, Return of Legends, Closer].
- Lighting words on a character scene become glitches ("pulse in the light" made skin flicker). Ask for "steady even
  lighting" and put pulses in the sound [Propane Ball Z, 49 cr].
- Plan duration comes from the server's slicing, not the local file [Pyramids].

### Dance and motion (top priority)
- Dance moves must match the original, however cheap the video. Generic prose = generic arms-up dancing [Tunak Tunak Tun].
  What works: (1) name the signature move once with one exact mechanical definition, repeated in every scene that uses it;
  (2) a pose ref of the character frozen in it, attached as a prop; (3) exact local timestamps on the lyric; (4) explicit
  directions ("AT the camera, never up") [Loyal YYH S10: 4 of 5 moves in unison first take; It Wasn't Me denial move].
- Pose-track the original first if you can (read the key poses off the original video) before paying
  [Hotline Bling, Not Like Us]. Name finger shapes when hands matter.
- A held pose is not a move: write motion as continuous and big, or dancers freeze in the ref's shape [Loyal YYH S02].
  "Moving like a living doll" makes it stiff [Barbie Girl]. Traveling moves need a direction [Not Like Us].
- Spins render too slow: ask for "fast, smooth continuous rotation, one full turn every ~2 s" [Closer].
- Required motion gags (spinning rims, frantic moon-men) go in every relevant scene AND get checked on every take
  [Ridin Spinners, Tonight Tonight].

### Crowds, background and bands
- Nobody in frame stands idle while someone sings. List the scenes missing actions and decide them with the director [Hacker].
  Crowds react individually, never blank, never in unison [Tonight Tonight, Creed One]. "Standing in a row" = write named
  per-character moves instead [Barbie Girl].
- Bands: decide who plays what before refs; each member's ref shows his instrument (e.g. Dale guitar, Boomhauer bass,
  Bill drums). The whole band is on stage whenever the stage is shown, nothing sits unplayed, each instrument spelled out in
  every scene, nobody swaps; lock gear with a gear-sheet ref [Hey Ya, Creed One].

## 4. Fire: spending
- Never spend without the director's OK for that exact amount or a cap that covers it. A general "go" is not a spend OK.
- **Storyboard first:** the director sees and signs off the storyboard before anything fires (2026-11-09).
- Test one scene first and review it before the batch, even if the director said "fire everything": a prompt-pattern bug repeats
  in every scene [Hypnotize]. The test scene is the riskiest beat [Thong Song]. Long videos: two or three tests, one per
  kind of risk (a real face, a location's scale, a crowd).
- No short "probe" clips when generations bill a fixed floor.
- Submit one scene at a time, log every raw response, never auto-requote on an error-text match [Cry Me a River]. A full
  queue returns `generation_admission_unconfirmed`: replay the same body with the same idempotency key (one charge)
  [Pyramids, It Wasn't Me]. A 409'd attempt burns its key: use a new attempt key only after checking nothing was charged.
- A provider failure is refunded: retry once unchanged, then soften the wording.
- **Many `provider_rejected_input` in a row may be the platform, not the prompt.** Run ONE scene whose refs are only JPG
  plates as a control; if it passes while every cutout scene fails, ask the team [Ænema: 11 rejections, a ref-processing bug].

## 5. Review and free fixes (try these before a reroll)
| Flaw | Free fix |
|---|---|
| Black or green void behind a character | Chromakey the void over the plate for the exact frame window, eroded mask [Loyal YYH, Return of Legends] |
| Wrong mouth for a short stretch | That take's own closed-mouth frames, reversed or boomeranged [Do Not Come, Return of Legends] |
| Wrong person on screen during a line | Splice the right character from another take [Trapped Ch.1]; or cover with a local montage or card [It Wasn't Me S20] |
| Shot only too slow | Speed up 1.25x + `minterpolate` (the director couldn't tell) [Closer S09] |
| Clip audio jumps inside its range (blocks all assembly) | Find it with windowed cross-correlation; don't propose a paid reroll to unblock a download [Wake Me Up, Black Hole Sun] |
| Mouth opens early | Slide the take later with two assembly inserts; cover the gap with a neighbouring cutaway [Hey Man Nice Shot] |
| Stray frames at a take's start | Run the previous take a few frames longer and start this one after them [Break Stuff, Take On Me] |
| Black strip down one side | Crop to 16:9 and scale back up [Space Jam] |
| Duplicate character in the background | Local image-edit clean plate of that region only, feathered and tracked by phase correlation [Truth Between Us, Come to Life] |
| Take talks slower than the line | Measure onset and span, retime with `setpts` [Herzogesagt] |
| Take runs the wrong way (dry to rain) | Play it reversed [In the End] |
| Something moves that shouldn't (stuck car) | Cut there and cover with the start of a later shot [Christmas] |
| Screen or jumbotron content | Chroma-green screen in the plate, key the shot in locally [Break Stuff] |
- Tracking overlays follow the subject and end ~0.2 s before the cut [It Wasn't Me: fixed CCTV box drifted].

## 6. Finish and deliver
- Local assembly: encode each piece alone, then join. NEVER one giant ffmpeg filter graph [Black Hole Sun: OOM].
  Cut breaks at the audio master's exact frame, not at scene boundaries [Propane Ball Z v1 drifted 1.5 s].
- Server assembly (free) must cover the whole song (`CUT_SONG_LENGTH_MISMATCH`): under a local end-card section put a
  filler clip and cover it locally afterwards. It only accepts takes owned by the same project; re-upload another
  project's take as `generated_take` [It Wasn't Me, Not Like Us].
- On-screen text, slides and cards are made locally (full-frame cuts or corner pins), never generated [It Wasn't Me, Ænema].
- Grain: `noise=allf=t` makes the file explode (1.08 GB for 2 min); use `-tune grain -crf 24 -maxrate 14M` or static grain
  [Slop Cannon ad].
- Your own finished commercials make good episode breaks: keep them whole, one eye-catch card in and out [Propane Ball Z].
- Contest entries only: no end cards, no text or
  compositing in post, fix by prompt and reroll [Sloptoberfest 2026, over since 2026-11-01].

## 7. Checklist: before every quote, and again before firing
0. Pitch passes section 2; the song is signed off as finished.
1. Storyboard signed off by the director; brief-coverage table shown; lead on camera 40-50%. (For original stories/shorts, Save the Cat beats and polarity turns mapped.)
2. Test scene(s) = riskiest beats, reviewed before the batch (including `slopcannon_check_take` with `shot` plus manual inspection); key locations' scale checked in the test.
3. `tools/lint_cast.py` PASS and the hand checks below, run again after ANY plan edit: cast leaks, CAST LIMIT, `cast[].kind` set (`character`/`product`/`location`), orientation/motion vectors on every subject, scene lengths (5–15 s, local scenes included), beat length, refs present and sized (<= 768 KiB), location on every
   character scene, vague distance words, the 10% location note.
4. Ref table: every concept still, prop and set attached; no studio backdrops; plates people-free and showing what the
   scene names; BACKGROUND LOCK on every close-up.
5. Faces: real-eye ref where eyes show; hi-res face close-up ref paired with full-body ref (real photo first + `"do NOT beautify"`, close-up anchored to both full-body ref and real photo); `X (+X_FACE, the same person's face)` in `CAST LIMIT` + `FACE LOCK` in every scene; `"exactly ONE <name>"` on solo close-ups; 2-3 face refs for a real person.
6. Space: sizes and distances written; gyms "small, packed"; no tunnels; anatomy and identity locks; BLOCKING MAP in
   multi-person rooms.
7. Lip-sync: lead-only generation mix; mouths closed before the first lyric; singer on screen for every lyric; SCREEN
   ORDER on intercut scenes; CUT RULE on speaking scenes; no ad-lib tags for a second character; stand-in words in `<d>`.
8. Steady lighting on character scenes; no "toddler".
9. Signature moves named + defined + pose-ref'd + timed; motion gags in every relevant scene.
10. Every non-singer has an action; crowds individual; band roster fixed and spelled out.
11. Contest video? No post edits planned.
