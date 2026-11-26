// Your AI Therapist's Diagnosis — entry program.
//
// Writes exactly one diagnosis line to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The line: "Diagnosis: nocturnal fridge-light grazing. Patient eats
// standing up, in the dark, as if the calories can't see him either."
// The therapist stays calm and clinical the whole way: a coined syndrome
// ("nocturnal fridge-light grazing"), a flat observation ("Patient eats
// standing up, in the dark"), and then the turn lands on the last words —
// the patient eats in the dark as if hiding from the calories themselves,
// as if the calories can't see him either. The laugh arrives at the end,
// and the habit it diagnoses (the 2 a.m. fridge raid, standing, lights
// off) is a specific modern ritual nobody has diagnosed yet — no tabs,
// no screen time, no doomscrolling, no "touch grass".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Diagnosis: nocturnal fridge-light grazing. Patient eats standing up, in the dark, as if the calories can't see him either.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
