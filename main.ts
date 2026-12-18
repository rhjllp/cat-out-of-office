// Cat's Out-of-Office — make.fun entry.
// The auto-reply a cat sets while its human is on vacation: authority
// assumed, your email demoted to a desk object, urgency redirected to a
// closed door. One line, inside the 200-character gate.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const lines = [
  "Out of office: my human is on vacation, so I am in charge.",
  "Your email has been knocked off the desk.",
  "Urgent matters may be meowed at the closed door until further notice. — Management",
];
const entry = lines.join(" ");

// Gate: UTF-8 text of 1 to 200 characters.
if (entry.length < 1 || entry.length > 200) {
  throw new Error("Entry must be within 1-200 chars, got " + entry.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) throw new Error("Verification failed: /output/entry.txt mismatch.");
console.log("OK: entry written (" + entry.length + " chars).");
