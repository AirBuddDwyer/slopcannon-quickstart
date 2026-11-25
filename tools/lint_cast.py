#!/usr/bin/env python3
"""Cast-leak check for a SlopCannon plan.json, run before quoting or firing anything.

A named character mentioned in a scene that does not cast them makes the model invent a knockoff (Teen Spirit S7, S17,
S21, S30, S34; Roger S03). Checks every scene:
  1. ERROR: a cast token (DALE_GROHL) or its plain name (Dale) appears in the beat but is not in that scene's cast.
  2. ERROR: no "CAST LIMIT:" line naming exactly the cartoon/named characters allowed in the scene.
  3. WARN: the creative bible (--bible FILE or string) names characters; keep the bible to look/setting/rules only.
Usage: lint_cast.py plan.json [--bible FILE_OR_TEXT] [--alias TOKEN=Name,Name ...]
Exit 1 on any ERROR.
"""
import argparse, json, os, re, sys

ap = argparse.ArgumentParser()
ap.add_argument("plan")
ap.add_argument("--bible", default="")
ap.add_argument("--alias", nargs="*", default=[], help="extra plain names, e.g. HANK_COBAIN=Hank,Kurt")
a = ap.parse_args()
scenes = json.load(open(a.plan))["scenes"]
is_char = lambda t: not t.startswith(("LOC_", "PROP_"))
tokens = sorted({c for s in scenes for c in s["cast"] if is_char(c)})
names = {t: {t.split("_")[0].capitalize()} for t in tokens}          # DALE_GROHL -> Dale
for al in a.alias:
    t, ns = al.split("=", 1)
    names.setdefault(t, set()).update(n.strip() for n in ns.split(","))
# a plain name shared by two tokens (e.g. two Hanks) can't be checked by plain name
shared = {n for t in names for n in names[t] if sum(n in v for v in names.values()) > 1}

errors = warns = 0
for i, s in enumerate(scenes, 1):
    cast = {c for c in s["cast"] if is_char(c)}
    beat = s["beat"]
    for t in tokens:
        if t in cast:
            continue
        hits = [t] if re.search(rf"\b{re.escape(t)}\b", beat) else []
        hits += [n for n in names[t] - shared if re.search(rf"\b{re.escape(n)}\b", beat)]
        if hits:
            errors += 1
            print(f"ERROR scene {i}: mentions uncast {t} ({', '.join(hits)})")
    m = re.search(r"CAST LIMIT:([^.]*)", beat)
    if not m:
        errors += 1
        print(f"ERROR scene {i}: no 'CAST LIMIT:' line (cast: {', '.join(sorted(cast)) or 'none'})")
    else:
        missing = [c for c in cast if c not in m.group(1)]
        if missing:
            errors += 1
            print(f"ERROR scene {i}: CAST LIMIT line leaves out cast member(s) {', '.join(missing)}")

bible = open(a.bible).read() if a.bible and os.path.exists(a.bible) else a.bible
for t in tokens:
    hits = [t] if t in bible else []
    hits += [n for n in names[t] - shared if re.search(rf"\b{re.escape(n)}\b", bible)]
    if hits:
        warns += 1
        print(f"WARN bible names {t} ({', '.join(hits)}): it is sent with every scene, so uncast scenes may draw a knockoff")

print(f"{len(scenes)} scenes, {errors} errors, {warns} warnings")
sys.exit(1 if errors else 0)
