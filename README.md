# Rolling Woods Homeowners Association (RWHOA) — Website Redesign Prototypes

Interactive design concepts, Architectural Change Request (ACC) form mockups, Virginia Resale Certificate intake, and architecture guide for **Rolling Woods Homeowners Association (Sterling, Virginia)**.

## Quick Preview

- **Zero-build static site:** Double-click `index.html` directly in any browser, or run a local server:
  ```bash
  python -m http.server 8080
  ```
- **GitHub Pages preview:** Enable **Settings → Pages → Deploy from branch (`main` / `/root`)** to share clickable preview links with the Board.

## What Is Included

| Path | Purpose |
| :--- | :--- |
| `index.html` | Main Review Hub linking all 4 concepts, forms, and architecture guide |
| `concepts/concept-1-heritage.html` | **Concept 1 — Modern Heritage Woodland** (Deep Pine, Bark Brown, Warm Birch) |
| `concepts/concept-2-organic.html` | **Concept 2 — Warm Organic Editorial** (Forest Moss, Cedar Bark, Warm Linen) |
| `concepts/concept-3-civic.html` | **Concept 3 — Crisp Civic Evergreen** (Evergreen, Pitch Black, Task-First Dashboard) |
| `concepts/concept-4-woodcut.html` | **Concept 4 — Timber & Ink Woodcut** (Almanac Masthead, Woodcut Crest, Aged Cotton) |
| `concepts/concept-5-evergreen-birch.html` | **Concept 5 — Evergreen Birch Editorial** (Concept 2 Layout + Concept 1 & 3 Palette) |
| `forms/acc-comparison.html` | Interactive ACC comparison: **Approach 1 (Hybrid Email/Slip)** vs **Approach 4 (Fillable PDF Upload)** + **Completed Paper Upload** |
| `forms/neighbor-slip-printable.html` | Print-ready 1-page ACC Request Form (`?mode=full`) & Neighbor Acknowledgement Slip (`?mode=slip`) |
| `forms/resale-certificate.html` | Virginia HOA Resale Certificate Request form (**$100 fee**, 14-day statutory tracking, PO Box 753 check slip) |
| `docs/architecture-guide.html` | Explains **Option A vs. Option C** form creation, unified Drive/Sheet storage, and **Add-On 5 (Google Drive Auto-Sync)** |
| `data/documents.json` & `data/meetings.json` | Structured Add-On 5 Drive Auto-Sync manifests (mirrored in `data/site-data.js` for `file://` compatibility) |
| `assets/logo-emblem.svg` | Crisp vector redraw of the RWHOA pine branch & late-season open pinecone emblem |

## Migration Readiness

All paths are strictly relative (`./` and `../`) with no personal URLs or secrets embedded, ready to transfer cleanly to a dedicated HOA-owned GitHub account and Cloudflare Pages / Netlify deployment when ready.
