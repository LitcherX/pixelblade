# Pixel Blade: buff and penalty catalogue, and how effects stack

Researched 2026-12-29. Game version on the wiki homepage: 2.6.1.

Evidence tags: **[dev]** developer patch notes as copied to the wiki homepage; **[wiki]** wiki statement with no test shown; **[tested]** a named player's measurements; **[Roblox]** official engine documentation; **[inferred]** my reasoning; **[unknown]**.

Source notes for the writer:
- Wiki content comes from the local copy of the Fandom wiki fetched 2026-12-29; links point at the live pages. My own fetch of a Fandom template page got HTTP 402, so the current banner-upgrade table (a template) was not read.
- "[Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)" = [Pixel Blade Sheets by Kennot](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview), player-tested, last updated 21 Oct 2025, then put on hiatus. Most of it covers versions up to about 1.6.1, before books, classes and Bleed. The wiki warns [it may be outdated](https://pixelblade.fandom.com/wiki/Pixel_Blade_Sheets).
- "[patch notes](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)" = version boxes in the [wiki homepage history](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history).
- Searches found no DevForum, Reddit or independent guide documenting book values or stacking. ProGameGuides and Deltia's Gaming returned HTTP 403 and a "Pixel Blade calculator" site 404; none was read.

## Books (enchantments): values, limits, conflicts

### Takeaway
All 17 books have wiki-stated values, given "per level". The wiki's own totals multiply linearly (Aerodynamic IV = -80% health). How many books fit on one item is not stated anywhere I found.

### Cited Findings
**Armor books** — all [wiki], [Books](https://pixelblade.fandom.com/wiki/Books)

| Book | Max | Buff | Penalty |
|---|---|---|---|
| Wings | I | Permanent double jump; stacks with Raven's Shadow Boots for a triple jump | -20% max energy |
| Berserk | II | More damage at lower health, up to 100% multiplier per level | +15% ability cooldown per level |
| Elixir | II | Potions 25% more effective per level | +5% ability energy use per level |
| Magnet | III | +100% spirit collection range per level | Campfires heal 20% less per level |
| Greed | III | +1 loot pull per level | -20% health per level |
| Speed | III | +15% speed per level | -10% crit damage per level |
| Nature | III | Spirits heal 50% more per level; picking them up also heals teammates | -20% rage spirit damage per level |
| Resistance | IV | Regenerating shield, 15% per level | +20% dash regeneration time per level |

**Weapon books** — all [wiki], [Books](https://pixelblade.fandom.com/wiki/Books)

| Book | Max | Buff | Penalty |
|---|---|---|---|
| Smite | I | Melee hits have a 20% chance to stun and deal 50% of weapon base damage | -10% speed |
| Spear Phish | I | Spear alternate ability costs no energy | Adds a short cooldown to it |
| Wind Gust | II | Swings pull in basic enemies, not bosses; range grows slightly per level | -15% base damage per level |
| Stamina Spirits | III | Spirits give 250% energy per level | Spirits give 15% less speed per level |
| Necromance | III | +15% chance per level to spawn a ghoul when any teammate kills any enemy, bosses included | -10% energy regeneration per level |
| Ability Strength | III | +10% ability damage per level, only for abilities that directly deal damage | +6% cooldown per level, on every ability |
| Cripple | III | Parry deals 25% weapon damage per level; parry stun +100% length per level | +10% damage taken per level |
| Aerodynamic | IV | Damage boost that grows with speed; larger per level (no formula given) | -20% health per level |
| Overhead | IV | +20% damage per level while airborne | -10% damage per level while grounded |

- Worked totals [wiki]: Overhead IV +80% / -40%, Aerodynamic IV -80% max HP, Magnet III +300% range, Speed III +45% speed / -30% crit damage, Berserk II up to +200% damage / +30% cooldown — [Meta Builds v2.1.0](https://pixelblade.fandom.com/wiki/Meta_Builds)
- Books go in a box under the armor or weapon passive; the armor box unlocks at item level 2; eight pages become one book — [FAQ](https://pixelblade.fandom.com/wiki/FAQ)
- Merging books unlocks at player level 50 — [Levels](https://pixelblade.fandom.com/wiki/Levels)
- Several books run on one item. The Echo of the Slain entry lists Smite, Overhead, Wind Gust and Aerodynamic on the weapon, and Magnet, Speed, Berserk, Nature and Elixir on the armor, some optional — [Weapons, Ideal Enchants](https://pixelblade.fandom.com/wiki/Weapons)
- Advised against together [wiki, opinion]: Greed or Stamina Spirits with Aerodynamic; Resistance with Berserk; Cripple on spears, dual blades or bows; Wind Gust on bows — [Books](https://pixelblade.fandom.com/wiki/Books)
- Advised together [wiki, opinion]: Aerodynamic + Speed + a speed ring; Wind Gust + Smite; Wings + Overhead — [Books](https://pixelblade.fandom.com/wiki/Books)
- With Halo's Golden Shield, use Resistance only at level I — [Books](https://pixelblade.fandom.com/wiki/Books)
- Do not use Overhead if you rely on the Raven Glide slam — [Weapons](https://pixelblade.fandom.com/wiki/Weapons)

**Contradictions**
- Necromance triggers on "any enemy (including Bosses)" ([Books](https://pixelblade.fandom.com/wiki/Books)) but "basic enemies" ([Meta Builds](https://pixelblade.fandom.com/wiki/Meta_Builds)).
- Nature's penalty is "rage spirit damage" ([Books](https://pixelblade.fandom.com/wiki/Books)) but "spirit damage" ([Meta Builds](https://pixelblade.fandom.com/wiki/Meta_Builds)).
- Stamina Spirits "give 250% energy" ([Books](https://pixelblade.fandom.com/wiki/Books)) versus "+250% more" ([Meta Builds](https://pixelblade.fandom.com/wiki/Meta_Builds)): x2.5 or x3.5 at level I.
- Overhead IV is core in every build in [Meta Builds](https://pixelblade.fandom.com/wiki/Meta_Builds), but B tier in [Books](https://pixelblade.fandom.com/wiki/Books) and conditional on jump-attacking in [Weapons](https://pixelblade.fandom.com/wiki/Weapons).

### Inferences
- The conflicts are advice, not documented blocks. I found no statement that the game refuses any pair.

### Gaps
- Book slots per item [unknown]. The Echo list includes alternatives, so it does not prove a count. Test: keep adding different books to one item until refused.
- Whether two copies of one book can be equipped, and what merging two books produces [unknown].
- Aerodynamic's damage curve [unknown]. Test: same weapon and enemy, record non-crit hits at several speeds.

## Rings

### Takeaway
A ring gives one or two stats plus a starting banner. Tested stats rise linearly with quality, but the data is from August-September 2025. No ring has a listed penalty.

### Cited Findings
- By rarity: Common 1 stat; Rare 1 stat + tier 1 banner; Epic 2 stats + tier 1; Legendary 2 stats + tiers 1 and 2 — [Rings](https://pixelblade.fandom.com/wiki/Rings), matched by [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)
- Refining goes to level 8; maximum quality is 118 — [Rings](https://pixelblade.fandom.com/wiki/Rings). Levels 1 to 8 always add 28 quality, and the second stat never repeats the first [tested] — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)
- The Damage and Health stats are calculated from gear at **level 1**, not its current level [tested] — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview). The wiki agrees for Damage and adds that it does not raise elemental chip damage — [Dragon Ring](https://pixelblade.fandom.com/wiki/Dragon_Ring), [Ghost Ring](https://pixelblade.fandom.com/wiki/Ghost_Ring), [Rage Ring](https://pixelblade.fandom.com/wiki/Rage_Ring)

Ring pools, from the individual pages listed on [Rings](https://pixelblade.fandom.com/wiki/Rings):

| Ring | Banner | Possible stats |
|---|---|---|
| Dragon | Flame | Flame, Energy Recovery, Damage |
| Element | Element Circle | Flame, Frost, Poison |
| Forest | Thorns | Crit, Health, Dodge Chance |
| Ghost | Spirit Capacity | Ability Cooldown, Dash Cooldown, Damage |
| Health | Health Boost | Spirit Heal, Health |
| Polar | Frost | Ability Cooldown, Frost, Dodge Chance |
| Power | Stamina | Ability Cooldown, Energy Recovery, Max Energy |
| Rage | Rage Spirits | Crit, Damage, Dodge Chance |
| Serpent | Poison | Poison, Max Energy, Health |
| Shadow | Agility | Dash Cooldown, Speed, Dash Energy Cost |
| Timeless | Recovery | Dash Cooldown, Energy Recovery, Speed |
| Vampire | Life Steal | Poison, Spirit Heal, Dodge Chance |

Fitted formulas [tested, about v1.6.1], value = a x quality + b — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview), ring details tab. The last column is my calculation at quality 118, **not observed values**.

| Stat (ring) | a | b | At 118 (calculated) |
|---|---|---|---|
| Ability Cooldown (Power) | -0.179 | -12.1 | -33.2% |
| Ability Cooldown (Polar) | -0.15 | -10.0 | -27.7% |
| Crit (Forest) | 0.0893 | 5.06 | 15.6% |
| Crit (Rage) | 0.0883 | 3.12 | 13.5% |
| Damage (Rage) | 0.4286 | 9.1 | 59.7% |
| Damage (Dragon) | 0.3714 | 6.9 | 50.7% |
| Dash Cooldown (Shadow) | -0.2319 | -6.8 | -34.2% |
| Dash Cooldown (Timeless) | -0.2071 | -5.24 | -29.7% |
| Dash Energy Cost (Shadow) | -0.28 | -10.0 | -43.0% |
| Dodge (Forest / Polar) | 0.0712 / 0.075 | 2.96 / 2.5 | 11.4% / 11.3% |
| Dodge (Rage / Vampire) | 0.0636 / 0.0607 | 1.1 / 1.93 | 8.6% / 9.1% |
| Energy Recovery (Timeless / Power) | 0.1609 / 0.1605 | 11.94 / 11.96 | 30.9% / 30.9% |
| Energy Recovery (Dragon) | 0.15 | 10 | 27.7% |
| Flame (Dragon) | 0.35 | 5 | 46.3% |
| Frost (Polar) | 0.346 | 5.3 | 46.1% |
| Poison (Serpent / Vampire) | 0.35 / 0.3 | 5 / 5 | 46.3% / 40.4% |
| Health (Health / Serpent / Forest) | 0.45 / 0.293 / 0.261 | 10 / 7.71 / 7.9 | 63.1% / 42.3% / 38.7% |
| Max Energy (Serpent / Power) | 0.2289 / 0.16 | 9.1 / 10 | 36.1% / 28.9% |
| Speed (Shadow / Timeless) | 0.179 / 0.178 | 12.1 / 13.16 | 33.2% / 34.2% |
| Spirit Heal (Health / Vampire) | 0.039 / 0.0388 | 1.1 / 1.1 | 5.7% / 5.7% |

**Contradiction:** [Tierlist](https://pixelblade.fandom.com/wiki/Tierlist) gives Forest and Vampire rings Dash Cooldown. Their own pages ([Forest](https://pixelblade.fandom.com/wiki/Forest_Ring), [Vampire](https://pixelblade.fandom.com/wiki/Vampire_Ring)), [Tierlists](https://pixelblade.fandom.com/wiki/Tierlists) and [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview) say Dodge Chance, so Tierlist looks wrong.

### Inferences
- Because Damage uses level-1 gear, a +59.7% ring adds much less to a maxed weapon. Example: a weapon with 100 damage at level 1 and 445 at max gains about 60, roughly 13%.

### Gaps
- How many rings can be equipped [unknown]; no page gives a number. Test: check the ring panel in the Forgery.
- Ghost and Element rings are not in the tested data, and no ring retest after 2025 was found.
- The wiki's ring stat chart is an image and was not readable here.

## Classes

### Takeaway
One class is active at a time; up to three can be stored. Base modifiers are identical within a role, except Reaper's larger health penalty.

### Cited Findings
- v2.4.0 (recorded 3 Dec 2026) lets you hold three classes and switch in the lobby [dev] — [patch notes](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history); slots cost 10 then 20 dice — [Classes](https://pixelblade.fandom.com/wiki/Classes)

All values below [wiki] — [Classes](https://pixelblade.fandom.com/wiki/Classes)

| Class | Base modifiers | Perks |
|---|---|---|
| Townsperson | none | none |
| Warrior (DPS) | -10% max health, +10% spirit heal | Parried enemies vulnerable 50% longer; 50% chance a spirit refunds a dash |
| Knight (Tank) | +15% max health, -5% move speed | With sword or greatsword, block stops projectiles and cuts other hits to 25% damage, walking 25% slower; bash for 50% weapon damage at 2x stamina |
| Alchemist (Healer) | +15% max energy, -15% ability cooldowns | +1 potion slot |
| Tree (Tank) | +15% max health, -5% move speed | -50% knockback; out of combat, allies within 12 studs build a shield up to 15% max health |
| Shroom (Healer) | +15% max energy, -15% cooldowns | 15% chance a kill leaves a 10-stud ring healing 1% max health per 0.2s |
| Elemental Warden (DPS) | -10% max health, +10% spirit heal | 20% chance of one extra elemental stack; hitting an enemy on 3+ stacks spreads the element within 15 studs |
| Necromancer (Healer) | +15% max energy, -15% cooldowns | 10% chance a kill rises to fight, max 5; spirits you collect heal allies within 15 studs for 10% max health |
| Paladin (Tank) | +15% max health, -5% move speed | +15% reach; Knight's block and bash; each hit adds 1% max-health shield, max 25%, max 5% a second; you and allies within 40 studs attack 10% faster; 15% chance of lightning for +50% weapon damage, chaining to 3 |
| Reaper (DPS) | -20% max health, +10% spirit heal | +15% reach; +1 dash, dashes cost 15% less; air dash blink for 25% weapon damage; 10% chance to heal 30% of damage dealt; 25% chance a parry gives +15% attack speed and damage for 3s |
| Mage (Healer) | +15% max energy, -15% cooldowns | 3 orbs hit every 0.3s for 20% of base DPS; next cast up to 20% stronger; orbs heal you and nearby allies 3% a second; beam heals 1% a second and can add a shield up to 10%; under 25% health, invisible 3s and invulnerable 1s (60s cooldown). **Penalty:** enemy hits and debuffs 15% stronger against you |

**Contradiction:** Reaper and Paladin roll chances are 0.3% and 0.4% on [Classes](https://pixelblade.fandom.com/wiki/Classes) but 0.5% each on [Tierlist](https://pixelblade.fandom.com/wiki/Tierlist) (dated 25 Sep 2026, before Mage). The Classes figures sum to 100% and look current.

### Gaps
- Whether Paladin's Smite and the Smite book roll separately [unknown]. Test: count lightning procs over several hundred hits. About 35% means the chances are added, 32% (at least one) means independent rolls, 20% or 15% means one overrides.

## Armor passives, set bonuses, potions, spirits, companions

### Takeaway
Most passives and potions have exact text, but spirit speed and damage-block values are undocumented. Companions give nothing. The Potions page is missing two potions added in v2.4.0.

### Cited Findings
**Armor passives** [wiki]
- [Elden](https://pixelblade.fandom.com/wiki/Elden_Armor): dashes 20% further, +1 dash
- [Onyx](https://pixelblade.fandom.com/wiki/Onyx_Armor): 20% shield, restores every 30s
- [Pharaoh](https://pixelblade.fandom.com/wiki/Pharaoh_Armor): at 0 HP, recover 20% health, 3s immunity, +20% speed during it
- [Ice Samurai](https://pixelblade.fandom.com/wiki/Ice_Samurai_Armor): +35% speed for 3s after a kill
- [Crystal](https://pixelblade.fandom.com/wiki/Crystal_Armor): partly reflects damage taken, with knockback; the [Abilities](https://pixelblade.fandom.com/wiki/Abilities) page implies all of it. No figure given
- [Blood Moon Armor](https://pixelblade.fandom.com/wiki/Blood_Moon_Armor): health and energy from Bleed damage; no figure
- [Soul Armor](https://pixelblade.fandom.com/wiki/Soul_Armor): each spirit gives larger speed, health and rage-spirit bonuses; the page says its values are missing
- [Mushroom](https://pixelblade.fandom.com/wiki/Mushroom_Armor): 30% less melee damage, no trap damage; Shroom class +15% health
- [Poseidon](https://pixelblade.fandom.com/wiki/Poseidon_Armor): in combat, you and allies in the aura take 15% less damage and heal 25% more from abilities and spirits
- [Seashell](https://pixelblade.fandom.com/wiki/Seashell_Armor): guard stacks of 4% less damage each, max 5; at 5, a 15% health shield that splashes 2x weapon damage when it breaks, then 5s rest
- [Halo](https://pixelblade.fandom.com/wiki/Halo): Golden Shield charged by spirits, capped at 25% HP, minor thorns, no spirit loss while shielded; charged spear strike makes pierced enemies release a spirit
- [Raven](https://pixelblade.fandom.com/wiki/Raven_Armor): hits add movement speed, up to 75%; being hit removes up to 25%; +1 jump; glide and slam
- [Void Reaper](https://pixelblade.fandom.com/wiki/Void_Reaper): 5% energy per spirit or soul. **Set bonus** with Void Reaver: +1 spirit capacity
- [Chronos](https://pixelblade.fandom.com/wiki/Chronos_Armor): when hit after losing 5% health within 2s, rewinds 2s and removes newer debuffs (45s cooldown); healing extends active buffs and shields by 1s per 10% healed, max 5s per heal
- [Serpent](https://pixelblade.fandom.com/wiki/Serpent_Armor): each hit releases 3 poison spores; 50% less poison damage and debuff taken; +5% attack speed per hit, max 25%, resets after 3s without a hit
- [Celestial Dragon](https://pixelblade.fandom.com/wiki/Celestial_Dragon_Armor): spirits from ability kills fly to you (basic-attack kills too at tier 3); 7s flight
- **Mythical** [Elk](https://pixelblade.fandom.com/wiki/Elk_Armor): your Frost, Flame and Poison fall by 1 per second; pulls enemies within 60 studs
- **Mythical** [Valor](https://pixelblade.fandom.com/wiki/Valor_Armor): roll or parry gives +4% attack speed and +6% move speed; at 5 stacks, a slash for 3x weapon damage resets them. The page labels this a "Set Bonus" but names no partner item

**Contradiction:** Valor's text gives 3280-5160 HP and 120-144 energy; its stat box gives 2880-4824 HP and 195-234 energy — [Valor Armor](https://pixelblade.fandom.com/wiki/Valor_Armor)

**Potions** (3 uses each per run; second slot at level 30) — [Potions](https://pixelblade.fandom.com/wiki/Potions)
- Health Flask: heal 20%. Energy Flask: 10% health, 50% energy. Dragon Flask: small shield, speed and damage boost for 8s. Godly Potion: large shield, heal 30%, damage boost for 20s. Shroom Milk: ends stun or freeze, removes up to 10 stacks of negative effects, heals 12%
- Missing from that page, added in v2.4.0 [dev]: **Speed Potion**, +20% move speed, attack speed and max energy for 10s; **Moon Potion**, 15% shield, 5s invisibility, double jump height for 10s — [patch notes](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)
- Outdated: [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview) lists Health Flask at 15%; notes recorded 16 Feb 2026 say "buffed health potion" — [patch notes](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)

**Spirits and companions**
- Spirits add speed, and one is consumed to block part of a hit; red (boss) spirits give more speed and count as two for blocking. No percentages given — [Spirits](https://pixelblade.fandom.com/wiki/Spirits)
- Spirit Capacity levels 1-4 allow 3/4/5/6 spirits, so the base limit is 2 [tested, 2025] — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview); [Guide to Defense](https://pixelblade.fandom.com/wiki/Guide_to_Defense) agrees on 6
- Companions are purely cosmetic, with no buffs planned — [Companions](https://pixelblade.fandom.com/wiki/Companions)

**In-run banner upgrades** (max level 4)
- [tested, 2025] per level: Agility ~10% dodge; Critical Boost ~10% crit chance; Thorns 1 extra trigger; Spirit Capacity +1; Recovery ~20% / ~19% / ~23% / not measured, about 66% in total; Rage Spirits level 1 ~6.5% normal and ~9.1% boss, level 2 ~12.5% and ~17.5%; Life Steal level 1 ~4.5% per spirit on a 1.25% base — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)
- Later change [wiki]: Agility I also gives +12.5% attack speed; Agility II adds no more — [Shadow Ring](https://pixelblade.fandom.com/wiki/Shadow_Ring)
- Banners mostly affect basic attacks only, with exceptions such as Demonfang Trident's ability — [FAQ](https://pixelblade.fandom.com/wiki/FAQ)
- Recovery does not affect the abilities of [Necromancer Blade](https://pixelblade.fandom.com/wiki/Necromancer_Blade), [Ghost Katana](https://pixelblade.fandom.com/wiki/Ghost_Katana) or [Sky Watcher](https://pixelblade.fandom.com/wiki/Sky_Watcher)

### Gaps
- Speed and damage blocked per spirit, Dragon and Godly potion boost sizes, and small/large shield sizes [unknown]
- Whether a ring's banner tiers count toward the level-4 maximum [unknown]. Test: with a tier 2 ring banner, count the picks offered before it stops appearing.

## When two sources affect the same stat: added or multiplied? Caps and floors?

### Takeaway
**No source states a general rule, and I found no test of two permanent sources (book, ring, class) on one stat.** Several bonuses are proven to use level-1 gear values. Roblox itself keeps current health between 0 and MaxHealth, but documents no limit that would settle speed, cooldown or damage in this game.

### Cited Findings
**Game evidence on combining**
- In-run level-ups (10%) and Health Boost (20%) add a share of the armor's level-1 health. Example: Dragonfly with a 170 base gains 17 per level-up and 34 per Health Boost [tested, 2025] — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)
- The same workbook also lists Health Boost levels as ~10.9%, 11.36%, 9.8% and 9.23%. That conflicts with a flat 20%, unless measured against a different total — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)
- Damage-buff abilities added a constant amount, not a constant multiplier [tested, 2025]: Vampire Axe about +46 at every level tested (1.33x falling to 1.08x); Blood Sickle +8.4 at every level (1.23x falling to 1.05x) — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)
- Levels within one book add: Aerodynamic IV is written as -80% (4 x 20), not -59% (0.8^4) [wiki] — [Meta Builds](https://pixelblade.fandom.com/wiki/Meta_Builds)
- Extra jumps add: Wings plus Raven gives a triple jump [wiki] — [Books](https://pixelblade.fandom.com/wiki/Books)
- Sky Watcher cards stack: +25% weapon damage taken per card, up to 8 cards [wiki] — [Sky Watcher](https://pixelblade.fandom.com/wiki/Sky_Watcher)

**Developer-chosen caps that are documented** (each applies to that effect only)
- Golden Shield 25% HP ([Halo](https://pixelblade.fandom.com/wiki/Halo)); Raven speed 75% ([Raven](https://pixelblade.fandom.com/wiki/Raven_Armor)); Serpent attack speed 25% ([Serpent](https://pixelblade.fandom.com/wiki/Serpent_Armor)); Divine Ward 25%, and 5% a second ([Classes](https://pixelblade.fandom.com/wiki/Classes)); Seashell 5 stacks, so 20% ([Seashell](https://pixelblade.fandom.com/wiki/Seashell_Armor)); Chronos extension 5s per heal ([Chronos Armor](https://pixelblade.fandom.com/wiki/Chronos_Armor)); banners level 4 and spirits 6 ([Guide to Defense](https://pixelblade.fandom.com/wiki/Guide_to_Defense)); ring quality 118 ([Rings](https://pixelblade.fandom.com/wiki/Rings))
- Recovery's maximum was cut from 75% to about 66% in an unannounced change, Aug 2025 [tested]. This shows a tuned total, not a general cooldown cap — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview), game log

**Platform behaviour** [Roblox]
- `Humanoid.Health` "is restricted to the range between 0 and MaxHealth"; at 0 the character enters the Dead state — [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid)
- `TakeDamage` accepts negative amounts, which heal — [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid). So a damage-reduction total above 100% could heal unless the game's script prevents it
- `WalkSpeed` is the maximum walking speed in studs per second, default 16; setting it to 0 freezes the character. The page gives **no upper limit** and does not describe negative values — [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid)
- The page also does not describe a zero or negative `MaxHealth` — [Humanoid](https://create.roblox.com/docs/reference/engine/classes/Humanoid)
- Luau numbers are 64-bit doubles, up to about 1.7 x 10^308 with about 15 digits of precision — [Luau numbers](https://create.roblox.com/docs/luau/numbers). Number size is therefore not a practical limit on buffs
- `math.clamp(x, min, max)` is available to developers — [math library](https://create.roblox.com/docs/reference/engine/libraries/math). Its existence does not show that this game uses it

### Inferences
- **Level-1 basis is a pattern.** Blood Sickle's +8.4 is 35% of its level-1 damage (24). Vampire Axe's +46 is half of an implied 92 at level 1, which matches its "1.5x" text. With ring Damage and Health and in-run health, that is four kinds of bonus using level-1 values. It is not proof for books or classes, and later versions may differ.
- **Consequences of the maths, not caps:** a chance above 100% cannot trigger more often; a cooldown reduced by 100% or more leaves no wait; a health multiplier of 0 or less leaves nothing to live on.
- **A floor is probably needed only if penalties are added.** Multiplied penalties approach zero but never reach it. Added ones can go below it.
- The health clamp does not decide Greed + Aerodynamic: that depends on how the game computes MaxHealth, which is unknown. It is also unknown whether the game uses the standard Humanoid health and speed at all, though armor Speed values of 17-24 resemble WalkSpeed units.

What each rule would predict (my arithmetic):

| Combination | If added | If multiplied |
|---|---|---|
| Greed I + Aerodynamic I | 60% health | 64% |
| Greed II + Aerodynamic II | 20% | 36% |
| Greed I + Aerodynamic IV | 0% | 16% |
| Greed III + Aerodynamic IV | -40% (needs a floor) | 8% |
| Reaper (-20%) + Aerodynamic IV | 0% | 16% |
| Speed III + ring +28.2% + Smite -10% | +63.2% speed | +67.3% |
| Healer -15%, ring -33.2%, Recovery IV -66% cooldown | -114% (needs a floor) | 19.3% of the cooldown remains |

### Gaps
Added or multiplied, floors, and general caps on speed, crit, dodge, cooldown, attack speed and damage reduction are all [unknown]. Tests that would settle them:
- **A, health (decisive):** in the lobby, note max HP with no books, Greed II alone, Aerodynamic II alone, then both. 20% left means added; 36% means multiplied. A different result may mean the penalties use level-1 health.
- **B, floor:** equip Greed I + Aerodynamic IV, or Reaper + Aerodynamic IV. An HP of 0, 1 or another small fixed number means added with a floor; about 16% means multiplied. Check in the lobby before starting a run.
- **C, speed:** time a long straight run with Speed III, with a speed ring, and with both. The two rules differ by only 2-3%, so repeat it. For a cap, keep adding speed sources until the time stops falling.
- **D, cooldown:** time one ability with a healer class alone, a cooldown ring alone, both, then with Recovery I-IV. Check whether it stops falling.
- **E, damage:** record non-crit hits on one enemy type with Overhead IV airborne, Berserk II at a fixed HP, then both.

Caution: the wiki copy contains the line "Fixed the movement speed cap on ice". It is on [a test page](https://pixelblade.fandom.com/wiki/TestCSSRevampHomepage) about **another game, Final Swarm**, and is not evidence of a Pixel Blade speed cap.

## Teammate buffs, refresh and duration

### Takeaway
Team buffs exist and some have stated values. Whether two copies of the same buff stack is not documented, except that recasting Blood Moon extends it.

### Cited Findings
All [wiki].
- Paladin: you and allies within 40 studs attack 10% faster — [Classes](https://pixelblade.fandom.com/wiki/Classes)
- Poseidon aura: 15% less damage taken, 25% more healing — [Poseidon Armor](https://pixelblade.fandom.com/wiki/Poseidon_Armor)
- Volt's Blue Streak: self +35% move speed, +25% attack speed, +20% damage for 8s; allies within 30 studs +15% move and +10% attack speed — [Volt](https://pixelblade.fandom.com/wiki/Volt)
- Dragon's Heart: you and the 2 closest teammates gain speed and flame damage — [Dragon's Heart](https://pixelblade.fandom.com/wiki/Dragon%27s_Heart)
- Divinity: nearby allies gain speed and damage — [Divinity](https://pixelblade.fandom.com/wiki/Divinity)
- Blood Moon: a fresh cast lasts 10s (12.5s upgraded); **recasting adds 2.5s (3.5s upgraded) to a moon already up**; kills extend it. The same page's details table says "Yes (multiple Blood Moons)" — [Blood Moon](https://pixelblade.fandom.com/wiki/Blood_Moon)
- Sky Watcher: "Multiple casts can overlap" — [Sky Watcher](https://pixelblade.fandom.com/wiki/Sky_Watcher)
- With the Equip Anywhere pass, an ability's effect continues after swapping weapon — [Passes](https://pixelblade.fandom.com/wiki/Passes)

### Inferences
- Blood Moon's upgrade text is specific, so "extends one moon" is better supported than "several separate moons".

### Gaps
- Two Paladins, Poseidons or Volts together [unknown]. Test: count swings in 30s with no aura, one, then two. No change at the second means they do not stack.
- Dragon Flask drunk twice [unknown]. Test: drink the second 4s after the first. The buff ending 12s after the first drink means refresh; 16s means extend; higher damage during the overlap means stack.
- Whether shields from Resistance, Onyx, potions and classes pool or replace each other [unknown]. Test: note the shield bar with each alone, then together.

## Status effects on enemies

### Takeaway
Flame, Frost, Poison and Bleed are counted in stacks that hits and abilities add to. Maximum stacks, duration and whether a new stack refreshes the timer are unknown. Old tests give low-level tick damage only. Documented boss resistance covers stuns and Wind Gust, not damage over time.

### Cited Findings
**Evidence of numeric stacks**
- Frost Blade applies 4 stacks close and 3 far ([page](https://pixelblade.fandom.com/wiki/Frost_Blade)); Viper Fangs up to 6 poison stacks ([page](https://pixelblade.fandom.com/wiki/Viper_Fangs)); Eye of Smite rises from 1 to 2 Bleed stacks per strike ([page](https://pixelblade.fandom.com/wiki/Eye_Of_Smite))
- Elemental Warden adds an extra stack and spreads at 3+ — [Classes](https://pixelblade.fandom.com/wiki/Classes)
- On players, Elk lowers these effects by 1 a second ([Elk](https://pixelblade.fandom.com/wiki/Elk_Armor)) and Shroom Milk removes up to 10 stacks ([Potions](https://pixelblade.fandom.com/wiki/Potions))

| Effect | What it does | Known numbers |
|---|---|---|
| Flame | Damage over time | Banner I ~6.7% per tick, ~20% per application (3 ticks); II ~13.3% per tick [tested, 2025, [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)] |
| Poison | Damage over time | Banner I ~7.5% per tick, ~15% per application (2 ticks) [tested, 2025, [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)] |
| Frost | Low damage plus a slow that grows per stack, including attack speed ([Polar Ring](https://pixelblade.fandom.com/wiki/Polar_Ring)) | Banner I ~2.5% per tick, ~10% per application (4 ticks) [tested, 2025, [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)] |
| Bleed | Added with World 4, v1.13.0 [dev, [patch notes](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)] | Chance per hit is a weapon stat, e.g. 57.5% on max [Blood Moon](https://pixelblade.fandom.com/wiki/Blood_Moon); damage unknown |
| Freeze | Frozen solid | [Black Ice](https://pixelblade.fandom.com/wiki/Black_Ice): 2s |
| Stun | Stops the enemy | [Ghost Katana](https://pixelblade.fandom.com/wiki/Ghost_Katana) 0.5s; [Shamshir](https://pixelblade.fandom.com/wiki/Shamshir) describes a build-up, 2 rising to 3 per dash |
| Vulnerable | Attacks deal double damage (COUNTER) | After a parry ([Combat](https://pixelblade.fandom.com/wiki/Combat)); [Void Daggers](https://pixelblade.fandom.com/wiki/Void_Daggers) 1.5s |
| Smite | Lightning | Book: 20% chance, stun, 50% base damage ([Books](https://pixelblade.fandom.com/wiki/Books)). Paladin: 15% chance, +50% weapon damage, chains to 3 ([Classes](https://pixelblade.fandom.com/wiki/Classes)) |
| Soak | Not explained | Only trace: Atlantis "Soak dmg increase x0.2 -> x0.25"; the page also labels its damage Frost — [Atlantis](https://pixelblade.fandom.com/wiki/Atlantis) |
| Mark | Weapon-specific | [Sky Watcher](https://pixelblade.fandom.com/wiki/Sky_Watcher) +25% per card; [Cursed Guillotine](https://pixelblade.fandom.com/wiki/Cursed_Guillotine) kills basic enemies under 25% health, others take heavy damage |
| Fractured time | Chronos Blade only | 3 stacks at first (4 at tier 6), +1 a second; 25% blade damage per stack, 30% at tier 3+ — [Chronos Blade](https://pixelblade.fandom.com/wiki/Chronos_Blade) |
| Ink | Ink Gauntlets only | Punching an inked enemy bursts through those behind it — [Ink Gauntlets](https://pixelblade.fandom.com/wiki/Ink_Gauntlets) |

Tick counts are my division of the two tested figures.

- Treat the [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview) Frost II figure (~64.8% per application) as unreliable: it is higher than its own Frost III (~40%) and IV (~60%)
- Element Circle timing conflicts: [Element Ring](https://pixelblade.fandom.com/wiki/Element_Ring) says every 1.2s, faster with upgrades; [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview) says ~1.5s at level 1 falling to 1.2s, but also lists a ~0.6s total reduction, which would give 0.9s
- Elements and Rage Spirits bypass armored enemies [tested, 2025] — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview); the wiki says flame bypasses shields — [Element Ring](https://pixelblade.fandom.com/wiki/Element_Ring)

**Bosses**
- "RESISTED" shows when stunning certain bosses such as the Gatekeeper — [Combat](https://pixelblade.fandom.com/wiki/Combat). Blood Demons, the Crimson Abyss mini-bosses and Korth are stun-resistant — [Crimson Abyss](https://pixelblade.fandom.com/wiki/Crimson_Abyss)
- Wind Gust does not pull bosses — [Books](https://pixelblade.fandom.com/wiki/Books). Black Star's Black Hole did [tested, 2025] — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview)
- Element Circle did not work on Maneater or Atticus in v1.6.1 [tested] — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview). Maneater was later fully revamped and Atticus polished, so this may be outdated — [patch notes](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)

### Inferences
- I found no claim that bosses in general are immune to Flame, Frost, Poison or Bleed.

### Gaps
- Stack caps, duration, and refresh versus separate timers [unknown]. Test: on a high-health enemy, apply one stack and time its ticks, then add a second midway. One longer run of ticks means refresh; overlapping or larger ticks mean separate or added stacks.
- Bleed damage, frost slow per stack and stun build-up threshold [unknown].
- Whether elements affect every boss now [unknown]. Test: hit Gatekeeper, Maneater, Atticus and Korth with each element and look for tick numbers.
- Whether damage over time scales with crit, Berserk or Overhead [unknown]. Only the ring Damage stat is documented as excluded.
- Whether a weapon's Flame, Frost or Poison percentage is a chance or a damage share [unknown]: Bleed is labelled "Chance", but [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/htmlview) treats older elemental percentages as damage multipliers.
