# Pan brand kit and design system

an orange ball at the top of a white curve, on blue graph paper

## The mark
The whole tile is the picture. No text, no outline, no emblem. The landing page brings it to life (`landing/scene.js`).

- `../Pan.icon` is the source of truth (Icon Composer). Light and dark fills are set in it.
- `../icon.svg` is the flat copy for READMEs (shown at 80 px). `icon-1024.png` is the App Store icon, no alpha.
- `mark.svg` is the glyph alone in `currentColor` for your own background.
- Clear space equal to the width of the glyph's thickest stroke. Smallest size 16 px.

## Colour
| Role | Value |
|---|---|
| Accent | `#0f86c9` |
| Sky, top to bottom | `#22d3ee` to `#0477b8` |
| Ball | `#ffb020` |
| Ink, buttons | `#03325c` |
| Text | `#1d1d1f` light, `#f5f5f7` dark |
| Background | `#ffffff` light, `#000000` dark |
| Surface | `#f5f5f7` light, `#1c1c1e` dark |

The accent is for actions, links and the icon. Never brown, beige, purple or teal.

## Type
**Pan Sans**, in `fonts/`: Inter (SIL OFL 1.1) renamed, with the curly quotes redrawn as waves, a crest to open and a trough to close. `../scripts/gen_font.py` builds it and `--check` verifies it. Weights ExtraLight 200 (display caps), Regular, Medium, Semibold, Bold. The system stack is the fallback: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif`. Scale 34/41 bold, 22/28, 17/24, 15/20, 13/18.

## Glass
Floating panes are Liquid Glass: `glassEffect` on iOS 26 and macOS 26, a blurred material before that, `backdrop-filter: blur(28px) saturate(180%)` on the web. A lit top edge and a hairline, never a drop shadow.

## Space and shape
- Space on the 8 point grid: 4, 8, 12, 16, 24, 32, 48. Side margin 20. Reading column 680.
- Radii: cards 28, grouped lists 20, controls fully round, icon 22 percent.
- Controls are 48 points tall capsules, one height in a row. Focus is a 4 point ring at 30 percent accent.
- Motion is 0.2 s ease and honours reduced motion.

`tokens.css` holds the app's accent. Everything else comes from the shared token file.
