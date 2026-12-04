const fs = require('node:fs');
const path = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const outputPath = path.join(outputDir, 'entry.txt');

const line =
  "Sorry I was going to send a heartfelt reply but my phone's 'o' key fell off, so 'k' was the only letter left that could carry the weight of my feelings.";

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, line + '\n');
