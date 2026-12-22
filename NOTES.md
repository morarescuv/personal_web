# Notes from mocreac.com

Studied 2026-12-22. These are notes on *patterns*. They aren't instructions to copy the site. The portfolio in `index.html` uses its own logo, colours and content.

## What the site is
A one-screen designer portfolio. No scrolling on the home page. Everything is a card that leads somewhere: services ("Need Product Design?", "Need Branding?"), a side project (MCG IDE), and a resource library (Notes).

## Layout
- **Header**: square logo mark (~60px, rounded ~12px) + two-line title: name (dark) over role (grey). Contact buttons sit on the right as pills, one primary (black, "Email") and one secondary (light grey, "Telegram").
- **Bento grid**: 4 equal cards in a row (~231×280px), 12px gap, centred in a ~960px container. Cards collapse to fewer columns on mobile.
- **Footer**: fixed to the bottom. Left: `© 2026 Name`. Right: status ("Usually Online" in green) + live local time + country.
- A lot of empty space. The page feels calm because there's so little on it.

## Visual style
- Background `#FAFAFA`, cards `#E6E6E6`, radius **28px**, so it's very soft.
- One loud accent colour, used only in the logo (red-orange). Everything else is greyscale.
- Type: Onest / Geist / Inter. Headline 30px, weight 600, **tight letter-spacing (-1.8px)**, line-height 1.1.
- Card labels are centred near the bottom, 16px, medium weight.

## Motion and interaction (the best part)
- Card hover: lifts and changes background/shadow with `0.52s cubic-bezier(0.16, 1, 0.3, 1)`, a slow "expo-out" ease that feels premium.
- On hover a subtitle fades in under the title ("Web, mobile, & landing. Ready to…").
- Card thumbnails are **live mini-demos** (animated marquee of work, a bezier curve being drawn, an animated logo strip), not static screenshots.
- The "MCG" card uses giant faded type as its cover, which is cheap and effective.

## Subpages
- **/notes/**: a masonry grid of mixed cards with filter chips (All / Tools / Prompts / Resources / Inspiration / Components / Fonts & Icons). Cards contain interactive widgets (a radius calculator, a shadow elevation slider, "Copy CSS / Copy Prompt" buttons) and link lists.
- **/product-brief/** and **/brief/**: a lead-qualifying form inside one large rounded card. Name, contact, company, **budget as big tap-target tiles** (< €2k, €2–5k, …), timeline. "Back to home" + "Continue" (multi-step).

## Craft details worth stealing
- `text-wrap: balance` on titles, `text-wrap: pretty` on descriptions.
- Thin native scrollbars: `scrollbar-width: thin; scrollbar-color: gray transparent;`
- `-webkit-font-smoothing: antialiased`.
- Tabular digits for the clock (they use an "Inter Digits" subset).
- A "status" signal (online / local time) makes a static site feel alive.

## How I applied it to the portfolio
- Same structure: header with mark + name/role + contact pills, a bento grid of project cards, a sticky footer with status + live clock.
- Projects are data-driven (one `PROJECTS` array) with filter chips like /notes/.
- Each card has a generated, animated cover (gradient, grid, big type, orbit, bars) so it looks good before you have screenshots.
- Clicking a card opens a detail sheet (problem, role, stack, links).
- Own palette (indigo accent), own monogram, a dark-mode toggle, and the same slow expo-out easing.
