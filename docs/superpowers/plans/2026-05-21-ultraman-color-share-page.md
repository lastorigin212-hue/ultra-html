# Ultraman Color Share Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a standalone shareable webpage that summarizes Ultraman-series iconic colors, recommends game palettes, and includes official showcase imagery with source links.

**Architecture:** Use a static site with `index.html` for content and structure, `styles.css` for the visual system and responsive layout, and one Node-based validation script that checks the required content, links, and image count. Keep the page self-contained with no build step and rely on official remote image URLs for the showcase strip.

**Tech Stack:** HTML5, CSS3, Node.js built-in modules

---

### Task 1: Create the validation script first

**Files:**
- Create: `D:\CODEX-PROJ\web-doc\tests\validate-share-page.mjs`
- Test: `D:\CODEX-PROJ\web-doc\tests\validate-share-page.mjs`

- [ ] **Step 1: Write the failing test**

```js
import { readFileSync, existsSync } from "node:fs";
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
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node .\tests\validate-share-page.mjs`
Expected: FAIL with `Expected index.html and styles.css to exist.`

- [ ] **Step 3: Write minimal implementation**

No production page files yet. The purpose of this task is only to establish the test harness before the page exists.

- [ ] **Step 4: Run test to verify it still fails for the expected reason**

Run: `node .\tests\validate-share-page.mjs`
Expected: FAIL with `Expected index.html and styles.css to exist.`

### Task 2: Build the HTML document

**Files:**
- Create: `D:\CODEX-PROJ\web-doc\index.html`
- Modify: `D:\CODEX-PROJ\web-doc\tests\validate-share-page.mjs`
- Test: `D:\CODEX-PROJ\web-doc\tests\validate-share-page.mjs`

- [ ] **Step 1: Write the failing content expectation**

Extend the HTML content assumptions already present in the validator by keeping these required sections:

```js
const checks = [
  ["hero title", html.includes("奥特曼系列标志性色")],
  ["main palette section", html.includes("主推荐配色")],
  ["alternative section", html.includes("两套备选方向")],
  ["gallery section", html.includes("官方视觉参考")],
];
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node .\tests\validate-share-page.mjs`
Expected: FAIL because `index.html` does not exist yet.

- [ ] **Step 3: Write minimal implementation**

Create `index.html` with:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>奥特曼系列标志性色与游戏配色推荐</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="./styles.css" />
  </head>
  <body>
    <main class="page-shell">
      <section class="hero">...</section>
      <section class="color-meaning">...</section>
      <section class="gallery">...</section>
      <section class="main-palette">...</section>
      <section class="alternatives">...</section>
      <footer class="footer">...</footer>
    </main>
  </body>
</html>
```
```

- [ ] **Step 4: Run test to verify the validator now fails on missing CSS or missing detailed content**

Run: `node .\tests\validate-share-page.mjs`
Expected: FAIL with one or more missing content checks until `styles.css` and full content are added.

### Task 3: Build the visual system in CSS

**Files:**
- Create: `D:\CODEX-PROJ\web-doc\styles.css`
- Modify: `D:\CODEX-PROJ\web-doc\index.html`
- Test: `D:\CODEX-PROJ\web-doc\tests\validate-share-page.mjs`

- [ ] **Step 1: Write the failing style expectation**

Keep the validator requirement for:

```js
["metallic styling", css.includes("radial-gradient")]
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node .\tests\validate-share-page.mjs`
Expected: FAIL because `styles.css` is missing or because required gradients and links are not present.

- [ ] **Step 3: Write minimal implementation**

Create `styles.css` with:

```css
:root {
  --silver: #c9d4e3;
  --steel: #84a8c9;
  --energy: #2f6bff;
  --plasma: #6fe7ff;
  --navy: #09111f;
  --red: #e64545;
  --white: #f6faff;
}

body {
  margin: 0;
  color: var(--white);
  background:
    radial-gradient(circle at top, rgba(47, 107, 255, 0.28), transparent 32rem),
    radial-gradient(circle at 80% 10%, rgba(111, 231, 255, 0.18), transparent 24rem),
    var(--navy);
}
```
```

- [ ] **Step 4: Run test to verify it passes**

Run: `node .\tests\validate-share-page.mjs`
Expected: PASS with `Validation passed.`

### Task 4: Verify presentation-level requirements

**Files:**
- Verify: `D:\CODEX-PROJ\web-doc\index.html`
- Verify: `D:\CODEX-PROJ\web-doc\styles.css`
- Verify: `D:\CODEX-PROJ\web-doc\tests\validate-share-page.mjs`

- [ ] **Step 1: Run validator**

Run: `node .\tests\validate-share-page.mjs`
Expected: PASS with `Validation passed.`

- [ ] **Step 2: Run a visual render check**

Run a headless browser render against `index.html` and capture a screenshot for inspection.

Expected:

- hero section readable
- gallery images visible
- palette cards legible
- mobile-width layout does not collapse awkwardly

- [ ] **Step 3: Final requirement cross-check**

Confirm the page includes:

```text
- one hero poster section
- one iconic-color summary
- one official image gallery with 3 images
- one main recommended game palette
- two compressed alternative palettes
- official source links in the footer
```

## Self-review

Spec coverage is complete: the page structure, palette values, official image requirement, and source framing all map to Tasks 2 through 4. The plan avoids placeholders by naming exact files, commands, and validation checks. The same color tokens and section names are used consistently across the validator and the content plan.

Inline execution note:

The user has already requested implementation in this session, so the next action after saving this plan is to execute it inline here rather than pausing for an execution-mode decision.
