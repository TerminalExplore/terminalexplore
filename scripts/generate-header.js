// Generates the compact terminal-style header bar for the profile README.
// One adaptive SVG: light by default, dark via prefers-color-scheme.
// No dependencies — run with `npm run generate:header`.

import { writeFile } from "node:fs/promises";

const OUT_FILE = "assets/header.svg";

const FONT_STACK = "'JetBrains Mono', 'Fira Code', ui-monospace, 'SF Mono', Menlo, monospace";
const WIDTH = 600;
const HEIGHT = 36;

const CSS = `
    .bg { fill: #ffffff; }
    .border { stroke: #d0d7de; }
    .dots { fill: #818b98; }
    .faint { fill: #818b98; }
    .dim { fill: #59636e; }
    .accent { fill: #000000; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #0d1117; }
      .border { stroke: #30363d; }
      .dots { fill: #6e7681; }
      .faint { fill: #6e7681; }
      .dim { fill: #8d96a0; }
      .accent { fill: #ffffff; }
    }`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="terminalexplore">
  <style>${CSS}
  </style>
  <rect class="bg border" x="0.5" y="0.5" width="${WIDTH - 1}" height="${HEIGHT - 1}" stroke-width="1" />
  <circle class="dots" cx="17" cy="${HEIGHT / 2}" r="3.2" />
  <circle class="dots" cx="28" cy="${HEIGHT / 2}" r="3.2" />
  <circle class="dots" cx="39" cy="${HEIGHT / 2}" r="3.2" />
  <text x="52" y="${HEIGHT / 2 + 4}" font-family="${FONT_STACK}" font-size="11" class="dim">root@terminalexplore</text>
  <rect class="accent" x="186" y="14" width="6" height="10" opacity="0.85">
    <animate attributeName="opacity" values="0.85;0.85;0;0;0.85" keyTimes="0;0.5;0.5;0.75;1" dur="1.2s" repeatCount="indefinite" />
  </rect>
</svg>
`;

await writeFile(OUT_FILE, svg, "utf8");
console.log(`Wrote ${OUT_FILE}`);
