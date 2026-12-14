// One line about daily life with an AI assistant.
// Mom has decided the voice assistant is a person — polite to her
// face, careful behind her back, because the lady hears everything
// and knows exactly which house we sleep in.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mom says 'thank you, dear' to my voice assistant, then whispers, " +
  "'Be nice to her — she knows where we live.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
