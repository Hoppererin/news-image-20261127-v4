[![The World Today — 27 November 2026](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/Hoppererin/news-image-20261127-v4/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/Hoppererin/news-image-20261127-v4/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# The World Today — Friday 27 November 2026

One image summing up the world's news of Friday 27 November 2026: **40 stories across 11 regions**, drawn as a newspaper front page.

## What it shows

- **Top story — EU summit fails on the €45bn Ukraine loan.** After 12 hours of talks in Brussels, 24 states backed the loan for 2027, but leaders left with no deal until December; the 2028–2034 budget is stuck too. Drawn as a cracked € coin above the summit table.
- **Three big secondaries:** the US disabling a second ship in the Iran port blockade (Gulf of Oman), Russia firing 155 drones at Ukraine overnight (110 downed, 1 killed), and Congo's Ebola outbreak passing 12,000 cases (5,904 dead).
- **36 more stories** in a pictogram grid — Spain votes Sunday, Germany's synagogue-plot arrests, the Houthi strike on Aramco's Jazan refinery, Gaza strikes, Thanksgiving storms cutting US power, the US Air Force Cloud One breach, Black Friday, Kenya's Mackenzie verdict, Johannesburg's new mayor, the Karachi collapse, Tokyo inflation at 2.9%, New Zealand's deadlocked parliament, and more.
- **A dot-matrix world map** (513 dots) with 11 numbered region markers and a region legend.
- **By the numbers:** €45bn, 155 drones, 12,021 Ebola cases, Brent $97.71, NZ 65/130 seats, 123 convictions — plus a markets ticker (Brent, gold, Shanghai +3.74%, Bovespa +4.30%).

## How it was made

`render.html` is a single self-contained page (inline CSS, inline SVG pictograms, no network, no fonts fetched) that lays out the front page. It is rendered once with headless Chromium to `entry.png` (1024×1024, 245 KB). `main.ts` (Node 22, standard library only) copies `entry.png` to `/output/entry.png`, byte-identical every run.

Every story was checked against reporting of 27 November 2026 (Reuters, AP, AFP, BBC). Date traps were excluded: the Mayon eruption (30 Oct), the Giza tanker fire (25 Nov), COP31 (22 Nov), the SpaceX Starmind FCC approval (25 Nov), and the Venezuela/Argentina items announced 26 Nov.

## Files

- `main.ts` — the entry program (copies `entry.png` to the output dir)
- `render.html` — the page that draws the front page
- `entry.png` — the image (1024×1024 PNG)
- `LICENSE` — MIT

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png
```
