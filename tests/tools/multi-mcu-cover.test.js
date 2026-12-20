import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const portfolioSource = readFileSync("data/portfolio.ts", "utf8");
const projectBlock = portfolioSource.slice(
  portfolioSource.indexOf('slug: "multi-mcu-security-lock"'),
  portfolioSource.indexOf('slug: "megasumo-autonomous-robot"')
);

test("the security lock shows its real Proteus screenshots, not a generated diagram", () => {
  assert.doesNotMatch(projectBlock, /\.svg/);
  const images = [...projectBlock.matchAll(/asset\("([^"]+)"\)/g)].map((match) => match[1]);
  assert.equal(images.length, 2);
  for (const image of images) assert.ok(existsSync(`public${image}`), image);
});

test("the security lock is called a simulation and links to its code", () => {
  assert.match(projectBlock, /simulation in Proteus/);
  assert.match(projectBlock, /github\.com\/eng-asl\/Door-Lock-System-Avr32/);
});
