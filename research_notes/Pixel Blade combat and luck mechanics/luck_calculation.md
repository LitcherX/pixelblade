# Luck calculation in Pixel Blade

State as of 2026-12-29. The Roblox page shows version 2.6.0 — [Roblox](https://www.roblox.com/games/18172550962/Pixel-Blade). Labels used: **developer-stated**, **wiki-stated**, **player-tested**, **inferred**, **unknown**. No player-tested luck data (logged catches) was found anywhere.

Source guide:
- "Fandom" = pixelblade.fandom.com, the wiki being edited. Its Void Fishing page credits "the Devs for providing the stats of the calculated items", so its base weights are second-hand developer data.
- "Miraheze" = pixelblade.wiki, a separate community wiki. It is the main source for luck mechanics. It does not say where its lure multiplier, pool spawn rates or `luck_scale` term come from. `luck_scale` reads like a variable name, so the numbers may come from game files; this could not be checked. Decide whether to rely on it before publishing.
- pixel-blade.wiki (with a hyphen) repeats Miraheze's fishing numbers and carries Robux-sale adverts. Not independent confirmation; low confidence.

## What does luck affect, and is fishing luck separate?

### Takeaway
Every published luck number belongs to fishing. Luck also multiplies the chance of hooking a Wish while fishing. No source links luck to chests, wish pulls, class dice, rings or dungeon drops; that is absence of evidence, not proof.

### Cited Findings
- Fishing drops: poles, baits, pools and timing all carry luck values (wiki-stated) — [Fandom Void Fishing](https://pixelblade.fandom.com/wiki/Void_Fishing), [Fandom Template:Poles](https://pixelblade.fandom.com/wiki/Template:Poles), [Fandom Template:Baits](https://pixelblade.fandom.com/wiki/Template:Baits)
- Fishing for Wishes: "Every catch can hook a wish. The chance drops as you earn wishes today and resets each day. Your luck multiplies it." The page puts this in quotation marks, so it may be in-game text, but it does not say so (wiki-stated) — [Miraheze Wishes](https://pixelblade.wiki/wiki/Wishes)
- Fandom agrees in general terms: "luck raises your chance of getting a wish" — [Fandom Tierlists](https://pixelblade.fandom.com/wiki/Tierlists)
- Golden Rain lists "2x Drops" for dungeons and raids separately from "+50% Fishing Luck" (wiki-stated) — [Fandom Weathers](https://pixelblade.fandom.com/wiki/Weathers)
- The Greed enchant adds one drop roll per level. It is described as extra rolls, not luck (wiki-stated) — [Miraheze Getting Started](https://pixelblade.wiki/wiki/Getting_Started)
- Charms use their own rule: the charm's rarity sets the option's rarity, and each option has a 20% chance to upgrade, repeatable (wiki-stated) — [Miraheze Getting Started](https://pixelblade.wiki/wiki/Getting_Started)

### Inferences
- Treat "luck" on the wiki as "fishing luck". The separate Golden Rain lines support this.

### Gaps
- Unknown: whether any hidden luck applies to chests, dice or rings. Test: open 300 or more identical chests with White Raven equipped and 300 with Classic Pole. This only detects large effects on Epic or better.

## What are the sources of fishing luck?

### Takeaway
Known sources are pole (0 to 125%), bait (20 to 140%), luck pool (35 to 350%), timing (-10 to +5%, now partly uncertain) and Golden Rain (+50%). Red pools outweigh everything else.

### Cited Findings
**Poles** — [Fandom Template:Poles](https://pixelblade.fandom.com/wiki/Template:Poles), last edited 2026-10-19

| Pole | Luck | Lure |
|---|---|---|
| Classic | 0% | none |
| Dynamic | 20% | none |
| Iron | 35% | none |
| Python | 45% | none |
| Secret "??? mih' pulk..." | 55% | Page |
| Frozen | 60% | none |
| Lunar | 70% | Charm |
| Dark Flesh | 75% | conflict: "None" in the template, "Chest" on [its own page](https://pixelblade.fandom.com/wiki/Dark_Flesh_Pole) |
| Gold | 90% | Golden Tooth |
| Poltergeist | 105% | Page |
| Dragon | 105% | Dark Key |
| White Raven | 125% | none |
| Pole of Turtles | not published | Spiritfish and Starfish |
| Spiritgem Crystal | not published; "the most luck of any rod" | Charm |

The last two rows come from [Fandom Tierlists](https://pixelblade.fandom.com/wiki/Tierlists), which also says White Raven is second in luck.

**Baits** — [Fandom Template:Baits](https://pixelblade.fandom.com/wiki/Template:Baits), last edited 2026-10-19

| Bait | Luck | Lure |
|---|---|---|
| Worms | +20% | none |
| Crab Claws | +40% | none |
| Mini Sandworm | +50% | Golden Tooth |
| Arctic Berries | +60% | none |
| Glowing Eel | +70% | Dark Key |
| Flesh Grubs | +70% | none |
| Void Snail | +80% | none |
| Magic Eyeballs | +125% | Page |
| Angler Fish | +140% | Charm |

**Luck pools (circles)**
- Grey +35%, blue +60%, purple +100%, yellow +200%, red +350% (wiki-stated) — [Miraheze Getting Started](https://pixelblade.wiki/wiki/Getting_Started)
- Spawn shares of about 65 / 20 / 10 / 3 / 2% (wiki-stated, method not given, low confidence) — [Miraheze Fishing](https://pixelblade.wiki/wiki/Fishing)

**Timing minigame**
- Before the Full Release: Perfect +5%, Good 0, Poor -5%, Bad -10% — [Fandom revision 6703, 2026-10-19](https://pixelblade.fandom.com/wiki/Void_Fishing?oldid=6703)
- Since a 2026-11-19 edit for the Full Release, Fandom shows open ranges: Perfect "5-??%", Good "0-?%", Poor "-5-??%", Bad "-10-??%" — [Fandom Void Fishing](https://pixelblade.fandom.com/wiki/Void_Fishing)
- A "Lure minigame" (stop the bar on green) comes first and "gives extra luck from bubbles and more bubbles". No value given — [Miraheze Getting Started](https://pixelblade.wiki/wiki/Getting_Started). That page swaps Poor (-10%) and Bad (-5%); its sister page [Fishing](https://pixelblade.wiki/wiki/Fishing) agrees with Fandom, so the swap is probably an error.

**Weather**
- Golden Rain: +50% fishing luck and double pool spawn chance. Admin-triggered only — [Fandom Weathers](https://pixelblade.fandom.com/wiki/Weathers)

**Not luck sources on the pages checked**
- Potions: none of the five lists a luck effect — [Fandom Potions](https://pixelblade.fandom.com/wiki/Potions)
- Gamepasses: VIP, Equip Anywhere and Fast Chests list no luck — [Miraheze Getting Started](https://pixelblade.wiki/wiki/Getting_Started)
- Guilds: fishing quests exist, but a search of the page found no luck perk — [Fandom Guilds](https://pixelblade.fandom.com/wiki/Guilds)

### Inferences
- Highest published total from pole + bait + red pool, if they add: 125 + 140 + 350 = 615%. Golden Rain would make it 665%.

### Gaps
- Luck of Spiritgem Crystal Pole and Pole of Turtles, and current timing values. Anyone who owns the poles or reads the minigame pop-up can record these in minutes.

## Do sources add or multiply?

### Takeaway
Best supported: pole, bait and pool luck **add**; matching lures **multiply**. This is wiki-stated, and the published odds agree with it. It is not player-tested. Caps are covered in the limits section below.

### Cited Findings
- Poltergeist (105%) + Magic Eyeballs (125%) + red pool (350%) "Pushes Total to +5.80", which is 1.05 + 1.25 + 3.50 (wiki-stated) — [Miraheze Fishing](https://pixelblade.wiki/wiki/Fishing)
- A lure multiplies its item's weight by 1.225. Matching pole and bait lures give 1.225 x 1.225 = 1.5006 (wiki-stated) — [Miraheze Fishing](https://pixelblade.wiki/wiki/Fishing)

### Inferences
- If sources multiplied, the same setup would total (2.05 x 2.25 x 4.5) - 1 = 19.8, not 5.80.

### Gaps
- Whether timing and Golden Rain add to the same total: unknown.
- **Test, add or multiply:** White Raven + Magic Eyeballs in red pools, counting fish + starfish + boots. Under the model below, adding predicts about 46% and multiplying about 21%. Around 60 casts separate them, but red pools are rare. Without a pool the prediction is 62% against 54%, needing about 560 casts. Fish in the lobby, not the Lost Islands.

## How does luck change the drop table?

### Takeaway
The published odds fit one simple rule: multiply each rare item's weight by (1 + luck x scale), leave fish, starfish and boots alone, then renormalise. The rule is **inferred** from one site's calculated odds. It shows how that site computed them, not that the game works this way.

### Cited Findings
- Fish, starfish and boots have "luck_scale = 0", so luck dilutes them (wiki-stated) — [Miraheze Fishing](https://pixelblade.wiki/wiki/Fishing)
- Fandom reaches the same conclusion: the Classic Pole's lowest luck "gives the highest chances of getting fish, including The Golden Cod" — [Fandom Tierlists](https://pixelblade.fandom.com/wiki/Tierlists)
- Published odds at known luck values: Page 25.01%, Golden Tooth 2.53%, Charm 23.32%, Dark Key 7.67%, fish + starfish 56.95% — [Miraheze Fishing](https://pixelblade.wiki/wiki/Fishing); Chest 12.30% — [pixel-blade.wiki best bait](https://pixel-blade.wiki/fishing/pixel-blade-best-bait)

### Inferences
**Formula tested**

`weight = base x (1 + total luck x scale) x lure`, then `chance = weight / sum of all weights`

Base weights are the pre-Full-Release pools: fish 40, starfish 20, boot 20, charm 10, page 5, chest 3, key 1.5, tooth 0.5. Scale is 0 for the first three, 0.5 for charms and 1 for the rest. The scales were solved from the data. They came out at round numbers, which supports the form.

| Setup (pole + bait + pool) | Total luck | Predicted | Published |
|---|---|---|---|
| Page: Poltergeist + Eyeballs + red | 5.80 | 25.01% | 25.01% |
| Tooth: Gold + Mini Sandworm + red | 4.90 | 2.53% | 2.53% |
| Charm: Lunar + Flesh Grubs + red | 4.90 | 23.32% | 23.32% |
| Key: Dragon + Glowing Eel + red | 5.25 | 7.67% | 7.67% |
| Chest: Dark Flesh + Eyeballs + red | 5.50 | 12.30% | 12.30% |
| Fish + starfish: Classic + no bait + grey | 0.35 | 57.01% | 56.95% |

Worked example (Page):
- Page: 5 x 6.80 x 1.5006 = 51.02
- Charm: 10 x (1 + 5.80 x 0.5) = 39.00
- Chest + key + tooth: (3 + 1.5 + 0.5) x 6.80 = 34.00
- Fish + starfish + boot: 80
- Total 204.02, so Page = 51.02 / 204.02 = 25.01%

Caveats on the fit: six data points and five fitted scales, so there is only one spare check, and that one (fish) misses by 0.06 points. The odds are calculated values, not catch logs.

**Rival weight formulas**, each refitted with free scales:

| Formula | Typical relative error | Fish row (published 56.95%) |
|---|---|---|
| Luck adds, linear | 0.04% | 57.01% |
| Luck adds, power (1 + luck)^scale | 0.18% | 56.71% |
| Luck multiplies, power | 0.67% | 57.89% |
| Luck multiplies, linear | 1.42% | 58.92% |

Other roll patterns are tested in the limits section.

**What it would predict for the current lobby table** (no lure; model output, not measured):

| Total luck | Grey Fish | Golden Cod | All charms | Page | Dark Key | Golden Tooth |
|---|---|---|---|---|---|---|
| 0% | 26.7% | 0.267% | 10.0% | 5.0% | 1.5% | 0.50% |
| 125% | 23.2% | 0.232% | 14.1% | 9.8% | 2.9% | 0.98% |
| 580% | 15.7% | 0.157% | 23.0% | 20.0% | 6.0% | 2.00% |

### Gaps
- Unknown: whether luck shifts odds inside a pool (Grey to Cyan Fish, Common to Ultimate Charm), and the scales for Lost Islands items.
- **Test the rule:** Classic Pole against White Raven, both with no bait, outside pools, with the same timing result. The model predicts fish + starfish + boots falling from 83% to 72% (about 230 casts each) and Pages rising from 5.0% to 9.8% (about 470 casts each). Sample sizes are for 80% power at the 5% level.

## What limits does luck have?

### Takeaway
No developer-chosen luck cap is published, so a cap is **unknown**. Luau itself does not impose a useful one. The natural limit is mathematical: when weights are renormalised, each extra point of luck helps less and every item has a ceiling. The clearest developer-chosen limit is the daily drop in Wish chances.

### Cited Findings
**1. Platform and language limits** (official Roblox documentation, read from its source repository because create.roblox.com returned a 502 error)
- `math.random()` returns a real number from 0 up to but not including 1. `math.random(m)` returns a whole number from 1 to m, and `math.random(m, n)` one from m to n. It uses a 32-bit PCG generator — [Roblox docs: math](https://github.com/Roblox/creator-docs/blob/main/content/en-us/reference/engine/libraries/math.yaml)
- `Random:NextInteger(min, max)` includes both ends and truncates fractional arguments to whole numbers. `Random:NextNumber()` returns a real number from 0 to 1 — [Roblox docs: Random](https://github.com/Roblox/creator-docs/blob/main/content/en-us/reference/engine/datatypes/Random.yaml)
- Luau numbers are 64-bit doubles: about 15 digits of precision, up to about 1.7 x 10^308 — [Roblox docs: Numbers](https://github.com/Roblox/creator-docs/blob/main/content/en-us/luau/numbers.md)

**2. Limits stated for this game**
- Wish chance per catch falls through the day: 1 in 150, 250, 500, then 750 (wiki-stated). The page's "soft-cap" wording is its own — [Miraheze Wishes](https://pixelblade.wiki/wiki/Wishes)
- Boss wish chance falls through the day to 10% Normal and 15% Heroic at 11+ — [Fandom Wishes](https://pixelblade.fandom.com/wiki/Wishes)
- "25.01% CAP" appears on the Page showcase. It is the calculated best for that setup, not a stated limit on luck — [Miraheze Fishing](https://pixelblade.wiki/wiki/Fishing)

### Inferences
**Platform limits: real, but far from any luck value in this game**
- A whole-number roll of 1 to 100 can only express whole percentages, so it cannot produce 0.267%. A 1 to 1,000 roll cannot either (0.267% is 2.67 in 1,000).
- A fractional roll, or a whole-number roll over a larger range, handles it easily. Golden Cod is about 1 in 375 and Wish in a Jar 1 in 961.
- The listed odds (0.267%, 0.104%) therefore rule out a single 1 to 100 roll, but do not reveal which function the game calls.
- Precision only matters around one part in billions or smaller. The language gives no reason for luck to stop at, say, 500%.
- One trap: `NextInteger` truncates. A script that passed it a fractional luck-adjusted range would make small luck bonuses do nothing. No evidence that Pixel Blade does this.

**Mathematical limits of common Roblox loot patterns, tested on the published odds**

The pattern descriptions are general programming knowledge. They were run on the same six setups, with 1 + luck as the multiplier and no fitted scales, so the comparison favours the fitted row.

| Pattern | Natural limit as luck grows | Page (25.01%) | Charm (23.32%) | Key (7.67%) | Typical error |
|---|---|---|---|---|---|
| Weights x luck, renormalised, fitted scales | Boosted items approach fixed ceilings; unboosted fall towards 0% | 25.01 | 23.32 | 7.67 | 0.04% |
| Same, every rare item at scale 1 | Same behaviour | 21.90 | 34.21 | 6.71 | 22% |
| Best of (1 + luck) rolls | Rarest item approaches 100%, all others 0% | 29.88 | 30.98 | 12.83 | 48% |
| Rare-first checks, chance x (1 + luck) | A check reaches 100% and blocks everything below it | 36.87 | 40.11 | 13.70 | 64% |
| Roll divided by (1 + luck) | Common items vanish outright, then lesser rares | 49.78 | 42.30 | 13.96 | 79% |

- Only the renormalised-weight pattern matches. As before, this tests one site's calculator, not the live game.

**Ceilings the fitted model implies for the current lobby table** (model output, not measured)

| Total luck | Page, no lure | Page, double lure | Dark Key, double lure | Golden Tooth, double lure | Fish + starfish + boot, no lure |
|---|---|---|---|---|---|
| 0% | 5.0% | 7.3% | 2.2% | 0.75% | 83.0% |
| 230% | 12.9% | 18.2% | 5.7% | 1.9% | 65.1% |
| 580% | 20.0% | 27.3% | 8.8% | 3.0% | 48.9% |
| 665% (highest published total) | 21.3% | 28.9% | 9.3% | 3.2% | 46.2% |
| 2,000% | 30.9% | 40.1% | 13.3% | 4.6% | 24.4% |
| Unlimited | 41.7% | 51.7% | 17.6% | 6.1% | 0% |

- The gain shrinks: the first 230 points of luck add 7.9 points to Page, while going from 230% to 580% adds 7.1.
- Even with unlimited luck and a double lure, a Golden Tooth could not pass about 6%. That is a ceiling, not a cap anyone set.
- Fish have no guaranteed minimum in this model, but at real luck levels they stay above 45%.
- Wishes: if "multiplies" means x (1 + luck), 665% luck turns 1 in 150 into about 5.1%. A 100% chance would need 14,900% luck.

**Developer-chosen caps: unknown**
- The site's odds use luck up to 5.80 with no cap. If it copied the game's rule correctly, any total cap is above 580%. This is weak evidence.
- No per-source cap, minimum common chance or bad-luck protection for fishing was found on any page.

### Gaps
- **Test for a total cap:** in red pools, compare Classic Pole + no bait (350% luck) with White Raven + Magic Eyeballs (600%). The model predicts fish + starfish + boots at about 58% and 46%. Identical results would point to a cap at or below 350%. About 260 casts each.
- **Test for a pole + bait cap, no pool needed:** White Raven + no bait (125%) against White Raven + Magic Eyeballs (250%). Predicted 72% and 62%, about 330 casts each.

## What luck level do the listed base chances assume, and do they sum to 100%?

### Takeaway
They are the raw weights, so they represent 0% luck (inferred; the page never states it). As printed, the lobby table sums to 97.37% because Super Charm and Ultimate Charm are missing. The Lost Islands table is complete.

### Cited Findings
- Current lobby table: Grey 26.7, Blue 13.4, Cyan 2.67, Golden Cod 0.267, Brown Starfish 12.5, Blue 6.25, Purple 1.25, Boot 20, Charm 7.33, Page 5, Key 1.5, Tooth 0.5 — [Fandom Void Fishing](https://pixelblade.fandom.com/wiki/Void_Fishing)
- Original pools, April 2026: Fish 40, Starfish 20, Boot 20, Charm 10, Page 5, Chest 3, Key 1.5, Tooth 0.5. Within pools, fish 1 : 0.5 : 0.1 : 0.01, starfish 1 : 0.5 : 0.1, charm / super / ultimate 1 : 0.265 : 0.1 — [Fandom revision 5541, 2026-04-28](https://pixelblade.fandom.com/wiki/Void_Fishing?oldid=5541)
- The table changed from 24.84% to 26.7% Grey Fish and from 10% to 7.33% Charm in early December 2026 — [Fandom revision 6956, 2026-12-03](https://pixelblade.fandom.com/wiki/Void_Fishing?oldid=6956)

### Inferences
- **Lobby sum:** 97.37%. Charm 7.33% is only the plain-charm share: 10 x 200/273 = 7.326. The missing rows are Super Charm 10 x 53/273 = 1.94% and Ultimate Charm 10 x 20/273 = 0.73%. Adding them gives 100%.
- **Fish pool is now 43, not 40:** 43 x 100/161 = 26.71% Grey and 43 x 1/161 = 0.267% Golden Cod. The extra 3 equals the old Chest pool, so chests seem to have left the lobby table. That makes the Dark Flesh Pole's chest lure doubtful there.
- **Lost Islands sum:** 99.97%, which is rounding. Every row matches raw weights totalling 96.1: fish 23, spiritfish 20 (split 1 : 0.2), starfish 20, boot 15, charms 10 (200 : 53 : 20 : 10 for plain, Super, Ultimate, Relic), page 5, key 1.5, Enchanter's Stone 1, tooth 0.5, Wish in a Jar 0.1. Examples: 15/96.1 = 15.6% and 0.1/96.1 = 0.104%.
- Clean raw weights would not survive a luck bonus, so both tables are at 0% luck.
- Fandom's Charm Drops tab matches the 10% pool, so "??% global rate" can read 10% at 0% luck.
- Miraheze still lists the old 24.84% table, so its peak odds predate the current pools and need recalculating.

### Gaps
- No official odds disclosure for fishing was found. The Roblox page text gives no drop rates.

## Pity, diminishing returns, guaranteed drops and published odds

### Takeaway
Wish pulls have a guarantee, currently stated as every 31. Wishes earned from bosses and from fishing both get rarer through the day. No pity is documented for fishing, chests, class dice or rings.

### Cited Findings
**Opening Wishes**
- 4% Vaulted per wish; guaranteed every 31 — [Fandom Wishes](https://pixelblade.fandom.com/wiki/Wishes)
- Current table: Vaulted 4.0, Legendary 7.1, Epic 28.6, Rare 32.6, Common 27.7 (sums to 100). Pity resets when a Vaulted drops — [Miraheze Wishes](https://pixelblade.wiki/wiki/Wishes)
- **Outdated:** guarantee every 25 wishes, with Vaulted 4% (Black Star event) or 5% (Void Set) — [Fandom Limited event](https://pixelblade.fandom.com/wiki/Limited_event). pixel-blade.wiki still repeats 25 and 5%.

**Earning Wishes from the final boss, per day** — [Fandom Wishes](https://pixelblade.fandom.com/wiki/Wishes)

| Wishes collected today | Normal | Heroic and Nightmare |
|---|---|---|
| 1st | 100% | 100% |
| 2-5 | 50% | 75% |
| 6-10 | 25% | 37.5% |
| 11+ | 10% | 15% |

The page says these rates rest on previous patterns. Its Nightmare column conflicts with its own text calling Nightmare odds unknown.

**Hooking Wishes while fishing** (base, before luck; wiki-stated by one source) — [Miraheze Wishes](https://pixelblade.wiki/wiki/Wishes)

| Earned today | Base chance per catch |
|---|---|
| 0+ | 1 in 150 (0.67%) |
| 2+ | 1 in 250 (0.40%) |
| 11+ | 1 in 500 (0.20%) |
| 21+ | 1 in 750 (0.13%) |

**Class dice** — [Fandom Classes](https://pixelblade.fandom.com/wiki/Classes)
- 26 / 19 / 18 / 15 / 11 / 7 / 3 / 0.4 / 0.3 / 0.3%, which sums to 100%. No pity mentioned.
- Miraheze gives 0.5 / 0.5 / 0.3% for the top three, which sums to 100.3%, so Fandom's set is more consistent — [Miraheze Classes](https://pixelblade.wiki/wiki/Classes)

**Rings and raids**
- Normal ring: 40 Common / 38 Rare / 15 Epic / 7 Legendary. Super ring: 33% Legendary, otherwise Epic. Drop rate 10% per wave past 10; Super 7.5% past 30 and 15% past 50 — [Fandom Rings](https://pixelblade.fandom.com/wiki/Rings)
- Guaranteed chest every 5th wave and Legendary Chest every 20 waves — [Fandom Raids](https://pixelblade.fandom.com/wiki/Raids)

**Chests** (Rare / Epic / Legendary; full list at the first link)
- Daily: 66.7 / 1.3 / 0.4%. Electric: 100 / 40 / 6.7%. Godly I: 100 / 30.8 / 2.0%. Royal I: 25 / 2 / 0.3%. Wooden I: 20 / 0.8 / 0.1% — [Fandom Template:Chest](https://pixelblade.fandom.com/wiki/Template:Chest); non-daily values also in the [community spreadsheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- World 4 Ominous Chest: 57.04 / 38 / 4.96% — [Fandom Ominous Chest](https://pixelblade.fandom.com/wiki/Ominous_Chest). Template:Chest gives 56.98 / 38 / 5.02%.
- Dark Key chest: 66.66% for three Epics or 33.33% for one Legendary — [Fandom FAQ](https://pixelblade.fandom.com/wiki/FAQ)

### Inferences
- **Chest percentages look like rolls made in order, best rarity first.** "Rare 100%, Epic 30.8%, Legendary 2%" cannot be shares of one total. Rolling Legendary, then Epic on what is left, gives 2.0 / 30.2 / 67.8%, matching the wiki's Raven Chest I (2.00 / 30.15 / 67.85%). Sandy Chest I matches too. The wiki mixes both formats without saying so.
- **Fossil Chest I looks wrong on Fandom.** It lists Rare 97.67%, but the spreadsheet gives a 25% Rare roll. That would make Rare about 24.4% and Common about 73.3%.
- **"Average 252 wishes to max the set" is plausible.** With 4% and a guarantee on the 31st, one Vaulted takes about 17.9 wishes on average, so 252 buys 14 copies. The "worst case 420" is 14 x 30, not 14 x 31 = 434. Miraheze says a full set needs 16 pieces, so these totals need rechecking.

### Gaps
- Unknown: whether "Your luck multiplies it" means x luck or x (1 + luck), and whether it uses the same additive total. At a 0.67% base, a test needs thousands of catches, so asking the developers is more realistic.
- Unknown: whether wish pity carries over between events. Only pixel-blade.wiki claims it.

## Access problems and search coverage

### Takeaway
No developer statement of the luck formula or of a cap was found, and some likely places for one could not be read.

### Cited Findings
- The [community spreadsheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/) has 20 tabs. A keyword search found nothing on luck or fishing and one log entry on wish drops: Heroic World 2's claimed 75% rate was suspected bugged around version 1.3.0.

### Inferences
- The best next step is asking the developers four things: is it weight x (1 + luck x scale), do all sources add, what are the scales, and is total luck capped.

### Gaps
- YouTube redirected to a bot check, so [Infer's rod tier list video](https://www.youtube.com/watch?v=S1I69_UAkEI) was not viewed.
- [rosenberryrooms.com](https://rosenberryrooms.com/pixel-blade-official-wiki-trello-discord-links) returned 403.
- Discord and Trello were not checked. Web searches returned no relevant Reddit or DevForum threads.
