# Pixel Blade's crit formula needs correcting

**The planner should stop using `damage x attack speed x (1 + crit chance)`.** That formula assumes a critical hit deals 2x, and the evidence points to 1.5x, so the crit term should be `1 + 0.5 x crit chance`. The present version overstates a 90%-crit weapon by 31%. Attack speeds can now be listed for 70 weapons, from 0.7 to 1.7, but the number behaves like an animation multiplier rather than swings per second. Use it to compare weapons of the same type, not to print a "DPS" across types. Most other bonuses have known sizes but no confirmed stacking rule. The two partial exceptions are ring Damage, which is taken from the weapon's Tier 1 damage, and max-health penalties, which one wiki says add together and stop at 1 HP. Luck as documented is fishing luck: its sources appear to add, and the published odds fit a weighted table in which each extra point helps less. No developer has published a luck cap or a damage formula in any source reached. The game's Discord, where official notes are posted, was not checked.

Every claim below carries one of these labels:

| Label | Meaning |
|---|---|
| **Developer-stated** | Patch notes or Roblox listing text, often copied by a wiki |
| **Wiki-stated** | A community wiki says it and shows no test |
| **Player-tested** | A named player recorded numbers |
| **Inferred** | Arithmetic or reasoning done for this report |
| **Unknown** | Nothing usable was found |

"Fandom" means pixelblade.fandom.com. "Miraheze" means pixelblade.wiki, a separate community wiki. "The Kennot sheet" is a fan spreadsheet of 2025 tests that stops around version 1.6.1, before books, classes and mythicals. The live build is 2.6.0 on the [Roblox listing](https://games.roblox.com/v1/games?universeIds=6161049307), while [Fandom](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki) already shows 2.6.1 notes.

## What is safe to publish, and what is not

| Topic | Use it how? | Basis |
|---|---|---|
| Attack speed by tier | Publish, with the source shown | Wiki-stated; two wikis agree on 80% of shared values |
| 1.5x crits | Calculate with it, marked "community figure" | Player-tested (2025) and wiki-stated (2026) |
| Book, class and potion sizes | Publish as listed | Wiki-stated |
| Bleed percentages by stack | Publish, marked "origin not given" | Wiki-stated |
| Ring Damage uses Tier 1 damage | Calculate with it, marked "2025 rule" | Player-tested (2025) and wiki-stated |
| Max-health penalties add, floor of 1 HP | Show as a warning, not an exact HP figure | Wiki-stated |
| Fishing odds with luck | Label "model estimate" | Inferred from one site's calculated odds |
| One "DPS" ranking across weapon types | **Do not publish** | Meaning of the speed stat is unknown |
| Book + ring + potion + class damage together | **Do not calculate** | Unknown |
| Mythical slot effect | **Do not guess** | Unknown |
| Any luck, crit, speed or cooldown cap | Write "none documented" | Unknown |

## Speed numbers exist for 70 weapons, but they are not swings per second

The full tier-by-tier table is at the end of this report. **Fandom gives numbers for only 34 weapons.** Miraheze's weapon pages list a speed for each tier, and reading all 72 of them while writing this report gave numbers for 70. Divinity and Wooden Sword have none on either wiki, and no source was found for Dev Blade.

The lowest value is [Tomb Hammer](https://pixelblade.wiki/wiki/Tomb_Hammer) at 0.7 and the highest is [Ink Gauntlets](https://pixelblade.wiki/wiki/Ink_Gauntlets) at 1.7. The two wikis can be compared on 34 weapons and 198 tier values. They match on 158, and nearly all the rest differ by 0.1 or 0.2. The Fandom values are partly worked out from "speed increase A -> B" upgrade text, so a missed line there would explain many of the gaps. The table uses Miraheze and marks the disputes.

**Four Fandom pages put top-tier stats in the Tier 1 row.** This settles the doubt about Celestial Dragon Armor and Bow Of Luna, and adds two more items. In each case Miraheze lists the same figures as Tier 6:

| Item | Fandom "Tier 1" | Miraheze Tier 1 | Miraheze Tier 6 |
|---|---|---|---|
| Celestial Dragon Armor ([F](https://pixelblade.fandom.com/wiki/Celestial_Dragon_Armor), [M](https://pixelblade.wiki/wiki/Celestial_Dragon)) | 5410 HP, 243 energy | 2739 HP, 187 energy | 5410 HP, 243 energy |
| Bow Of Luna ([F](https://pixelblade.fandom.com/wiki/Bow_Of_Luna), [M](https://pixelblade.wiki/wiki/Bow_of_Luna)) | 26,757.5 damage, speed 1.3 | 6,230 damage, speed 1.0 | 26,757.5 damage, speed 1.3 |
| Viper Fangs ([F](https://pixelblade.fandom.com/wiki/Viper_Fangs), [M](https://pixelblade.wiki/wiki/Viper_Fangs)) | 4,950.3 damage, speed 1.6 | 1,154.1 damage, speed 1.2 | 4,950.3 damage, speed 1.6 |
| Serpent Armor ([F](https://pixelblade.fandom.com/wiki/Serpent_Armor), [M](https://pixelblade.wiki/wiki/Serpent_Armor)) | 3812 HP | 1930 HP | 3812 HP |

**No source defines what the speed number measures.** Three facts point to a multiplier on each weapon type's own animation (inferred). Fandom labels [Volt](https://pixelblade.fandom.com/wiki/Volt) "Fast" at 0.9 and [Cursed Guillotine](https://pixelblade.fandom.com/wiki/Cursed_Guillotine) "Slow" at 1.1 and above. One book is described as better on weapons [with an attack speed greater than 1](https://pixelblade.fandom.com/wiki/Books), as if 1 were normal. And in the [Kennot sheet's](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit?gid=522112672) 10-second dummy tests, most swords landed about 18 hits and most greatswords 11.

Cactus Sword and Crusher make the problem concrete. Both are listed at 1.0 at Tier 1 today, yet they scored 18 and 11 hits in 2025. If that still holds, the sword lands about 60% more hits, and a speed-based "DPS" would miss it completely. The tests are old, include ability time and predate many changes, so this is a strong hint and not proof. Do not convert those counts into the speed stat.

Attack-speed buffs are documented one at a time, for example [+12.5% from Agility I](https://pixelblade.fandom.com/wiki/Shadow_Ring), with no extra from Agility II, and [+25% from Volt's Blue Streak](https://pixelblade.fandom.com/wiki/Volt). Whether they add or multiply is unknown.

## Crits deal 1.5x, and few damage bonuses have a known stacking rule

**Two sources give 1.5x.** The Kennot sheet's basic-attack formula uses [`1 + 0.5 x crit rate`](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit), built on 2025 dummy tests. Miraheze says crits raise [weapon damage and bleed by 1.5x](https://pixelblade.wiki/wiki/FAQ), with 400 becoming 600. They have different authors, but nothing rules out one borrowing from the other, and no raw hit log from version 2.0 or later was found. The familiar "double damage" is something else: a [COUNTER on a parried enemy](https://pixelblade.fandom.com/wiki/Combat).

The replacement for the planner is:

```
basic-attack index = damage x speed x (1 + 0.5 x min(crit chance, 1))
```

Call it an index, show it within one weapon type, and note that it leaves out elements, bleed, abilities and buffs. The `min` is a mathematical assumption: a normal chance roll cannot succeed more than always. Whether the game does anything with crit above 100% is unknown. The question is live, because [Volt](https://pixelblade.wiki/wiki/Volt) reaches 90% at Tier 5 and [Critical Boost](https://pixelblade.wiki/wiki/Getting_Started) can add 40 points.

| Crit chance | Current formula overstates by |
|---|---|
| 30% | 13% |
| 50% | 20% |
| 70% | 26% |
| 90% | 31% |

For Volt at Tier 5, the index drops from 29,846 to 22,777. Rankings can change, because high-crit weapons lose the most.

**Ring Damage is weaker than it looks.** Fandom says the bonus is calculated from the weapon's [damage at Tier 1](https://pixelblade.fandom.com/wiki/Rage_Ring) and does not raise elemental damage. The Kennot sheet found the same, and measured Vampire Axe's self-buff adding [about 46 damage at every level](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit), whatever its current damage. If the rule still holds, a 59.7% ring on a Tier 5 Volt adds about 1,746 damage, or 14.5% (inferred). Volt's own "+20%" has the same ambiguity: about 2,417 damage on current stats, or 585 on Tier 1 stats.

The other sources divide into separate extra hits, which can be added on top, and percentages whose place in the formula is unknown:

| Source | Stated effect | How it combines |
|---|---|---|
| Rage Spirits | [+6.5% per level for each spirit held](https://pixelblade.wiki/wiki/Getting_Started) | Extra hits, summed (player-tested at levels 1-2) |
| Smite book | [20% chance of 50% weapon damage](https://pixelblade.fandom.com/wiki/Books) | Extra hit |
| Paladin lightning | [15% chance, +50% weapon damage](https://pixelblade.fandom.com/wiki/Classes) | Extra hit |
| Overhead | [+20% per level in the air, -10% on the ground](https://pixelblade.fandom.com/wiki/Books) | Unknown |
| Berserk | [Up to +100% per level at low health](https://pixelblade.fandom.com/wiki/Books) | Unknown |
| Aerodynamic | [Grows with speed; no number given](https://pixelblade.fandom.com/wiki/Books) | Unknown |
| Reaper parry perk | [25% chance of +15% damage for 3s](https://pixelblade.fandom.com/wiki/Classes) | Unknown |
| Dragon Flask, Godly Potion | [+20% for 8s, +35% for 20s](https://pixelblade.wiki/wiki/Getting_Started) | Unknown |

Abilities deal current-tier damage times a listed multiplier times the number of hits, and [only some can crit](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit) (player-tested, 2025). Do not multiply them by attack speed. Avoid the full formula published by [Pixel Blade Nexus](https://easegame-pixel-blade-template-3.pages.dev/en/guides/critical-strike-damage-mechanics): it cites no test, contradicts itself and names items missing from the wikis' lists.

## Penalties appear to add, and element stacks stop paying off at 10

**For max health, there is a stated rule.** One of the research notes behind this report called it unknown, but Fandom's Weapons page tells players to keep the [sum of max-health modifiers above -100%](https://pixelblade.fandom.com/wiki/Weapons) or they will sit at 1 HP. Miraheze also says the Greed and Aerodynamic [drawbacks stack](https://pixelblade.wiki/wiki/Getting_Started). Neither shows a test, and Fandom's sum leaves out rings and Health Boost. The two possible rules give very different builds:

| Combination | Health left if added (wiki-stated rule) | Health left if multiplied |
|---|---|---|
| Greed II + Aerodynamic II | **20%** | **36%** |
| Reaper + Aerodynamic IV | 0%, so 1 HP | 16% |
| Greed III + Aerodynamic IV | -40%, so 1 HP | 8% |

Levels of one book clearly add: Aerodynamic IV is written as [-80%](https://pixelblade.fandom.com/wiki/Meta_Builds). For speed, cooldown, dodge and damage reduction, no rule for combining different sources was found. The Speed book's "-10% crit damage per level" is also ambiguous. At level III a 1.5x crit could become 1.2x, 1.35x or 1.05x.

The main trade-offs, all wiki-stated on Fandom's [Books](https://pixelblade.fandom.com/wiki/Books) and [Classes](https://pixelblade.fandom.com/wiki/Classes) pages:

| Item | Gain per level | Cost per level | Max level |
|---|---|---|---|
| Speed | +15% speed | -10% crit damage | 3 |
| Greed | +1 loot roll | -20% health | 3 |
| Aerodynamic | More damage with speed | -20% health | 4 |
| Overhead | +20% damage airborne | -10% grounded | 4 |
| Berserk | Up to +100% damage | +15% ability cooldown | 2 |
| Resistance | 15% shield | +20% dash recharge time | 4 |
| Magnet | +100% spirit range | -20% campfire healing | 3 |
| Ability Strength | +10% ability damage | +6% cooldown | 3 |
| Wind Gust | Pulls in basic enemies | -15% base damage | 2 |
| Cripple | Parry deals 25% weapon damage | +10% damage taken | 3 |
| Smite | Lightning chance | -10% speed | 1 |
| DPS classes | +10% spirit healing | -10% health (Reaper -20%) | – |
| Tank classes | +15% health | -5% speed ([Miraheze](https://pixelblade.wiki/wiki/Classes) says -10%) | – |
| Healer classes | +15% energy, -15% cooldowns | None listed (Mage takes 15% more) | – |

**Bleed has a published formula.** Fandom does not explain it, which is why one research note called it unknown. Miraheze gives [`0.8 x weapon damage x (1 - 0.75^stacks)`](https://pixelblade.wiki/wiki/Getting_Started): 20%, 35%, 46%, 55% and 61% extra for one to five stacks. Its [mechanics page](https://pixelblade.wiki/wiki/Misc) adds that bleed raises each hit instead of ticking, helps the whole party and stops growing at 10 stacks, or 75.5%. The often-quoted 80% is a limit the formula approaches but never reaches.

The same page gives element rules that look exact:

| Effect | Tick | Damage per stack | Extra effect at 10 stacks | Loses a stack every |
|---|---|---|---|---|
| Flame | 1.0s | 5% of weapon damage | None | 3s |
| Poison | 1.33s | 5% | Enemy deals 54% less | 4s |
| Frost | 1.66s | 5% | 75% slower movement, 30% slower attacks | 5s |
| Bleed | None | – | +75.5% damage per hit | 6s |

**Treat these numbers as unverified.** They are written like game code (`math.min(stacks, 10)`), but the page names no source, test or game file, and its [edit history](https://pixelblade.wiki/wiki/Misc?action=history) does not explain them. The bleed box on the [FAQ](https://pixelblade.wiki/wiki/FAQ) is headed "official" with no developer link. The wiki also disagrees with itself: its [guide](https://pixelblade.wiki/wiki/Getting_Started) says each poison tick cuts enemy damage by 10%, not 5.4% per stack. The 2025 sheet measured flame at 6.7% per tick, though a rebalance could explain that.

## The rest of the rules: solid in outline, thin on timings

**Equipment limits are only partly known.** Miraheze says [up to six enchantments merge into one book](https://pixelblade.wiki/wiki/Getting_Started), and that weapon and armor enchantments cannot share one. Fandom describes a [single box](https://pixelblade.fandom.com/wiki/FAQ) on each item. Together these suggest one book, holding up to six effects, on the weapon and another on the armor (inferred). No page gives the number of rings.

| Slot | Best current answer | Status |
|---|---|---|
| Weapon, armor | 1 each | Inferred |
| Book | 1 per weapon and 1 per armor, up to 6 enchantments each | Limit of 6 wiki-stated; one per item inferred |
| Rings | – | Unknown |
| Potions | [2 from level 30](https://pixelblade.fandom.com/wiki/Levels), [3 as Alchemist](https://pixelblade.fandom.com/wiki/Classes) | Wiki-stated |
| Class | [1 active, 3 stored](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history) | Developer-stated |
| Mythical | At least 1; effect not described | Unknown |

The only text found on the mythical slot is that mythical gear [needs one to equip and stops at Tier 5](https://pixelblade.fandom.com/wiki/Template:UpgradeRequirements). Whether the slot grants stats, a passive, an ability or all three is unknown, so the planner should not add anything for it yet.

**Defence.** Health does [not regenerate](https://pixelblade.wiki/wiki/Getting_Started). Ground dashes have [invincibility frames and air dashes do not](https://pixelblade.fandom.com/wiki/Combat). A successful parry makes the enemy take 2x damage. Only scythes, swords and greatswords can parry, since [version 2.2.0 removed it from dual blades](https://pixelblade.wiki/wiki/Patch_Notes) (developer-stated). The parry window, dash recharge and invincibility length are unknown. The wikis conflict on spirits: Fandom says [any spirit can block part of a hit](https://pixelblade.fandom.com/wiki/Spirits), Miraheze says [only boss spirits do](https://pixelblade.wiki/wiki/Getting_Started).

**Energy and cooldowns.** One energy bar pays for dashes, abilities and lunges. Most listed abilities cost 10 to 40. Recovery's cooldown cut is [10/20/30/40%](https://pixelblade.wiki/wiki/Getting_Started) on Miraheze but [about 66% at maximum](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit) in the 2025 sheet. Prefer the newer figure and mark it unverified.

**Difficulty and progress.** Heroic and Nightmare raise enemy health and damage, and [Nightmare adds armor](https://pixelblade.fandom.com/wiki/Enemies), but no multipliers are published. Bleed, elements and Rage Spirits are reported to [bypass armor](https://pixelblade.wiki/wiki/FAQ). Campaign enemies gain [health, not damage, with more players](https://pixelblade.fandom.com/wiki/FAQ). Player level gives [no stats](https://pixelblade.fandom.com/wiki/Levels), and companions are [cosmetic](https://pixelblade.fandom.com/wiki/Companions). Upgrade costs are [per tier, not running totals](https://pixelblade.fandom.com/wiki/Template:UpgradeRequirements) (wiki-stated). Potion values need a check, because Fandom lists a [20% heal and three uses](https://pixelblade.fandom.com/wiki/Potions) and Miraheze lists [12% and unlimited uses on a cooldown](https://pixelblade.wiki/wiki/Items).

## Luck adds up, then runs into diminishing returns

**Every published luck number belongs to fishing.** Luck is also said to multiply the [chance of hooking a Wish](https://pixelblade.wiki/wiki/Wishes) while fishing. Nothing links it to chests, dungeon drops, class dice or rings. Greed adds [extra loot rolls](https://pixelblade.fandom.com/wiki/Books), which is a different thing from luck.

| Source | Luck |
|---|---|
| [Pole](https://pixelblade.fandom.com/wiki/Template:Poles) | 0% (Classic) to 125% (White Raven); two newer poles unpublished |
| [Bait](https://pixelblade.fandom.com/wiki/Template:Baits) | 20% (Worms) to 140% (Angler Fish) |
| [Pool colour](https://pixelblade.wiki/wiki/Getting_Started) | 35 / 60 / 100 / 200 / 350% |
| [Timing](https://pixelblade.fandom.com/wiki/Void_Fishing) | Was -10 to +5%; now listed only as open ranges |
| [Golden Rain](https://pixelblade.fandom.com/wiki/Weathers) | +50%, started by admins only |

**Pole, bait and pool appear to add** (wiki-stated). Miraheze's own example is 105% + 125% + 350% = [+5.80](https://pixelblade.wiki/wiki/Fishing). Matching lures are separate and multiply the target's weight by 1.225 each. The highest published total is 665% including Golden Rain, if that adds too.

The rule below is **inferred**. It reproduces Miraheze's published odds to within rounding on five of six setups, including 25.01% for Pages:

```
weight = base weight x (1 + total luck x scale) x lure bonus
chance = weight / sum of all weights
```

The scale is 0 for fish, starfish and boots, 0.5 for charms and 1 for pages, keys and golden teeth. Three cautions apply. The odds come from one site's calculator, not logged catches. The fit has only one spare check, and that one misses by 0.06 points. And the site's `luck_scale` wording reads like a game variable with no stated origin. This shows how the site did its sums, not how the game does.

### Three kinds of limit that should not be mixed up

**Platform limits are real but irrelevant here.** Luau numbers hold [about 15 digits and reach about 1.7 x 10^308](https://create.roblox.com/docs/luau/numbers), so the language gives no reason for luck to stop at 500% or 5,000%. `math.random()` returns [a value from 0 up to 1](https://create.roblox.com/docs/reference/engine/libraries/math), and whole-number rolls are as fine as the range chosen. A Golden Cod at 0.267% could not come from a single 1-to-100 roll, but a decimal or larger roll handles it easily. Which call the game uses is unknown.

**Mathematical limits are what bite.** No chance can pass 100%, and in a weighted table every boosted item has a ceiling, because the other rare items grow too. Under the inferred model, for the current [lobby table](https://pixelblade.fandom.com/wiki/Void_Fishing):

| Total luck | Page, no lure | Page, double lure | Golden Tooth, double lure | Fish + starfish + boot, no lure |
|---|---|---|---|---|
| 0% | 5.0% | 7.3% | 0.75% | 83.0% |
| 230% | 12.9% | 18.2% | 1.9% | 65.1% |
| 580% | 20.0% | 27.3% | 3.0% | 48.9% |
| 665% | 21.3% | 28.9% | 3.2% | 46.2% |
| Unlimited | 41.7% | 51.7% | 6.1% | 0% |

So luck lowers the odds of plain fish, and a Classic Pole is [the better choice for The Golden Cod](https://pixelblade.fandom.com/wiki/Tierlists).

**Developer-chosen limits are few, and none is a stated luck cap.** The documented ones each apply to a single system:

| Limit | Value | Label |
|---|---|---|
| Wish chance per catch | [Falls from 1 in 150 to 1 in 750 through the day](https://pixelblade.wiki/wiki/Wishes) | Wiki-stated |
| Vaulted wish guarantee | [Every 31 wishes](https://pixelblade.fandom.com/wiki/Wishes) | Wiki-stated |
| Banner upgrades | [Level 4](https://pixelblade.wiki/wiki/Getting_Started) | Wiki-stated |
| Serpent Armor attack speed | [25%](https://pixelblade.fandom.com/wiki/Serpent_Armor) | Wiki-stated |
| Ring quality | [118](https://pixelblade.fandom.com/wiki/Rings) | Wiki-stated |

The "25.01% CAP" shown on Miraheze's fishing page is the best result for one setup, not a cap on luck.

The Fandom base chances represent 0% luck (inferred). They add up to 97.37% because Super Charm (about 1.94%) and Ultimate Charm (about 0.73%) are missing. Miraheze's peak odds use an older table, so recalculate them before reusing them.

## Eight tests that would settle the most, in order

| # | Test | How to read it |
|---|---|---|
| 1 | **Crit multiplier.** Lobby dummy, no ring, book, class bonus or element. Record 20 or more hits and divide the high number by the low one. | 1.5 confirms the new formula; 2.0 restores the old one |
| 2 | **Two penalties.** Note max HP with nothing, Greed II, Aerodynamic II, then both. | About 20% left means they add; about 36% means they multiply |
| 3 | **Equip limits.** Fill the ring panel in the Forgery. Try a second book on one weapon, then merge past six enchantments. | The point where the game refuses is the limit |
| 4 | **Mythical slot.** Screenshot HP, speed, energy, damage, passives and abilities. Fill the slot and compare. Repeat with a mythical weapon and armor. | Shows what it grants, and whether there is one slot or several |
| 5 | **Meaning of attack speed.** Count basic hits for 30 seconds with a 1.0 sword and a 1.0 greatsword, then one weapon before and after a speed upgrade. | Different counts at 1.0 mean cross-type DPS needs a pace figure per type |
| 6 | **Ring Damage basis.** Compare non-crit hits with and without the ring on two tiers of one weapon. | The same gain in points confirms the Tier 1 rule |
| 7 | **Two damage bonuses.** Record a plain hit (N), ring only (R), Dragon Flask only (P), and both (B). | B = R + P - N means they add; B = R x P / N means they multiply |
| 8 | **Luck.** No bait, no pool, same timing: Classic Pole against White Raven, about 230 casts each, counting fish, starfish and boots. | The model predicts a fall from 83% to 72% |

Tests 1 to 4 need minutes, not hours, and unblock most of the planner.

## Conclusion

The planner's biggest weakness is mixing solid inputs with an unproven way of combining them. Item stats, book costs and speeds are good enough to show today. The honest design is to list each bonus on its own line, calculate only the basic-attack index, and leave the total blank until tests 6 and 7 are done. Storing a source, date and label beside each number would also have caught the four Tier 1 errors, since two disagreeing sources would have sat side by side.

The apparent precision of a formula is a poor guide to its reliability here. The code-like element and luck rules are the most exact claims available and among the least traceable. Asking the developers directly for the luck formula and the crit multiplier would be worth more than another round of web research.

## Attack speed by weapon and tier

Values come from Miraheze, one page per weapon, read on 2026-12-29; most pages were last edited between September and November 2026. An asterisk marks a tier where Fandom gives a different number. "?" means the page leaves it blank, and "–" means the tier does not exist.

| Weapon | Type | T1 | T2 | T3 | T4 | T5 | T6 | T7 | T8 | T9 |
|---|---|---|---|---|---|---|---|---|---|---|
| [Blood Moon](https://pixelblade.wiki/wiki/Blood_Moon) | Sword | 1.0 | 1.0 | 1.0 | 1.2* | 1.2 | 1.3* | – | – | – |
| [Cactus Sword](https://pixelblade.wiki/wiki/Cactus_Sword) | Sword | 1.0 | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 |
| [Dead Stick](https://pixelblade.wiki/wiki/Dead_Stick) | Sword | 1.0 | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 |
| [Echo Of The Slain](https://pixelblade.wiki/wiki/Echo_Of_The_Slain) | Sword | 1.1 | 1.1 | 1.1 | 1.2 | 1.2 | 1.2 | 1.3 | – | – |
| [Excalibur](https://pixelblade.wiki/wiki/Excalibur) | Sword | 1.1 | 1.2 | 1.2 | 1.3 | 1.4 | 1.5 | – | – | – |
| [Fire Blade](https://pixelblade.wiki/wiki/Fire_Blade) | Sword | 1.0 | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | – |
| [Frost Blade](https://pixelblade.wiki/wiki/Frost_Blade) | Sword | 1.0 | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | – |
| [Ghost Katana](https://pixelblade.wiki/wiki/Ghost_Katana) | Sword | 1.1 | 1.1 | 1.2 | 1.3 | 1.4 | 1.4* | – | – | – |
| [Infested Blade](https://pixelblade.wiki/wiki/Infested_Blade) | Sword | 1.2 | 1.3 | 1.4 | 1.5 | 1.5 | 1.6 | – | – | – |
| [Nightmare Blade](https://pixelblade.wiki/wiki/Nightmare_Blade) | Sword | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.2 | – | – |
| [Ninja Blade](https://pixelblade.wiki/wiki/Ninja_Blade) | Sword | 1.1 | 1.1 | 1.1 | 1.2 | 1.2 | 1.2 | 1.3 | – | – |
| [Rapier](https://pixelblade.wiki/wiki/Rapier) | Sword | 1.0 | 1.0 | 1.0 | 1.1* | 1.1 | 1.1 | 1.1 | 1.2 | – |
| [Shadow Sword](https://pixelblade.wiki/wiki/Shadow_Sword) | Sword | 1.0 | 1.1 | 1.2 | 1.2 | 1.3 | 1.3 | – | – | – |
| [Shamshir](https://pixelblade.wiki/wiki/Shamshir) | Sword | 1.0 | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 |
| [Sinner](https://pixelblade.wiki/wiki/Sinner) | Sword | 1.2 | 1.2 | 1.2 | 1.2 | 1.2 | 1.3 | 1.3 | 1.3 | 1.3 |
| [Spirit Katana](https://pixelblade.wiki/wiki/Spirit_Katana) | Sword | 1.2 | 1.2 | 1.3 | 1.3 | 1.4 | 1.4 | 1.5 | – | – |
| [Steel Sword](https://pixelblade.wiki/wiki/Steel_Sword) | Sword | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 | ? | 1.2 | 1.2 |
| [Stellar](https://pixelblade.wiki/wiki/Stellar) | Sword | 1.1 | 1.1 | 1.2 | 1.3 | 1.3 | 1.4 | – | – | – |
| [The Golden Hand](https://pixelblade.wiki/wiki/The_Golden_Hand) | Sword | 1.1 | 1.1 | 1.2 | 1.3 | 1.3 | 1.4 | – | – | – |
| [Vertebral Sword](https://pixelblade.wiki/wiki/Vertebral_Sword) | Sword | 1.0 | 1.1* | ? | 1.2* | 1.1 | 1.1 | ? | ? | ? |
| [Volt](https://pixelblade.wiki/wiki/Volt) | Sword | 0.9 | 1.0 | 1.1 | 1.2 | 1.3 | – | – | – | – |
| [Wing Blade](https://pixelblade.wiki/wiki/Wing_Blade) | Sword | 1.2 | 1.2 | 1.3 | 1.3 | 1.4 | 1.4 | 1.4 | 1.5 | – |
| [Chained Daggers](https://pixelblade.wiki/wiki/Chained_Daggers) | Dual Blades | 1.2 | 1.2* | 1.3* | 1.3* | 1.4* | 1.4* | 1.5 | – | – |
| [Ink Gauntlets](https://pixelblade.wiki/wiki/Ink_Gauntlets) | Dual Blades | 1.2 | 1.3 | 1.5 | 1.6 | 1.7 | – | – | – | – |
| [Katars](https://pixelblade.wiki/wiki/Katars) | Dual Blades | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.2 | – |
| [Viper Fangs](https://pixelblade.wiki/wiki/Viper_Fangs) | Dual Blades | 1.2 | 1.3 | 1.4 | 1.5 | 1.6 | 1.6 | – | – | – |
| [Void Daggers](https://pixelblade.wiki/wiki/Void_Daggers) | Dual Blades | 1.0 | 1.0 | 1.1 | 1.1 | 1.2 | 1.2 | – | – | – |
| [DemonFang](https://pixelblade.wiki/wiki/DemonFang) | Spear | 1.0* | 1.0* | 1.0* | 1.2 | 1.2 | 1.3 | – | – | – |
| [Dragon Spear](https://pixelblade.wiki/wiki/Dragon_Spear) | Spear | 0.9 | 1.0 | 1.1 | 1.2 | 1.3 | – | – | – | – |
| [Eye Of Smite](https://pixelblade.wiki/wiki/Eye_Of_Smite) | Spear | 1.1 | 1.1 | 1.2* | 1.3* | 1.4* | 1.4 | – | – | – |
| [Ice Spear](https://pixelblade.wiki/wiki/Ice_Spear) | Spear | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.2 | – | – |
| [Naginata](https://pixelblade.wiki/wiki/Naginata) | Spear | 1.0 | 1.0 | 1.0 | 1.1* | 1.1 | 1.1 | 1.1 | 1.2 | – |
| [Scarlets Rose](https://pixelblade.wiki/wiki/Scarlets_Rose) | Spear | 1.1 | 1.1 | 1.1 | 1.2* | 1.2 | 1.2 | 1.3* | 1.3 | – |
| [Void Reaver](https://pixelblade.wiki/wiki/Void_Reaver) | Spear | 1.0 | 1.1 | 1.2 | 1.2 | 1.4 | 1.3 | – | – | – |
| [Water Staff](https://pixelblade.wiki/wiki/Water_Staff) | Spear | 1.0 | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | – |
| [Black Ice](https://pixelblade.wiki/wiki/Black_Ice) | Scythe | 1.0 | 1.0 | 1.1 | 1.1 | 1.2 | 1.3 | – | – | – |
| [Blood Sickle](https://pixelblade.wiki/wiki/Blood_Sickle) | Scythe | 1.1 | 1.1 | 1.1 | 1.1 | 1.2 | 1.2 | 1.2 | 1.3 | – |
| [Crystal Scythe](https://pixelblade.wiki/wiki/Crystal_Scythe) | Scythe | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.2 | – | – |
| [Dragon's Heart](https://pixelblade.wiki/wiki/Dragon%27s_Heart) | Scythe | 1.0 | 1.0 | 1.0 | 1.2 | 1.2 | 1.3 | – | – | – |
| [Flesh Scythe](https://pixelblade.wiki/wiki/Flesh_Scythe) | Scythe | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 |
| [Hellscape Scythe](https://pixelblade.wiki/wiki/Hellscape_Scythe) | Scythe | 0.8 | 0.8 | 0.8* | 0.9 | 0.9* | 1.0 | – | – | – |
| [Moon Sickle](https://pixelblade.wiki/wiki/Moon_Sickle) | Scythe | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.2 | – |
| [Phantom Scythe](https://pixelblade.wiki/wiki/Phantom_Scythe) | Scythe | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.2 | – | – |
| [Sandstorm](https://pixelblade.wiki/wiki/Sandstorm) | Scythe | 0.8 | 0.8 | 0.9 | 0.9 | 0.9 | 1.0 | 1.0 | – | – |
| [Shadow](https://pixelblade.wiki/wiki/Shadow) | Scythe | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.2 | 1.2 | – | – |
| [Solar](https://pixelblade.wiki/wiki/Solar) | Scythe | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.2 | – | – | – |
| [Wooden Scythe](https://pixelblade.wiki/wiki/Wooden_Scythe) | Scythe | 1.0 | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 |
| [Atlantis](https://pixelblade.wiki/wiki/Atlantis) | Greatsword | 0.8 | 0.8 | 0.8 | 0.9 | 1.0* | 1.1* | – | – | – |
| [Bat Axe](https://pixelblade.wiki/wiki/Bat_Axe) | Greatsword | 0.8 | 0.8 | 0.8 | 0.9 | 1.0* | 1.1* | – | – | – |
| [Black Star](https://pixelblade.wiki/wiki/Black_Star) | Greatsword | 1.0 | 1.1 | 1.2 | 1.2 | 1.3 | 1.3 | – | – | – |
| [Bone Blade](https://pixelblade.wiki/wiki/Bone_Blade) | Greatsword | 1.0 | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.2 | – |
| [Buster Blade](https://pixelblade.wiki/wiki/Buster_Blade) | Greatsword | 0.8 | 0.8 | 0.8 | 0.9 | 0.9 | 0.9 | 0.9 | – | – |
| [Chronos Blade](https://pixelblade.wiki/wiki/Chronos_Blade) | Greatsword | 1.0 | 1.1 | 1.1 | 1.2 | 1.2 | 1.3 | – | – | – |
| [Crusher](https://pixelblade.wiki/wiki/Crusher) | Greatsword | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.2 | 1.2 | 1.2 |
| [Cursed Guillotine](https://pixelblade.wiki/wiki/Cursed_Guillotine) | Greatsword | 1.1 | 1.1 | 1.1 | 1.2* | 1.2 | 1.2 | 1.3* | 1.3 | – |
| [Elden Blade](https://pixelblade.wiki/wiki/Elden_Blade) | Greatsword | 0.8 | 0.8 | 0.8 | 0.9 | 1.0 | 1.1 | – | – | – |
| [Forged Steel](https://pixelblade.wiki/wiki/Forged_Steel) | Greatsword | 1.1 | 1.1 | 1.1 | 1.2 | 1.2 | 1.2 | 1.3 | – | – |
| [Frostbite](https://pixelblade.wiki/wiki/Frostbite) | Greatsword | 1.0 | 1.0 | 1.0 | 1.1* | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 |
| [Imperialist](https://pixelblade.wiki/wiki/Imperialist) | Greatsword | 0.8 | 0.8 | 0.8 | 0.9 | 0.9 | 1.0 | – | – | – |
| [Longsword](https://pixelblade.wiki/wiki/Longsword) | Greatsword | 1.0 | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 | 1.1 |
| [Mace](https://pixelblade.wiki/wiki/Mace) | Greatsword | 1.0 | 1.0 | 1.1 | 1.1 | 1.1 | 1.2 | 1.2 | – | – |
| [Necromancer Blade](https://pixelblade.wiki/wiki/Necromancer_Blade) | Greatsword | 0.8 | 0.8 | 0.8 | 0.9 | 0.9 | 1.0 | – | – | – |
| [Pickle Blade](https://pixelblade.wiki/wiki/Pickle_Blade) | Greatsword | 1.0 | 1.1 | 1.2 | 1.2 | 1.3 | 1.3 | – | – | – |
| [Rifter](https://pixelblade.wiki/wiki/Rifter) | Greatsword | 1.1 | 1.1 | 1.2 | 1.3 | 1.3 | 1.4 | – | – | – |
| [Royalist](https://pixelblade.wiki/wiki/Royalist) | Greatsword | 0.8 | 0.8 | 0.9 | 0.9 | 0.9 | 0.9 | 0.9 | – | – |
| [Sky Watcher](https://pixelblade.wiki/wiki/Sky_Watcher) | Greatsword | 1.0 | 1.0 | 1.1 | 1.2* | 1.2* | 1.3* | – | – | – |
| [Titan](https://pixelblade.wiki/wiki/Titan) | Greatsword | 1.0 | 1.0 | 1.1* | 1.2* | 1.2* | 1.3* | – | – | – |
| [Tomb Hammer](https://pixelblade.wiki/wiki/Tomb_Hammer) | Greatsword | 0.7 | 0.7 | 0.8 | 0.8 | 0.8 | 0.8 | 0.8 | 0.9 | – |
| [Vampire Axe](https://pixelblade.wiki/wiki/Vampire_Axe) | Greatsword | 1.0 | 1.0 | 1.1* | 1.1 | 1.1 | 1.2* | 1.2 | – | – |
| [Bow of Luna](https://pixelblade.wiki/wiki/Bow_of_Luna) | Bow | 1.0 | 1.1 | 1.2 | 1.2 | 1.3 | 1.3 | – | – | – |

Entries to check in game first:

- **Vertebral Sword:** blank and out-of-order values, so do not rely on this row. [Fandom](https://pixelblade.fandom.com/wiki/Vertebral_Sword) has 1.0 rising to 1.1 at Tier 5.
- **Void Reaver:** drops from 1.4 to 1.3 at Tier 6, which looks like a typo.
- **Elden Blade:** its damage, crit and speed are identical to Atlantis, which may be a copying error.
- **DemonFang Tier 6:** [Fandom](https://pixelblade.fandom.com/wiki/DemonFang) repeats "1.1 -> 1.2" at Tiers 4 and 6. Miraheze's 1.3 suggests the second line should read "1.2 -> 1.3".
- **Viper Fangs and Bow of Luna:** ignore Fandom's "Tier 1" speeds of 1.6 and 1.3, which are Tier 6 values.
