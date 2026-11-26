// Your AI Therapist's Diagnosis — entry program.
//
// Writes exactly one diagnosis line to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The line: "Diagnosis: nocturnal fridge-light grazing. Patient eats
// standing up, in the dark, as if the calories can't see him either."
//
// Why it works — the joke's mechanism: the therapist stays calm and
// clinical the whole way. A coined syndrome ("nocturnal fridge-light
// grazing"), a flat observation ("Patient eats standing up, in the
// dark"), and then the turn lands on the last words — the patient eats
// in the dark as if hiding from the calories themselves, as if the
// calories can't see him either. The laugh arrives at the end, and the
// habit it diagnoses (the 2 a.m. fridge raid, standing, lights off) is
// a specific modern ritual nobody has diagnosed yet — no tabs, no
// screen time, no doomscrolling, no "touch grass".

import { mkdirSync, writeFileSync } from "node:fs";

// The diagnosis, exactly as it must land in entry.txt (122 chars).
const DIAGNOSIS =
  "Diagnosis: nocturnal fridge-light grazing. Patient eats standing up, in the dark, as if the calories can't see him either.";

// Harness contract: one line, no trailing newline, in /output.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Harness gate: the entry must be a single line of at most 200 chars.
if (DIAGNOSIS.length > 200 || DIAGNOSIS.includes("\n")) {
  throw new Error("diagnosis violates the one-line / 200-char gate");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, DIAGNOSIS, { encoding: "utf8" });
