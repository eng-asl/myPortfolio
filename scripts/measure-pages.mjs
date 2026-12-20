// Photographs pages at one window size and reports how far each one runs past the first screen.
// node scripts/measure-pages.mjs <base url> <output folder> <width> <height> <file with one path per line>
import { mkdirSync, readFileSync } from "node:fs";
import puppeteer from "puppeteer-core";

const [base, output, width, height, list] = process.argv.slice(2);
const executablePath = process.env.BROWSER_PATH || "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe";
const paths = readFileSync(list, "utf8").split(/\s+/).filter(Boolean);
mkdirSync(output, { recursive: true });
const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--enable-unsafe-swiftshader"] });
const page = await browser.newPage();
await page.setViewport({ width: +width, height: +height, hasTouch: +width < 600, isMobile: +width < 600 });
for (const path of paths) {
  await page.goto(base + path, { waitUntil: "load", timeout: 60000 });
  await new Promise((resolve) => setTimeout(resolve, +(process.env.WAIT ?? 900)));
  const size = await page.evaluate(() => {
    const tool = (document.querySelector("[data-tool-workspace]") ?? document.querySelector("[data-tool-body]"))?.getBoundingClientRect();
    return { top: tool && Math.round(tool.top), bottom: tool && Math.round(tool.bottom), page: document.documentElement.scrollHeight, overflow: document.documentElement.scrollWidth - innerWidth };
  });
  await page.screenshot({ path: `${output}/${path.replace(/^\/|\/$/g, "").replaceAll("/", "_") || "home"}.png` });
  console.log(path, JSON.stringify(size));
}
await browser.close();
