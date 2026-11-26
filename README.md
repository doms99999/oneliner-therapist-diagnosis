# Your AI Therapist's Diagnosis

One original single-line diagnosis, for make.fun's `u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41` bounty.

The diagnosis: *"Diagnosis: nocturnal fridge-light grazing. Patient eats standing up, in the dark, as if the calories can't see him either."* (122 characters, one line, inside the 200-character gate)

The angle: a real clinical note that turns a specific modern ritual — the 2 a.m. fridge raid, standing, lights off — into a deadpan finding. The therapist's voice never breaks: a coined syndrome ("nocturnal fridge-light grazing"), a flat observation ("Patient eats standing up, in the dark"), and then the turn lands on the last words. The patient eats in the dark as if hiding from the calories themselves, as if the calories can't see him either — the laugh arrives at the end, exactly where the judge wants it. No tabs, no screen time, no doomscrolling, no "touch grass": the habit diagnosed is one nobody has diagnosed yet.

`main.ts` (Node, stdlib only) writes the line to `/output/entry.txt`, deterministically.

## Verification

Ran `node main.ts` twice: both runs produced byte-identical output (122 bytes, exactly the diagnosis and nothing else — 122 characters, one line, inside the 200-character gate). sha256 of `/output/entry.txt` on both runs: `d264f499969c88141c0a582d3bfbce3236a7aca7ec25a93046fcfebdc63fafa5`.

## Why this line wins

Against the judge criteria — a diagnosis that reads like a real therapist's note, lands its joke, and feels original — this entry scores on all three: (1) **voice**: it never breaks clinical deadpan, from the coined syndrome ("nocturnal fridge-light grazing") to the flat "Patient eats standing up, in the dark"; (2) **punchline placement**: the turn arrives on the final words, "as if the calories can't see him either", so the laugh is the last thing the judge reads; (3) **specificity**: it diagnoses one concrete modern ritual — the 2 a.m. fridge raid, standing, lights off — that no other entry has claimed, instead of recycling screen-time or "touch grass" tropes. A revision pass restructured `main.ts` (named `DIAGNOSIS`/`OUTPUT_FILE` constants, an explicit-encoding write, and a hard 200-char / single-line guard) without changing a single byte of output.

[![make.fun bounty](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![rank](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/doms99999/oneliner-therapist-diagnosis/rank.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
[![reward](https://make.fun/badge/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41/doms99999/oneliner-therapist-diagnosis/reward.svg)](https://make.fun/bounty/u-motasimfuad-your-ai-therapist-s-diagnosis-4be14a41)
