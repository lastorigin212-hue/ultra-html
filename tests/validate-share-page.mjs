import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const htmlPath = join(root, "index.html");
const cssPath = join(root, "styles.css");

const requiredHexes = [
  "#C9D4E3",
  "#84A8C9",
  "#2F6BFF",
  "#6FE7FF",
  "#09111F",
  "#E64545",
  "#F6FAFF",
];

if (!existsSync(htmlPath) || !existsSync(cssPath)) {
  throw new Error("Expected index.html and styles.css to exist.");
}

const html = readFileSync(htmlPath, "utf8");
const css = readFileSync(cssPath, "utf8");

const checks = [
  ["hero title", html.includes("奥特曼系列标志性色")],
  ["main palette section", html.includes("主推荐配色")],
  ["alternative section", html.includes("两套备选方向")],
  ["gallery section", html.includes("官方视觉参考")],
  ["three images", (html.match(/<img /g) || []).length >= 3],
  ["official M78 source", html.includes("https://m-78.jp/character/ultraman/")],
  ["official Tiga source", html.includes("https://m-78.jp/character/tiga/")],
  ["official Z source", html.includes("https://m-78.jp/character/z/")],
  ["official cardgame source", html.includes("https://ultraman-cardgame.com/")],
  ["metallic styling", css.includes("radial-gradient")],
];

for (const hex of requiredHexes) {
  checks.push([`hex ${hex}`, html.includes(hex) || css.includes(hex)]);
}

const failed = checks.filter(([, pass]) => !pass).map(([name]) => name);

if (failed.length > 0) {
  throw new Error(`Missing required page content: ${failed.join(", ")}`);
}

console.log("Validation passed.");
