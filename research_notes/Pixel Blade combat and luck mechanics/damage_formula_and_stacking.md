# Damage formula and damage-bonus stacking in PIXEL BLADE (Roblox)

Researched 2026-12-29. Live game version: 2.6.0, place updated 2026-12-28 — [Roblox games API](https://games.roblox.com/v1/games?universeIds=6161049307).

Evidence labels: **developer-stated**, **wiki-stated** (in-game or editor text copied to a wiki, no test shown), **player-tested** (numbers recorded by a named player), **inferred** (my arithmetic or reasoning), **unknown**.

Main sources:
- **Kennot sheet** — [Pixel Blade Info Sheets](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit). Fan-made; the author says everything was "tested / experienced by myself unless stated otherwise". Home tab last updated 2025-10-21, on hiatus since. Its game log covers versions 1.3.0 to 1.6.1, so it predates books, classes, guilds, Worlds 4-5, mythicals and the decimal tier/crit rescale. Player-tested but old.
- **Fandom** — [pixelblade.fandom.com](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki), read from the supplied local copy (fetched 2026-12-29).
- **Miraheze wiki** — [pixelblade.wiki](https://pixelblade.wiki/wiki/Getting_Started). Separate community wiki. FAQ last edited 2026-11-14, Beginner's Guide 2026-11-23 (credited to 1gneous, Moros Darkrend, Hypo, Danyar). The two pages overlap and share the same crit example, so count them as ONE source.
- No developer statement of the damage formula was found anywhere. The Miraheze patch notes page says official notes are posted by Comet and Fudge in the Frost Blade Games Discord — [Patch Notes](https://pixelblade.wiki/wiki/Patch_Notes). Discord was not accessed.

**Best-supported model (inferred, partial; do not publish as an official formula):**

    average basic hit = weapon damage x (1 + 0.5 x crit chance)        [crit = 1.5x]
    rage spirits, element ticks, smite, class procs = extra damage instances added on top
    ring Damage % and several weapon self-buffs = a % of the weapon's TIER 1 damage, added to weapon damage

How book, potion, class and mythical-weapon percentages combine with each other is unknown.

## 1. How is a basic hit calculated? Default crit multiplier? Crit chance above 100%?

### Takeaway
Two independent community sources, one from 2025 and one from November 2026, put a crit at **1.5x, not 2x**. What happens above 100% crit is unknown for this game; under an ordinary chance roll it would simply always crit, with no extra benefit.

### Cited Findings
- **Player-tested, 2025.** The sheet's M1 formula is `((CWD x M1 Count) x (1 + (0.5 x Crit Rate))) + (CWD x Flame % x M1 Count) + (same for Frost and Poison)`, with the key "0.5 = 1.5x Critical Damage" (CWD = current weapon damage). Tests were done on the lobby training dummies with a 10-second timer. Crit was added to the formula on 2025-07-22. — [Kennot sheet, Wep Compare and Sheet Logs](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- Sheet worked example: Royalist Lv.4, 199.5 damage, 30% crit, 11 hits = (199.5 x 11) x (1 + 0.5 x 0.3) = 2523.7. This is a calculated output, not a logged dummy reading. — [Kennot sheet, Wep Compare](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- **Wiki-stated, 2026-11-14.** "Critical hits increase both your weapon damage and bleed damage by 1.5x." Example: 400 weapon damage becomes 600, and 100 bleed becomes 150. — [Miraheze FAQ](https://pixelblade.wiki/wiki/FAQ); same example in its [Beginner's Guide](https://pixelblade.wiki/wiki/Getting_Started)
- Hitting a VULNERABLE (parried) enemy is a COUNTER and "deals double damage". This is a separate 2x mechanic, not a crit. — [Fandom Combat](https://pixelblade.fandom.com/wiki/Combat); 2x also in the [Miraheze Beginner's Guide](https://pixelblade.wiki/wiki/Getting_Started)
- Critical Boost banner adds about +10% crit chance per level, 40% at level 4. — [Kennot sheet, Upgrades](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit); [Miraheze Beginner's Guide](https://pixelblade.wiki/wiki/Getting_Started)
- Fitted ring crit formulas: Rage = quality x 0.0883 + 3.12; Forest = quality x 0.0893 + 5.06 (13.1% and 15.2% at quality 113). Player-tested, 2025. — [Kennot sheet, Ring Details](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- The highest weapon crit in the local wiki copy is Volt Tier 5 at 90.0%; Tier 6 is blank. — [Fandom Volt](https://pixelblade.fandom.com/wiki/Volt)
- The Speed book lowers Crit Damage by 10% per level, max level III. — [Fandom Books](https://pixelblade.fandom.com/wiki/Books)

### Inferences
- The sheet treats Critical Boost as flat percentage points (a 30-40% weapon plus 1-2 levels gives about 50-60%), so crit chance sources appear to **add**.
- Over 100% is reachable on paper: Volt T5 90% + Critical Boost IV 40% = 130% before any ring.
- If a crit is 1.5x and extra crit is not converted, the last useful point is 100% crit, giving 1.5x average damage. Critical Boost adds at most 10 points per level, so on Volt T5 only the first level would help.
- Speed III's "-30% crit damage" has three readings: 1.5x becomes 1.2x (points off the total), 1.35x (30% off the 0.5 bonus), or 1.05x (30% off the whole multiplier). None is confirmed.

### Gaps
- No post-2.0 raw dummy log confirms 1.5x. The 2026 source states it without showing a test.
- Behaviour above 100% crit: unknown.
- **Test A (crit multiplier):** lobby dummy, no ring, book, class or potion. Use a weapon with no element or bleed. Record 20 hits; divide the larger number by the smaller.
- **Test B (Speed book):** repeat Test A with Speed III. A ratio of 1.20, 1.35 or 1.05 identifies the rule.
- **Test C (over 100%):** in a run, take Volt T5 with Critical Boost I (100%), then II-IV (110-130%). Look for any non-crit, any larger crit, or any double crit.

## 2. Is "DPS = damage x attack speed x (1 + crit chance)" supported?

### Takeaway
**Contradicted.** The "+ crit chance" term assumes 2x crits. Current evidence supports `1 + 0.5 x crit chance`. The present estimate is too high, most of all for high-crit weapons.

### Cited Findings
- Both sources in section 1 give 1.5x: [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit) and [Miraheze FAQ](https://pixelblade.wiki/wiki/FAQ).
- The sheet multiplies by **counted hits in 10 seconds** (e.g. slow 11, fast 18), not by the displayed Speed stat. — [Kennot sheet, WepData](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- One auto-style site shows a sample with "Burst Damage" equal to exactly 2x ATK, but gives no formula or source. Its own guide says 1.5x. Not usable as support for 2x. — [Pixel Blade Nexus](https://easegame-pixel-blade-template-3.pages.dev), [its crit guide](https://easegame-pixel-blade-template-3.pages.dev/en/guides/critical-strike-damage-mechanics)

### Inferences
Overestimate from assuming 2x instead of 1.5x, `(1+c)/(1+0.5c) - 1`:

| Crit chance | Overestimate |
|---|---|
| 30% | 13% |
| 50% | 20% |
| 70% | 26% |
| 90% | 31% |

- Volt T5 (12,083.2 damage, speed 1.3, 90% crit): current method 29,846; corrected 22,777. These are relative index values, because Speed 1.3 is not proven to mean 1.3 swings per second.
- Safer wording for the wiki: `basic-attack index = damage x speed x (1 + 0.5 x min(crit chance, 100%))`, labelled "estimate, excludes elements, bleed, abilities and buffs". The `min` is a working assumption, not a found cap.
- The change can reorder weapons, since it shrinks the advantage of high-crit weapons.

### Gaps
- Whether the Speed stat equals swings per second is outside this file; time swings on the dummy for one minute to settle it.

## 3. How do damage bonuses combine: added or multiplied?

### Takeaway
One rule has real evidence: **ring Damage % and weapon self-buffs are taken from the weapon's Tier 1 damage and added as a flat amount**, so they shrink in relative value as the weapon is tiered. Rage spirits, elements and smite are separate extra hits. Everything else is unknown.

### Cited Findings
**Tier 1 basis (strongest evidence)**
- "The increase in damage by the Damage stat buff is calculated using the DAMAGE of a weapon at TIER 1", and it does not raise elemental chip damage. — [Fandom Rage Ring](https://pixelblade.fandom.com/wiki/Rage_Ring); same note on [Dragon Ring](https://pixelblade.fandom.com/wiki/Dragon_Ring) and [Ghost Ring](https://pixelblade.fandom.com/wiki/Ghost_Ring)
- "The Damage and Health scaling for ring stat buffs are calculated base on your gear at base lvl (so lvl 1) and not current lvl." The Fandom note may derive from this sheet. — [Kennot sheet, Rings, 2025-09-19](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- **Player-tested:** Vampire Axe's ability adds a constant amount at every level. — [Kennot sheet, Game Notes](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)

| Level | Normal M1 | M1 during ability | Gain | Apparent multiplier |
|---|---|---|---|---|
| 2 | 138.0 | 184.0 | 46.0 | 1.33x |
| 3 | 193.2 | 239.2 | 46.0 | 1.24x |
| 4 | 262.2 | 308.0 | 45.8 | 1.17x |
| 5 | 354.2 | 400.0 | 45.8 | 1.13x |
| 6 | 446.2 | 492.2 | 46.0 | 1.10x |
| 7 | 561.2 | 607.0 | 45.8 | 1.08x |

- Blood Sickle: Tier 1 damage 24.0; at level 2, 37.2 becomes 45.6 (+8.4). Only level 2 was entered as a reading; later rows are extrapolated by formula. — [Kennot sheet, Game Notes and WMT](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- Vampire Axe's ability is described in game text as "1.5x" damage. — [Fandom Abilities](https://pixelblade.fandom.com/wiki/Abilities)
- Ring Damage formulas (fitted): Rage = quality x 0.4286 + 9.1 (59.7% at quality 118); Dragon = quality x 0.3714 + 6.9 (50.7%). — [Kennot sheet, Ring Details](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)

**Source by source**

| Source | What is stated | How it combines | Label |
|---|---|---|---|
| Ring: Damage | % of Tier 1 damage; not elements ([Rage Ring](https://pixelblade.fandom.com/wiki/Rage_Ring)) | Added to weapon damage | Wiki-stated and player-noted |
| Rage Spirits | Extra follow-up hit per spirit: L1 ~6.5% normal / ~9.1% boss; L2 ~12.5% / ~17.5% ([sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit), [Fandom FAQ](https://pixelblade.fandom.com/wiki/FAQ)); +6.5% per level per spirit ([Miraheze](https://pixelblade.wiki/wiki/Getting_Started)) | Separate instances, summed per spirit | Player-tested L1-2; L3-4 blank in the sheet |
| Elements | % of weapon damage per tick; sheet does not apply crit ([sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)) | Added on top | Player-tested, 2025 |
| Bleed | 80% x (1 - 0.75^n): 20, 35, 46, 54, 61% for 1-5 stacks, limit 80%; scales with crit ([Miraheze FAQ](https://pixelblade.wiki/wiki/FAQ)) | Extra damage, multiplied by crit | Wiki-stated |
| Smite book | 20% chance, 50% of "weapon's base damage" ([Books](https://pixelblade.fandom.com/wiki/Books)) | Extra instance | Wiki-stated |
| Overhead, Aerodynamic, Berserk, Wind Gust, Ability Strength books | See section 5 ([Books](https://pixelblade.fandom.com/wiki/Books)) | Unknown | Unknown |
| Paladin | 15% chance of lightning, +50% weapon damage, chains to 3 ([Classes](https://pixelblade.fandom.com/wiki/Classes)) | Extra instance | Wiki-stated |
| Reaper | 25% chance on parry: +15% damage and +15% attack speed for 3s ([Classes](https://pixelblade.fandom.com/wiki/Classes)) | Unknown | Unknown |
| Mage | Orbs hit every 0.3s for 20% of weapon "base DPS"; charged ability up to 20% stronger ([Classes](https://pixelblade.fandom.com/wiki/Classes)) | Orbs: extra instance. Ability bonus: unknown | Wiki-stated |
| Potions | Dragon Flask +20% for 8s; Godly +35% for 20s ([Miraheze](https://pixelblade.wiki/wiki/Getting_Started)) | Unknown | Wiki-stated size |
| Armor | Valor: golden slash for 3x weapon damage at 5 stacks ([Valor Armor](https://pixelblade.fandom.com/wiki/Valor_Armor)). Soul Armor: more rage spirit damage per spirit, values missing ([Soul Armor](https://pixelblade.fandom.com/wiki/Soul_Armor)) | Slash: extra instance. Soul Armor: scales the spirit hits | Wiki-stated |
| Void Reaper + Reaver set | +1 Spirit Capacity only ([Abilities](https://pixelblade.fandom.com/wiki/Abilities)) | Indirect | Wiki-stated |
| Companions | "Purely cosmetic", no stat boost ([Companions](https://pixelblade.fandom.com/wiki/Companions)) | None | Wiki-stated |
| Player level | "They don't increase stats" ([Levels](https://pixelblade.fandom.com/wiki/Levels)) | None | Wiki-stated |
| Guilds | Page covers quests, Glory, rewards; no damage bonus found ([Guilds](https://pixelblade.fandom.com/wiki/Guilds)) | None found | Absence of evidence |
| Mythical slot | No such damage bonus found; mythical gear is documented as weapons and armor ([Relic](https://pixelblade.fandom.com/wiki/Relic)) | Unknown | Unknown |

### Inferences
- Vampire Axe's +46 is 50% of an implied Tier 1 value of 92 (138 / 1.5, the epic T1-to-T2 step seen on Forged Steel, 44 to 66). That matches the "1.5x" text exactly if the bonus is computed on Tier 1 damage. The sheet does not list the axe's Tier 1 value, so 92 is inferred.
- Blood Sickle's +8.4 is 35% of its Tier 1 damage. The sheet's 1.0654x (Blood Sickle, Tomb Hammer) and 1.1052x (Forged Steel) match +35% and +30% of Tier 1 at levels 7 and 4.
- Fandom's "+0.94%" for Blood Sickle and Tomb Hammer and "1.11%" for Forged Steel look like mis-transcribed multipliers. Treat them as errors.
- Worked example, IF the Tier 1 rule still holds in 2.6.0: a 59.7% Rage Ring on Volt T5 adds 0.597 x 2,924.8 = 1,746, which is **+14.5%** of 12,083, not +59.7%.
- This pattern (every percentage added onto one Tier 1 base) would make such bonuses **additive** with each other. That is plausible but was only observed one bonus at a time. No test of two bonuses together was found.

### Gaps
- No worked example or player test anywhere shows two damage bonuses active together.
- Whether the Tier 1 rule survived the later stat rescale is untested. Example of the rescale: Vampire Axe level 2 is 138.0 in the sheet and 499.2 on [Fandom](https://pixelblade.fandom.com/wiki/Vampire_Axe).
- **Test D (Tier 1 rule):** same Damage ring, two copies of a weapon at different tiers. Compare non-crit hits with and without the ring. Equal absolute gain confirms the rule.
- **Test E (add or multiply):** record a non-crit hit with nothing (N), with Damage ring only (R), with Dragon Flask only (P), and with both (B). If B = R + P - N they add. If B = R x P / N they multiply. Repeat with other pairs. For small bonuses use large-damage weapons so rounding does not hide the difference.

## 4. How is ability damage computed? Does it crit or scale with attack speed?

### Takeaway
Abilities deal **current-tier weapon damage x a listed multiplier x number of hits**. Only some abilities crit. No evidence shows that attack speed raises ability damage.

### Cited Findings
- Sheet formula: `(CWD x Ability Mult x Triggers x Hits) x (1 + 0.5 x Crit Rate, only if the ability can crit)` plus element parts. — [Kennot sheet, Wep Compare](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- Player-tested: Fire Blade's ability stays near 0.75x of current-level damage from level 2 to 8 (30.0/41.1 up to 128.2/170.9), so ability damage follows current tier, unlike the flat self-buffs. — [Kennot sheet, Game Notes](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- Flagged "can crit" in 2025: Buster Blade, Crusher, Fire Blade, Ninja Blade, Shadow, Steel Sword, Wing Blade, Wooden Sword. Others tested, including Black Star, Stellar, Solar and Imperialist, were flagged as not critting. "Mostly either Commons or Rares (few Epics)." — [Kennot sheet, WepData and Upgrades](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- Shamshir's ability is listed as "Can Crit: Yes". — [Fandom Shamshir](https://pixelblade.fandom.com/wiki/Shamshir)
- Most banner upgrades affect only basic attacks; Critical Boost affects a few abilities. DemonFang's throw counts as an M1 and so receives elements and spirits. — [Fandom FAQ](https://pixelblade.fandom.com/wiki/FAQ)
- "Bleed can boost ability damage too." — [Miraheze Beginner's Guide](https://pixelblade.wiki/wiki/Getting_Started)
- Ability Strength: +10% ability damage per level, max III, only on abilities that deal direct damage. — [Fandom Books](https://pixelblade.fandom.com/wiki/Books)
- Current multipliers: Volt orbs 0.55x and Blue Streak blast 1.1x at T5 ([Volt](https://pixelblade.fandom.com/wiki/Volt)); Ink Gauntlets 3.5x ([Ink Gauntlets](https://pixelblade.fandom.com/wiki/Ink_Gauntlets)); Mace 2x plus 1.5x per 10 studs fallen, up to 12x ([Mace](https://pixelblade.fandom.com/wiki/Mace)).

### Inferences
- Ability damage should not be multiplied by attack speed in DPS estimates. Uses are limited by cooldown and energy.

### Gaps
- Whether any World 4-5, vaulted (post-2025) or mythical ability crits: unknown, except Shamshir.
- Whether ring Damage, Overhead, potions or Berserk raise ability damage: unknown. Miraheze calls Berserk "M1 damage"; Fandom does not limit it.
- **Test F:** on the dummy, cast the ability 20 times without elements. Two distinct values in a 1.5 ratio mean it crits. Repeat with an attack-speed buff and compare hit size and hit count.

## 5. How do conditional multipliers behave? What about enemy armour in Nightmare?

### Takeaway
The size and trigger of each effect is documented, but its place in the formula is not. Bleed, elements and rage spirits are reported to bypass armoured enemies; no numeric defence value was found.

### Cited Findings
- **Overhead:** +20% per level airborne, -10% per level grounded, max IV (+80% / -40%). — [Fandom Meta Builds](https://pixelblade.fandom.com/wiki/Meta_Builds), [Books](https://pixelblade.fandom.com/wiki/Books)
- **Aerodynamic:** more damage with more speed, larger per level, -20% health per level, max IV. No number is given. — [Fandom Books](https://pixelblade.fandom.com/wiki/Books)
- **Berserk:** up to +100% per level, max II, as health falls ([Fandom Books](https://pixelblade.fandom.com/wiki/Books)). Miraheze says "up to +100% M1 damage the lower your **max** health is" ([Beginner's Guide](https://pixelblade.wiki/wiki/Getting_Started)). The sources conflict on current versus maximum health.
- **Soak:** appears only as an Atlantis Tier 3 upgrade, "Soak dmg increase x0.2 -> x0.25". No explanation. — [Fandom Atlantis](https://pixelblade.fandom.com/wiki/Atlantis)
- **Marks (Sky Watcher):** Fandom says each card makes marked enemies take +25% weapon-hit damage and stacks, up to 8 cards, 37.5% from Tier 3 ([Fandom](https://pixelblade.fandom.com/wiki/Sky_Watcher)). Miraheze says each card makes your hits deal 37.5% extra damage to every **other** marked enemy, up to 6 cards ([Miraheze](https://pixelblade.wiki/wiki/Sky_Watcher), edited 2026-09-18). The sources conflict.
- **Smite:** a separate 50% strike at 20% chance. — [Fandom Books](https://pixelblade.fandom.com/wiki/Books)
- **Cripple:** parry deals 25% of weapon damage per level; you take +10% damage per level. It does not raise your normal hits. — [Fandom Books](https://pixelblade.fandom.com/wiki/Books)
- **Counter:** 2x on parried enemies. — [Fandom Combat](https://pixelblade.fandom.com/wiki/Combat)
- **Nightmare armour (player notes, 2025):** armoured mobs show grey hit numbers. All elements and Rage Spirits bypass the armour, and Black Star's beam pierces it. — [Kennot sheet, Upgrades and Wep Abilities](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/edit)
- "Bleed damage bypasses armor." — [Miraheze FAQ](https://pixelblade.wiki/wiki/FAQ)
- The Shielded modifier means "higher defense". — [Fandom FAQ](https://pixelblade.fandom.com/wiki/FAQ). Modifier strengths can be 1.5x, 2x, 4x or 8x. — [Miraheze Beginner's Guide](https://pixelblade.wiki/wiki/Getting_Started)
- Enemy health rises with party size at the start and stays scaled. — [Fandom FAQ](https://pixelblade.fandom.com/wiki/FAQ)

### Inferences
- Overhead IV breaks even at about one third of hits airborne, if hits average linearly: 0.8a - 0.4(1 - a) = 0 gives a = 33%. This ignores how it combines with other bonuses.

### Gaps
- Whether armour is a separate health layer, a percentage reduction or a flat reduction: unknown. Grey numbers suggest a layer, but this is not stated.
- "10-30% enemy defence" and "1.5x elemental advantage" appear only on an unsourced site (section 7). Do not use them.
- **Test G (Overhead):** non-crit hits grounded and airborne, with and without the book. The airborne ratio should be 1.8 if it multiplies current damage; a smaller, tier-dependent ratio means it uses Tier 1.
- **Test H (Aerodynamic):** hit the dummy standing still, then with 1, 2, 3 speed sources; plot damage against speed shown.
- **Test I (armour):** compare one plain hit on the same enemy type in Heroic and Nightmare, watching number colour and health bar.

## 6. How do weapon buffs (Blue Streak, Ink marks) combine with the rest?

### Takeaway
Their sizes are known; their stacking is **unknown**. Older weapon self-buffs added a flat share of Tier 1 damage, so Blue Streak's "+20%" should not be assumed to mean 1.2x of current damage.

### Cited Findings
- Blue Streak: +35% movement speed, +25% attack speed, +20% damage for 8s (+15% before Tier 5), a 1.1x blast, then 0.35x zaps every 1s. Allies get speed, not damage. — [Fandom Volt](https://pixelblade.fandom.com/wiki/Volt)
- Ink Gauntlets: decoy burst 3.5x and Marking Punch 3.5x. Punching an inked enemy bursts ink through enemies behind it and cools abilities. **No percentage damage-taken bonus is listed for ink.** — [Fandom Ink Gauntlets](https://pixelblade.fandom.com/wiki/Ink_Gauntlets); same text on [Miraheze](https://pixelblade.wiki/wiki/Ink_Gauntlets)

### Inferences
- For Volt T5, "+20%" is +2,417 damage if based on current tier but only +585 (+4.8%) if based on Tier 1 (2,924.8).
- Ink is a trigger for extra area damage, not a multiplier, as far as the text shows.
- Blue Streak's movement speed should also feed Aerodynamic, if that book reads live speed. Untested.

### Gaps
- **Test J:** Volt T5 on the dummy, compare non-crit M1 before and during Blue Streak. +20% means current tier; about +4.8% means Tier 1. Then add a Damage ring and use the Test E comparison.
- **Test K:** hit an enemy before and after inking with the same M1 to check for a hidden bonus.

## 7. Roblox/Luau limits, mathematical consequences and developer caps

### Takeaway
The platform imposes no gameplay cap on crit chance, attack speed or damage. No sourced cap on any of those three was found in this game. Keep the three categories below apart.

### Cited Findings
**(a) Platform facts**
- `math.random()` returns a real number from 0 inclusive to 1 exclusive; `math.random(m)` returns an integer from 1 to m inclusive. — [Roblox docs, math](https://create.roblox.com/docs/reference/engine/libraries/math)
- `Random:NextNumber()` returns a number from 0 to 1 inclusive; `NextInteger(min, max)` includes both ends and truncates its arguments to whole numbers. — [Roblox docs, Random](https://create.roblox.com/docs/reference/engine/datatypes/Random)
- Luau numbers are 64-bit doubles, about 15 digits of precision, range about +/-1.7 x 10^308. — [Roblox docs, Numbers](https://create.roblox.com/docs/luau/numbers)
- `math.floor`, `math.round` (halves away from zero) and `math.clamp` exist, but rounding and clamping happen only if a script calls them. — [Roblox docs, math](https://create.roblox.com/docs/reference/engine/libraries/math)
- `Humanoid:TakeDamage(amount)` takes a float, so fractional damage is allowed. It does nothing through a ForceField. — [Roblox docs, Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid)

**(b) Caps or limits stated for this game**
- Bleed is capped at 80% of weapon damage. — [Miraheze FAQ](https://pixelblade.wiki/wiki/FAQ)
- Serpent Armor's attack-speed streak: +5% per hit, up to 25%. That is a cap on one passive, not on attack speed overall. — [Fandom Serpent Armor](https://pixelblade.fandom.com/wiki/Serpent_Armor)
- Banner levels stop at 4, so Critical Boost gives at most 40%. — [Miraheze Beginner's Guide](https://pixelblade.wiki/wiki/Getting_Started)
- Agility II does not raise attack speed beyond Agility I's 12.5%. — [Fandom Shadow Ring](https://pixelblade.fandom.com/wiki/Shadow_Ring)
- A summon cap was added to Necromancer Blade and The Golden Hand. — [Miraheze Patch Notes](https://pixelblade.wiki/wiki/Patch_Notes)

### Inferences
**(c) Mathematical consequences**
- If the crit check is `math.random() < critChance`, any value of 1.0 or more always succeeds. Excess crit is wasted unless the developers coded a conversion or second roll. This is a result of comparing with a 0-1 roll, not a cap. The game's actual check is unknown.
- If the game rolled whole numbers from 1 to 100, 61.2% would act as 61%. Whether it does is unknown.
- The bleed 80% limit follows from its formula: 1 - 0.75^n approaches 1 but never reaches it. The "cap" is an asymptote, consistent with the text saying gains keep shrinking.
- Pixel Blade damage values (tens of thousands) are far below any number limit, so precision does not affect them.
- Weapon damage is shown to one decimal, and the 2025 readings include decimals (45.8, 239.2). That suggests damage was not rounded to whole numbers then. The 45.8/46.0 wobble shows some rounding in display or calculation.

**Low-confidence web sources**
- [Pixel Blade Nexus](https://easegame-pixel-blade-template-3.pages.dev/en/guides/critical-strike-damage-mechanics) (also at [pixel-blade.io](https://pixel-blade.io/en/)) publishes a full formula: additive bonuses, then defence, element and crit multipliers. It cites no test and contradicts itself on maximum crit damage. It also uses items absent from the Fandom ring and potion lists ("Berserker Ring", "Strength Elixir", "Haste Potion") and gives Power Ring +15% damage, though [Fandom](https://pixelblade.fandom.com/wiki/Power_Ring) lists only cooldown and energy. Do not use it. Its 1.5x crit figure is not independent confirmation.
- [pixel-blade.wiki](https://pixel-blade.wiki/weapons/pixel-blade-bleed-weapons) has no formulas and cites only "community testing".

### Gaps
- Caps on total crit chance, total attack speed or total damage bonus: **unknown**. No source confirms or denies one.
- Rounding rule for displayed damage in 2.6.0: unknown. Record ten identical non-crit hits and check decimals.
- **Test L (attack-speed cap):** film 30 seconds of swings while adding speed buffs one at a time; a plateau shows a cap or an animation limit.
- Sources not usable: pixelblade.net did not resolve; pixel-blade-calculator-com.pages.dev/weapons returned 404. Web searches surfaced no Reddit thread, DevForum post or YouTube video with damage tests. Discord not attempted.
