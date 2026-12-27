# Design

Status: **draft for review.**

## Source

Measured from two pages of useworkshop.com that I saved (pricing and case studies),
rendered offline with scripts and network off. We take the layout and style. We do not
take their name, logo, text, images, customer quotes, badges or font files.

Not seen: their home page, hover states and animations. Their fonts did not load.

## Idea

A warm editorial look: large soft-serif headlines, plain sans text, one strong blue,
cream and white bands, pastel cards, and small touches of paper (taped notes, slight tilt).

## Colors

| Token | Value | Used for |
| --- | --- | --- |
| canvas | `#ffffff` | Page |
| cream | `#f6f4ee` | Alternating section background |
| tint | `#dfebfb` | Soft blue panels |
| ink | `#323232` | Headlines and text |
| ink-muted | `#545454` | Secondary text |
| brand | `#0056d6` | Main button, links, big numbers |
| night | `#000a1a` | Footer |
| banner | `#d1b295` | Announcement bar |
| lilac | `#f3daf7` | Pastel card, "tape" strips |
| sand | `#e0c5ae` | Pastel card |
| mint | `#a8dad3` | Pastel card |
| peach | `#ffcbb5` | Pastel card, highlight under a key number |

Project card covers use darker plum, rust and teal with a fine grain
(about `#92528c`, `#b86343`, `#2a877c`, judged by eye).

## Type

The reference uses two paid fonts, so we use free ones that look close.

| Role | Reference | Ours |
| --- | --- | --- |
| Headlines | P22 Mackinac Pro | Fraunces |
| Text and buttons | Proxima Nova | Figtree |
| Small labels | Space Mono | Space Mono |

| Style | Size | Weight |
| --- | --- | --- |
| Page headline | 68px (40px on phones) | serif 400 |
| Section headline | 40 to 52px (32px on phones) | serif 400 |
| Card title | 22px | serif 400 |
| Step title | 28px | sans 700 |
| Body | 15 to 18px, line height 1.5 to 1.7 | sans 400 |
| Label above a section, "Read more" links | 12px, uppercase, wide spacing | mono 400 |

## Shape and depth

- Corners: 6px for buttons, 10px for cards, 12px for large panels.
- Card shadow: `0 6px 16px rgba(0,0,0,0.06)`, with a thin light border.
- Content width: about 1200px, centered. Generous space between sections.

## Components

| Component | Description |
| --- | --- |
| Announcement bar | Thin banner above the navigation, one link with an arrow |
| Navigation | White, logo left, bold 15px links, one blue button right |
| Buttons | Main: blue fill, white text, 14px 26px padding. Second: thin outline |
| Hero | Small tilted label, big serif headline, one paragraph, button; visual on the right |
| Ticker | Full-width strip of short uppercase phrases that scrolls, with pause |
| Numbered steps | Three columns split by thin lines, each with a blue number circle |
| Feature cards | Two by two, pastel fills, title, one line, link, image at the corner |
| Project card | Colored cover with logo, serif title, mono link, footer with a big number in a blue block and a label on tint |
| Filter bar | "All" chip, dropdown chips, search field on the right |
| Stat notes | White notes with a lilac tape strip, slightly tilted, big blue number |
| Quote cards | Two rows that drift sideways, with pause |
| FAQ | Full-width bordered rows that open |
| Footer | Night background, five link columns, small logo and tagline |

## Landing page order

Announcement bar, navigation, hero, ticker, project cards, how it works (numbered
steps), FAQ, footer. The other components above are for later pages.

## Accessibility

- Moving content has a pause control and stops with `prefers-reduced-motion`.
- Text contrast at least 4.5:1. Visible focus ring in brand blue.
- On phones, columns stack and the navigation becomes a menu.
