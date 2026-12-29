# Pixel Blade wiki: design

## Intent
A private Pixel Blade wiki for the owner and a few friends. They mostly check weapon stats, fishing chances, vaulted items, bosses and worlds. The Fandom wiki is slow and awkward for that. The server fetches and stores the wiki; browsers only load finished pages.

## Goals
- Fast pages, including on a first visit.
- Wiki changes appear within about an hour.
- Runs in Docker on the owner's server, behind one shared password.
- Build planner with saved builds that open from a short link.

- Fishing calculator: rod, bait and empty bag spaces in, odds for that many catches out.

Not included: accounts, a list of saved builds, editing or deleting builds, wiki editing, talk pages, message walls, threads, comments, page history.

It has failed if a broken update takes the site down, or people mistake it for the official wiki.

## Approaches
| Approach | Gains | Costs | Choice |
|---|---|---|---|
| Astro, built ahead of time | Fast; a failed update leaves the last good site up | Any change rebuilds the site | Chosen |
| SvelteKit, built ahead of time | One framework for pages and planner | More JavaScript on articles | No |
| SvelteKit as a server | Changes without rebuild | App and cache to run | No |

## Architecture
Three containers: `sync` (fetch, parse, build), `web` (Caddy: static files, password, proxy), `builds` (saved builds, SQLite).

- **Sync:** hourly, compare revision ids through the MediaWiki API and fetch changes. Daily, refetch all rendered pages (templates change pages without changing revisions). Sections covered: everything except talk, walls, threads, comments.
- **API:** `https://pixelblade.fandom.com/api.php` (`action=query`, `prop=revisions`, `rvprop=ids|content`, `rvslots=main`, `formatversion=2`; `action=parse` for rendered HTML). Checked 2026-12-29: the API answers this server, while ordinary Fandom pages return a browser challenge. Use the API only; if it is blocked too, stop and report it.
- **Second source:** pixelblade.wiki (CC BY-SA 4.0), for attack speeds and for tier stats Fandom lacks or has in the wrong tier. Its robots.txt bars automated tools from `/w/` (including the API), so read only `/wiki/<page>`, once a day, one request every 2 seconds. Every value keeps its source, and a disagreement with Fandom is shown, not hidden.
- **Build:** strip scripts and event handlers from wiki HTML; point links and images to local copies; download images in the sync. Publish by swapping a directory only after a successful build.
- **Images:** Fandom's image server answers this server with a browser challenge, so the sync does not contact it. Pictures come from pixelblade.wiki's image server (`static.wikitide.net/pixelbladewiki/`), as the owner decided on 2026-12-29; its robots.txt allows it. File type by content, at most 2 MB, one every half second, each only once. What it lacks keeps a line icon.
- **Search:** Pagefind.
- **HTTPS:** the owner runs HAProxy in front and sets it up. Caddy serves plain HTTP on one internal port and keeps the shared password. Do not expose that port to the internet.
- **Footer:** credits both wikis under CC BY-SA and says the site is unofficial.

## Layout (option C)
One responsive site. Below 900px: phone layout with bottom tabs. 900px and up: top tabs, list (330px) on the left, details on the right.

Five sections: **Weapons, Fishing, Vaulted, Worlds, More** (More: build planner, armors, enchantments and rings, all wiki pages). Search box on top, results as you type.

This replaces the earlier idea that pages should look like Fandom. Ordinary wiki articles keep their content, restyled in this theme.

Screens: `design/screens/`. The mock-ups cover a sample of items only.

## Visual rules
- Background #0f1218, panel #181d27, line #2a3142, field border #333c4f, text #e9ecf2, muted #9aa3b5, accent #f2b84b.
- Fonts: Space Grotesk (headings), Inter (text). Self-host them.
- Rarity: Common #b8c0cc, Rare #5dade2, Epic #c084fc, Legendary #fbbf24, Mythical #f472b6, Vaulted #2dd4bf.
- Worlds: Grasslands #a3d160, Ancient Sands #e8b872, Haunted Tundra #9bd5f5, Crimson Abyss #f08a9b, Sunken Depths #7c9cff.
- Difficulty tags: Normal #4ade80, Heroic #fb923c, Nightmare #f87171.
- Fishing chance: >=10% Common #d5dae4, >=2% Uncommon #5dade2, >=0.5% Rare #c084fc, lower Very rare #fbbf24. Bars share one scale and one width.
- Positive effects #4ade80 with "+", negative #f87171 with a minus sign.
- Weapon lists show damage on phone and desktop (the phone mock-up shows DPS; the owner chose damage).
- Colour is never the only cue: keep the words.
- Images: use the wiki image for weapons, armors, abilities, bosses and worlds, also in list rows and planner slots. Fall back to the line icons in the mock-ups.

## Item pages
- Stars = upgrade tiers. The count comes from the item's data: Common 9, Rare 8, Epic 7, Legendary and Vaulted 6, Mythical 5. The stepper wraps on phones, since 9 steps do not fit one row.
- Stepper 1..N, opens on the highest tier. Shows unlocks, stats and cost (copies, obsidian if any, coins, XP) for the tier.
- A stat the wiki does not list for a tier shows as unknown, naming the last listed tier. Never copy or guess values. `NA` counts as not listed.
- Bow Of Luna, Celestial Dragon Armor, Viper Fangs and Serpent Armor list only "tier 1" on Fandom, but those are tier 6 values. Use pixelblade.wiki for their tiers. The mock-up that repeats tier 1 on every tier is wrong.
- Without an attack speed, show "DPS unknown".

## Build planner
- Slots: weapon, Mythical slot, armor, ring; each with tier where it has tiers. Class selector.
- Mythical slot takes only a mythical. A mythical armor adds only its passives next to the main armor's. A mythical weapon is a second weapon, swapped mid-fight with C, with its own DPS.
- One ring. Up to 6 different enchantments on the weapon and 6 on the armor, each up to its maximum level, penalty shown. Weapon and armor enchantments do not mix.
- Off-sale vaulted items hidden unless switched on.
- **Estimated DPS** = damage x (1 + sum of damage bonuses) x attack speed x (1 + (crit damage - 1) x crit chance), crit chance capped at 100%, crit damage 1.5. Bonuses add: +80% and +20% make +100%. Overhead IV: +80% jumping, -40% standing. Speed III: crit damage 1.5 - 0.3 = 1.2.
- **Time to clear:** a simulation in the browser, 200 enemies one at a time (3 of them bosses), 1,000 runs, damage beyond a kill wasted. No stored results: a build takes about 10 ms. Without a health estimate, show "health unknown".
- Effects without known numbers are listed as "not counted". Label everything an estimate, weapon hits only.
- "Add to build" on an item page fills the matching slot.

## Game rules and how sure they are
From the owner unless noted. Keep each in one named constant so a test in the game can change it.

| Rule | Status |
|---|---|
| Crits deal 1.5x | Owner, 2025 player tests, pixelblade.wiki |
| Bonuses add | Owner; matches Fandom's advice on health penalties |
| Attack speed is hits per second | Owner. A 2025 test counted 18 hits in 10 s for a 1.0 sword. To check |
| Ring damage uses the weapon's current tier | Owner. Fandom and 2025 tests say tier 1. To check |
| Speed lowers crit damage by subtraction | Inferred from "bonuses add". To check |

Evidence: `reports/Pixel Blade combat and luck mechanics.md`.

## Enemy health
No source publishes it. A form asks world, difficulty, small enemy or boss, weapon, tier, damage bonus and hits needed, and turns that into a health range. Reports are shared: the `builds` service stores them, and the site shows the middle estimate and the number of reports. Nothing is scaled from one difficulty to another.
First report (owner, Sunken Depths, Normal, Bow Of Luna tier 4): 1 hit for small enemies, 5 to 6 for bosses.

## Fishing calculator
Inputs: rod, bait, empty bag spaces (1 to 200, each catch takes one), optional luck pool. Output per item: chance per catch, expected number, chance of at least one, `1 - (1 - p)^n`. Published odds are the 0% luck case.
With luck, labelled "estimate": weight = base x (1 + luck x scale) x 1.225 for each matching lure, divided by the sum. Luck is rod + bait + pool. Scale 0 for fish, starfish and boots, 0.5 for charms, 1 for the rest. Source: pixelblade.wiki; the owner allowed its formulas.
Fandom's lobby table lacks Super Charm (1.94%) and Ultimate Charm (0.73%) and sums to 97.37%.

## Saved builds
POST stores the build in SQLite under a random UUID, written as 22 base64url characters: `/b/<id>`. Immutable: saving again makes a new link. The service accepts only known item names within slot rules, body at most 4 KB. Daily backup of the database. An unknown item in an old build is reported and the rest is kept.

## Vaulted
Sale window comes from the item page. "Until <date>" (green) or "Off sale" (red) is decided in the browser from today's date, so it stays right between builds. Sample window: 2026-12-17 to 2027-01-10.

## Left to the builder
Folder layout inside each service, parsing details beyond the fixtures. A page that fails to parse is logged and must not stop the build.

## Known wiki oddities
- Fishing odds are on `Void Fishing` and enchantments on `Books`. There are no `Fishing` or `Enchantments` pages.
- Sunken Depths is missing from `Worlds`; its bosses are on its own page: Drowned Gladiator, The Ancient, Morvik the Ghost Lord. New worlds must appear without a code change.
- Stat labels vary (`HP`/`Health`, `Energy`/`Max Energy`, `Energy REC`/`Energy Recovery`), values can be `NA` or `3.5*`. Rarity, weapon type and sale dates are in the page text, not the stats box.
- DemonFang tiers 4 and 6 both say attack speed 1.1 to 1.2.
- Valor Armor's prose and its stats box give different health values: use the stats box.
- Volt's and Ink Gauntlets' stats boxes stop at tier 5 although Volt's prose says six tiers: use the stats box.
