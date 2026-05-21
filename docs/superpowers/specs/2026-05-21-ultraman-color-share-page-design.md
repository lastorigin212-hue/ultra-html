# Ultraman Series Color Share Page Design

Date: 2026-05-21
Project path: `D:\CODEX-PROJ\web-doc`
Deliverable: a shareable single-page web document about iconic Ultraman-series colors and recommended game palettes

## 1. Goal

Create a visually strong share page that summarizes the iconic color language of the Ultraman animation series and turns that into usable game palette recommendations.

The page should:

- feel like a poster first, not a report
- be easy to share as a standalone HTML page
- make the "new-generation tech hero" direction clear at a glance
- provide directly reusable color values for game UI, VFX, factions, and emphasis states

## 2. User-confirmed direction

- Page style: share-poster
- Visual tone: new-generation tech feel
- Core emotional read: silver-blue energy, cool metallic light, restrained but important hero red

## 3. Audience

Primary audience:

- friends or collaborators who need a fast overview
- game designers
- UI artists
- concept and marketing collaborators

Secondary audience:

- fans who want a clean summary they can forward to others

## 4. Source framing

The page should present a concise synthesis from official Ultraman brand material rather than pretending to be a franchise encyclopedia.

Working framing:

- classic Ultraman identity is consistently anchored by silver and red
- later and new-generation heroes increase blue, cyan, and luminous energy accents
- modern presentation favors metallic silver plus electric blue as the main "technology / cosmic energy" signal

Representative official reference points to cite in the page footer:

- Tsuburaya official hero pages for classic and new-generation characters
- official Ultraman Card Game branding / faction naming where red, blue, and argent-style metallic semantics recur

## 5. Recommended content structure

The page will use five sections.

### 5.1 Hero section

Purpose:

- deliver the core conclusion in one screen
- create forwarding value immediately

Content:

- title
- short subtitle
- one-sentence color conclusion
- large glowing background treatment

Working message:

> The signature color logic of modern Ultraman is metallic silver powered by energy blue, with hero red reserved for impact and authority.

### 5.2 Iconic color extraction

Purpose:

- distill the franchise into 3 memorable base colors

Content:

- large color chips
- one short line for each color's meaning

Base colors:

- Metallic Silver: body armor, futuristic material, neutrality, premium finish
- Energy Blue: color timer, beam energy, speed, technological aura
- Hero Red: warning, courage, finishing impact, visual focus

### 5.3 Official showcase images

Purpose:

- add visual proof points so the page is more shareable
- break up the poster with recognizable official imagery

Content:

- 3 official images embedded as compact gallery cards
- each image needs a short caption
- each card should link to its original official source page

Image strategy:

- prefer official Ultraman / Tsuburaya ecosystem sources
- use images as supporting evidence, not as the main content
- keep the gallery compact so it does not overwhelm the palette content

### 5.4 Main game palette recommendation

Purpose:

- provide one complete, production-usable recommendation

Palette direction:

- background built on navy, steel, and cold gradients
- main action emphasis through azure and cyan glow
- red used as a limited accent for alerts and finisher moments

Planned color set:

- `#C9D4E3` Metallic Silver
- `#84A8C9` Steel Blue
- `#2F6BFF` Energy Blue
- `#6FE7FF` Plasma Cyan
- `#09111F` Deep Space Navy
- `#E64545` Hero Red
- `#F6FAFF` High Contrast White

Usage guidance:

- background: `#09111F`, `#1A2638`, blue gradients
- core UI / panels: `#C9D4E3`, `#84A8C9`
- interactive highlights: `#2F6BFF`, `#6FE7FF`
- warning / boss / finisher emphasis: `#E64545`
- text and separators: `#F6FAFF` plus softened silver variants

### 5.5 Compact alternatives

Purpose:

- preserve share-poster simplicity while still giving options

Alternative A: Silver-Blue Vanguard

- colder
- more premium sci-fi
- best for shooter / action UI

Alternative B: Silver-Red Pulse

- closer to classic heroic reading
- best for combat splash screens and logo emphasis

These alternatives should be displayed as compressed cards, not full sections.

### 5.6 Footer / citation block

Purpose:

- make the page more trustworthy when shared

Content:

- short note that the recommendation is a design synthesis based on official Ultraman reference pages and official card-game brand materials
- 2 to 4 links

## 6. Visual design system

### 6.1 Overall look

The page should not resemble a default product landing page.

Target qualities:

- editorial poster
- premium sci-fi
- clean but dramatic
- bright-on-dark with metallic layering

### 6.2 Layout

- centered poster-like composition
- wide desktop canvas with strong vertical stacking
- mobile should collapse into clear card sections without losing contrast

### 6.3 Typography

- avoid generic system-only feel
- use bold, condensed or display-oriented heading styling
- body text remains highly readable and compact

If remote font loading is skipped, the fallback stack should still feel sharp and modern.

### 6.4 Background and effects

- deep navy base
- radial glows in blue / cyan
- subtle grid or beam-line overlays
- metallic borders and blurred light halos

### 6.5 Motion

Use minimal, meaningful motion only:

- load-in fade / rise for major blocks
- light sweep or glow pulse for hero accents

Avoid overly playful micro-interactions.

## 7. Content style

- short lines
- high confidence
- low exposition
- easy to screenshot
- suitable for Chinese-language sharing

The copy should read like a refined design summary, not fan-wiki text.

## 8. Technical delivery

Target output:

- standalone static webpage

Preferred file shape:

- `index.html`
- `styles.css`
- optional `script.js` only if needed for light animation

Constraints:

- no build step required
- easy to open locally and share as files
- should render well in current desktop browsers

## 9. Verification plan

Before completion:

- open the generated page locally
- confirm desktop readability
- confirm mobile-width layout remains legible
- confirm 3 showcase images render with captions and source links
- verify all cited links are present
- verify main palette HEX values are visible and selectable

## 10. Risks and decisions

### Risk: too much franchise detail

Decision:

Keep the page intentionally selective. It is a color-language share page, not a chronology or character database.

### Risk: red overuse breaking the chosen "new-generation tech" tone

Decision:

Treat red as a controlled accent only.

### Risk: "official color" overstated as canon

Decision:

Phrase conclusions as design synthesis from official references, not literal franchise canon statements.

## 11. Implementation outcome expected

After approval, implementation should produce:

- one polished share page
- one main recommended palette
- two compressed alternative palettes
- source links in the footer

## 12. Environment note

This workspace is currently not a Git repository, so the usual commit step for the design spec cannot be completed unless version control is initialized later.
