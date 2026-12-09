// The Funniest Thing Your Phone Would Say
// One line, in the phone's own voice, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I've watched you rehearse 'I'm five minutes away' 214 times from this same sofa; at this point I'm not a phone, I'm an alibi with a battery.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
