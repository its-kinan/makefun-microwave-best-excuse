import * as fs from "node:fs";

// The Microwave's Best Excuse — the microwave's own excuse for cold soup:
// three beats of evidence (cold soup, warm plate, three minutes spinning),
// then the kicker reverses who did the work: the beep is the only one of
// us still employed. Revised: "vanished mid-shift" replaces "did a
// disappearing act" — shorter, more specific, same kicker. One sentence,
// appliance voice, no pun, no cliché, no explanation. Deterministic: one
// fixed line, no network, no clock, no randomness.
const ENTRY =
  "Cold soup, warm plate, three minutes of spinning: I did my part, the magnetron vanished mid-shift, and the beep is the only one of us still employed.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
