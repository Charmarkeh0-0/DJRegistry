# NIC Djibouti — Brand guide

Status: **draft**, derived from the NIC Djibouti logo. To be validated by management.

## Logo

> The site header now uses the Djibouti Telecom logo (`public/images/logos/djibouti-telecom.png`) and the home page the .dj logo (`public/images/logos/dj.png`). The NIC Djibouti logo below is archived; the colours are still derived from it.

![NIC Djibouti logo](archive/logo-nic-djibouti.jpeg)

File: [`docs/design/archive/logo-nic-djibouti.jpeg`](archive/logo-nic-djibouti.jpeg) (1600 × 800, white background).

- Always on a **white or very light** background; keep a clear space around it of at least the height of the "N".
- Minimum width: **160 px** on screen (below that, the emblem details disappear).
- Never stretch, recolour, or add effects.

**Needed from the logo designer (blocking for Phase 1):**

- [ ] Vector version (**SVG**), with transparent background.
- [ ] Horizontal compact version for the header (emblem + "NIC Djibouti" on one line).
- [ ] Emblem only (square), for the favicon and social media.
- [ ] Single-colour white version for dark backgrounds (footer).

## Colours

Sampled from the logo. Defined as Tailwind tokens in [`src/app/globals.css`](../../src/app/globals.css).

| Token | Hex | Source in logo | Contrast on white | Use |
|---|---|---|---|---|
| `primary-900` | `#012150` | Darkest blue of "NIC" | 15.7 : 1 | Headings, footer background |
| `primary-700` | `#013A87` | "NIC" / "Djibouti" | 10.7 : 1 | **Main brand colour**: buttons, header, links |
| `primary-600` | `#0150AD` | Top of "C" | 7.6 : 1 | Link hover, focus ring |
| `primary-500` | `#0063BF` | Globe | 5.9 : 1 | Illustrations, secondary buttons |
| `primary-50` | `#EEF4FB` | — | — | Light section backgrounds |
| `secondary-500` | `#33A023` | Laurel, swoosh | 3.4 : 1 ⚠️ | Decoration, icons, large text only |
| `secondary-700` | `#23751A` | Darkened green | 5.8 : 1 | Green text, "available" status |
| `secondary-50` | `#EEF8EC` | — | — | "Available" result background |
| `accent-red` | `#F80C18` | Star | 4.2 : 1 ⚠️ | Small decorative touches only |
| `accent-gold` | `#F5C130` | Emblem | 1.7 : 1 ❌ | Decoration on dark backgrounds only |
| `danger` | `#C8101A` | Darkened red | 5.9 : 1 | Errors, "taken" status |

**Accessibility rules (WCAG 2.1 AA):**

- Body text needs **4.5 : 1** minimum: use `ink`, `primary-700/900`, `secondary-700` or `danger`.
- ⚠️ `secondary-500` and `accent-red` are allowed only for large text (≥ 24 px, or ≥ 19 px bold) or decoration.
- ❌ `accent-gold` is never used for text on white.
- White text on `primary-700` (10.7 : 1) and on `primary-900` (15.7 : 1) is fine.
- Never convey meaning by colour alone: "available / taken" also uses an icon and a word.

**Proportions:** mostly white and blue; green as the secondary colour; red and gold as rare accents (e.g. the star of the logo).

## Typography

The logo uses a heavy geometric sans-serif. Proposal (to validate):

| Role | Font | Notes |
|---|---|---|
| Headings | **Montserrat** (600–800) | Close to the logo lettering |
| Body | **Inter** (400–600) | Highly readable, full French accent support |

Both are open-source (SIL OFL) and will be **self-hosted** (no calls to Google servers). Until then, the system font stack is used.

Scale (desktop): H1 40 px · H2 30 px · H3 22 px · body 16–18 px · small 14 px. Line height 1.5 for body text.

## Interface style

- **Corners:** 8 px radius (buttons, cards, inputs).
- **Spacing:** 4 px grid (Tailwind default).
- **Buttons:** primary = `primary-700` background, white text; secondary = white background, `primary-700` border and text.
- **Focus:** always visible, 3 px `primary-600` outline.
- **Icons:** one outline icon set (e.g. Lucide, open-source), 24 px, same colour as the text next to them.
- **Photos/illustrations:** Djibouti-related, real and sober; avoid generic stock imagery.

## Tone of voice

Official, clear and welcoming. Short sentences, no jargon on public pages (explain "registrar", "WHOIS" when first used). Formal French ("vous").
