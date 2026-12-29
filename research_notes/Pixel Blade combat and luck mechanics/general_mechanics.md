# Pixel Blade: general game mechanics (excluding attack speed, damage formula, effect stacking, luck)

State as of 2026-12-29. Live build: the Roblox listing says 2.6.0 and was updated 2026-12-28; the Fandom main page shows 2.6.1 patch notes (posted 2026-12-23).

**Evidence labels:** [DEV] developer text (Roblox listing/event API, or patch notes transcribed by a wiki). [WIKI] stated by a wiki, no test shown. [TESTED] player states they tested it. [INFERRED] my reasoning. [UNKNOWN] nothing found.

**Sources and how far to trust them**
- **Fandom** = pixelblade.fandom.com. Page ages differ a lot: Guide to Defense 2025-07-01, XP 2025-09-21, Spirits 2025-11-27, Raids 2025-12-03, Combat 2026-03-08, Armory 2026-04-24, Enemies 2026-05-20, Passes 2026-09-25, FAQ 2026-10-01, Levels 2026-10-18, Potions 2026-11-07, UpgradeRequirements template 2026-12-08, Classes 2026-12-11, Books 2026-12-26 (dates from the Fandom revision API).
- **PBW** = pixelblade.wiki, a separate, newer community wiki. Its Levels, Spirits, Relic and Hell Raid pages say they are adapted from Fandom, so agreement there is NOT independent. Its Beginner's Guide (1gneous / Moros Darkrend, 2026-11-23), Items (2026-11-23), item pages and Patch Notes add new material. Its Raids page has suspiciously generic boss names and "parry windows"; treat as low confidence.
- **Kennot sheet** = fan spreadsheet, author says values are self-tested unless noted. Frozen at v1.6.1 to autumn 2025, so pre-2.0.
- Auto-generated guide sites (roonby, pixelbladewiki.wiki, bloxpow) gave no usable mechanic numbers.
- Refused access, not worked around: YouTube video pages (captcha), progameguides and bloxinformer (403). Discord is where official notes are posted; not accessible.

## Energy: maximum, recovery, ability costs, cooldowns

### Takeaway
"Energy" and "Stamina" are the same bar. It pays for dashes, weapon abilities and spear/dagger lunges. Max Energy and "Energy Recovery" are armor stats, but no source states the unit of recovery or the energy cost of a dash.

### Cited Findings
- [WIKI] Three things use it: dashing, weapon abilities, and lunging (spears, dual daggers). The bar is hidden until used. — [PBW Beginner's Guide](https://pixelblade.wiki/wiki/Getting_Started)
- [WIKI] The Stamina banner's "+Recovery" means Energy Recovery, not ability cooldown. — [Kennot sheet, Upgrades](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- [WIKI] Max Energy is fixed on every tier for older armors: 75 (Iron, Gold, Elden, Chainmail) to 130 (Crystal). — [Crystal Armor](https://pixelblade.fandom.com/wiki/Crystal_Armor), [Iron Armor](https://pixelblade.fandom.com/wiki/Iron_Armor)
- [WIKI] Vaulted and Mythical armors gain Max Energy with tier; Vaulted also gain Recovery at T6:

| Armor | Max Energy | Energy Recovery | Source |
|---|---|---|---|
| Halo | 150 to 195 | 5.5 to 6.9 | [link](https://pixelblade.fandom.com/wiki/Halo) |
| Void Reaper | 120 to 144 | 5.5 to 6.9 | [link](https://pixelblade.fandom.com/wiki/Void_Reaper) |
| Raven | 200 to 260 | 7.0 to 8.8 | [link](https://pixelblade.fandom.com/wiki/Raven_Armor) |
| Chronos | 220 to 286 | 7.0 to 8.8 | [link](https://pixelblade.fandom.com/wiki/Chronos_Armor) |
| Elk (Mythical) | 190 to 228 | 6 (fixed) | [link](https://pixelblade.fandom.com/wiki/Elk_Armor) |
| Valor (Mythical) | 195 to 234 | 6 (fixed) | [link](https://pixelblade.fandom.com/wiki/Valor_Armor) |
| Mushroom | 125 | 5 | [link](https://pixelblade.fandom.com/wiki/Mushroom_Armor) |
| Poseidon | 130 | 5 | [link](https://pixelblade.fandom.com/wiki/Poseidon_Armor) |

- **Modifiers to max or recovery** [WIKI]
  - Stamina banner: +25% max and +20% regeneration per level. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
  - Healer classes +15% Max Energy. — [Classes](https://pixelblade.fandom.com/wiki/Classes)
  - Wings enchant -20% max; Necromance -10% regeneration per level; Elixir +5% ability energy cost per level; Stamina Spirits +250% energy from spirits per level. — [Books](https://pixelblade.fandom.com/wiki/Books)
- [TESTED, 2025] Ring formulas at quality Q: Energy Recovery (Power) 0.1605Q + 11.96 %; Max Energy (Power) 0.16Q + 10 %; Max Energy (Serpent) 0.2289Q + 9.1 %; Dash Energy Cost (Shadow) -0.28Q - 10 %. — [Kennot sheet, Ring Details](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- **Ability costs** [WIKI] run about 10 to 40 energy: Dead Stick 10 / 4s; Ghost Katana ~10 / 6s; Mace 15 / 7s; Black Ice 20 / 8s; Void Daggers 25 / 8s; Volt 25 / 10s and 25 / 18s; Ink Gauntlets 30 / 18s and 18 / 9s; Chronos 25 / 17s and 25 / 22s; Frostbite 40 / 22s; Vampire Axe 40 / 20s. — e.g. [Volt](https://pixelblade.fandom.com/wiki/Volt), [Chronos Blade](https://pixelblade.fandom.com/wiki/Chronos_Blade), [Frostbite](https://pixelblade.fandom.com/wiki/Frostbite)
- [WIKI] Hellscape's 63.75 to 67.5 is labelled an estimate on the page itself. Many weapons still say TBD (Blood Moon, Eye of Smite, Atlantis, Cursed Guillotine, Vertebral Sword, Scarlet's Rose). — [Hellscape Scythe](https://pixelblade.fandom.com/wiki/Hellscape_Scythe)
- [DEV] v1.13.2 (Jan 2026) "reduced energy cost from most abilities" and raised Hellscape's cost. Costs recorded before then may be too high. — [Fandom main page history](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)
- **Cooldown reduction sources:** Recovery banner, rings (Power, Polar, Ghost), Healer classes -15%, Shadow Sword's team buff. Increases: Berserk +15% per level, Ability Strength +6% per level. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started), [Classes](https://pixelblade.fandom.com/wiki/Classes), [Books](https://pixelblade.fandom.com/wiki/Books)
- [TESTED, 2025] Ability Cooldown rings: Power -0.179Q - 12.1 % (-33.2% at Q118); Polar -0.15Q - 10 % (-27.7% at Q118). — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- [WIKI] Recovery does not affect Ghost Katana's ability, or Necromancer Blade (2025). — [Ghost Katana](https://pixelblade.fandom.com/wiki/Ghost_Katana), [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- [DEV] With the Equip Anywhere pass, abilities start on cooldown after a swap. — [Roblox game-pass API](https://apis.roblox.com/game-passes/v1/universes/6161049307/game-passes?passView=Full&pageSize=100)
- **CONTRADICTION, Recovery banner:** -10/-20/-30/-40% (PBW, Nov 2026) vs ~66% at max, down from 75% after an unannounced Aug 2025 change (Kennot). Different eras; use the newer value, flagged unverified. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started); [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- **CONTRADICTION, who raises energy:** PBW says only Vaulted and Mythical armor "raise" capacity and only Vaulted raises recovery. This fits per-tier growth; non-Vaulted armors still have different fixed values. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)

### Inferences
- [INFERRED] Energy Recovery is probably energy per second, but no page says so. Show the raw number without "/s".

### Gaps
- [UNKNOWN] Recovery unit, any delay before regeneration, dash energy cost, whether cooldown starts at cast or at the end, any cooldown-reduction cap, and how reductions combine.

## Defence and movement

### Takeaway
HP never regenerates on its own. Ground dashes have i-frames, air dashes do not. A parry gives a stun plus a window of 2x damage. No source gives the parry window, dash cooldown, or dash i-frame length in seconds.

### Cited Findings
**Health**
- [WIKI] HP does not regenerate; banners, potions, spirits and campfires restore it. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- [TESTED, 2025] In-run health gains scale from the armor's level-1 HP, not its current level: +10% per ordinary level-up and +20% per Health Boost. — [Kennot sheet, Game Notes](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- [WIKI] Newer value for Health Boost: +20 / 35 / 50 / 70%. Base not stated. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- [WIKI] Max-HP modifiers: Tank classes +15%, DPS classes -10%, Reaper -20%, Greed -20% per level, Aerodynamic -20% per level. Fandom treats these as additive and warns not to reach -100% in total, which leaves you at 1 HP. — [Weapons](https://pixelblade.fandom.com/wiki/Weapons)
- [WIKI] World 4 "Infestation" removes max HP until a campfire. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)

**Shields**
- [WIKI] Resistance: passive regenerating 15% shield per level. Onyx: 20%, restores every 30s. Knight/Paladin block with sword or greatsword: stops projectiles, other hits cut to 25% damage, 25% slower walking. — [Books](https://pixelblade.fandom.com/wiki/Books), [Abilities](https://pixelblade.fandom.com/wiki/Abilities), [Classes](https://pixelblade.fandom.com/wiki/Classes)

**Dash**
- [WIKI] Ground dash: short, i-frames, a dodged hit shows "0". Air dash: much farther, no i-frames. I-frames fail against UNDODGEABLE attacks. — [Combat](https://pixelblade.fandom.com/wiki/Combat)
- [WIKI] Dashes work as recharging charges: Elden +1 dash and 20% farther; Reaper +1 dash and -15% dash cost; Perry sells +1 max dash in a run for 250 Coins; Warrior has a 50% chance to refund a dash per spirit. — [Abilities](https://pixelblade.fandom.com/wiki/Abilities), [Classes](https://pixelblade.fandom.com/wiki/Classes), [Perry](https://pixelblade.fandom.com/wiki/Perry_The_Traveling_Merchant)
- [WIKI] Resistance slows dash regeneration 20% per level. [TESTED, 2025] Dash Cooldown rings: Shadow -0.2319Q - 6.8 %; Timeless -0.2071Q - 5.24 %. — [Books](https://pixelblade.fandom.com/wiki/Books); [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)

**Parry**
- [WIKI] Input F or right-click. Success makes the attacker VULNERABLE; hits then show COUNTER and deal double damage. UNDODGEABLE attacks cannot be parried. — [Combat](https://pixelblade.fandom.com/wiki/Combat)
- [WIKI] A parry applies 2 Stun stacks. You cannot attack for a moment while parrying. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- [WIKI] Only scythes, light swords and greatswords can parry. Spears lunge instead: fast = 1 Stun stack, fully held = 2; costs energy, no protection. Dual daggers pounce, hitting twice at 3x weapon damage each. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- [DEV] v2.2.0 (Oct 2026) removed parry from Dual Blades. — [PBW Patch Notes](https://pixelblade.wiki/wiki/Patch_Notes)
- [WIKI] Modifiers: Cripple +100% parry stun length per level and 25% weapon damage on parry; Warrior +50% vulnerable time; Reaper 25% chance of +15% attack speed and damage for 3s. — [Books](https://pixelblade.fandom.com/wiki/Books), [Classes](https://pixelblade.fandom.com/wiki/Classes)
- [WIKI] Some bosses resist stun: all Crimson Abyss mini-bosses and Korth. — [Crimson Abyss](https://pixelblade.fandom.com/wiki/Crimson_Abyss)

**Spirits**
- [WIKI] Each gives movement speed and a small heal. Base capacity 2; the banner adds +1 per level to 6, or 7 with the Void set. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started), [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- [TESTED, 2025] Base heal per spirit is about 1.25%. — [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- **CONTRADICTION, blocking:** Fandom says any random spirit is consumed to block part of a hit, and a Boss Spirit counts as two. PBW's guide says only Boss Spirits block, absorbing the whole hit. PBW's own Spirits page repeats the Fandom version (it is adapted from it). Unresolved. — [Fandom Spirits](https://pixelblade.fandom.com/wiki/Spirits); [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started); [PBW Spirits](https://pixelblade.wiki/wiki/Spirits)

**Healing, campfires, revives**
- [WIKI] Campfires sit between chapters and restore health and energy. Magnet cuts campfire healing 20% per level. — [Maps](https://pixelblade.fandom.com/wiki/Maps), [Books](https://pixelblade.fandom.com/wiki/Books)
- [WIKI] A revive restores full HP and costs 25 Robux. [DEV] VIP gives infinite revives but "1 per run". Perry sells an auto-revive for 300 Coins. Pharaoh Armor revives at 20% HP with 3s immunity. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started); [Roblox game-pass API](https://apis.roblox.com/game-passes/v1/universes/6161049307/game-passes?passView=Full&pageSize=100); [Perry](https://pixelblade.fandom.com/wiki/Perry_The_Traveling_Merchant); [Abilities](https://pixelblade.fandom.com/wiki/Abilities)
- [DEV] Since v2.2.0 dead players get no loot. — [PBW Patch Notes](https://pixelblade.wiki/wiki/Patch_Notes)

**Movement speed**
- [WIKI] It is an armor stat that does not change with tier: 17 (Iron, Gold, Bear, Cactus) to 24 (Dragonfly). Mythicals: Elk 19, Valor 23. Celestial Dragon 21. — [Iron](https://pixelblade.fandom.com/wiki/Iron_Armor), [Dragonfly](https://pixelblade.fandom.com/wiki/DragonFly_Armor), [Valor](https://pixelblade.fandom.com/wiki/Valor_Armor), [Celestial Dragon](https://pixelblade.fandom.com/wiki/Celestial_Dragon_Armor)
- [WIKI] Modifiers: Speed enchant +15% per level, Smite -10%, Tank classes negative (see slots section). — [Books](https://pixelblade.fandom.com/wiki/Books)

### Inferences
- [INFERRED] Speed is probably Roblox WalkSpeed in studs per second (platform default 16). One Fandom page labels it "Walk Speed", but no source states the unit.

### Gaps
- [UNKNOWN] Parry window, parry stun and vulnerable duration in seconds, dash count at base, dash recharge time, i-frame length, speed per spirit, campfire heal percentage, whether percentage HP or speed modifiers add or multiply beyond Fandom's additive warning.

## Build slots and the mythical slot

### Takeaway
The game does have a "Mythical Slot", but I found only one written sentence about it, and it does not say what an item in the slot provides. Whether it gives stats, passive, ability or a mix is UNKNOWN and should not be guessed in the planner.

### Cited Findings

| Slot | Count | Status | Source |
|---|---|---|---|
| Mythical | At least 1; plural "slots" in a video title | Existence [WIKI]; count and rules UNKNOWN | [UpgradeRequirements template](https://pixelblade.fandom.com/wiki/Template:UpgradeRequirements) |
| Weapon | 1 active; swapping mid-run needs Equip Anywhere | [DEV] for the pass; "1" is INFERRED | [Roblox game-pass API](https://apis.roblox.com/game-passes/v1/universes/6161049307/game-passes?passView=Full&pageSize=100) |
| Armor | 1 | INFERRED, never stated | [Armory](https://pixelblade.fandom.com/wiki/Armory) |
| Rings | UNKNOWN | No page gives a number | [Rings](https://pixelblade.fandom.com/wiki/Rings) |
| Potions | 2 (second at level 30); 3 with Alchemist | [WIKI] | [Levels](https://pixelblade.fandom.com/wiki/Levels), [Classes](https://pixelblade.fandom.com/wiki/Classes) |
| Class | 1 active, up to 3 stored; switch in the lobby | [DEV] | [Fandom main page, v2.4.0](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history) |
| Enchants | One book per weapon and one per armor; up to 6 enchantments merged in one book; weapon and armor enchants cannot share a book | [WIKI]; "one book" is INFERRED from the single box | [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started), [FAQ](https://pixelblade.fandom.com/wiki/FAQ) |
| Companion | Cosmetic only, no stats | [WIKI] | [Companions](https://pixelblade.fandom.com/wiki/Companions) |

- **Mythical slot, full text found** [WIKI, 2026-12-08]: "Molten Obsidian is a Mythical-only currency, and Mythical gear needs a Mythical Slot to equip. Mythical caps at Tier 5." No source or test is given. — [UpgradeRequirements template](https://pixelblade.fandom.com/wiki/Template:UpgradeRequirements)
- A video titled "The Mythical Slots are OP in Pixel blade" (TheChickenMan, also a wiki tier-list editor) probably answers the question. YouTube served a captcha, so only the title is confirmed. — [video](https://www.youtube.com/watch?v=TgapCyQw2Dw)
- [WIKI] Mythical weapons have abilities at T1 and T3; Mythical armors have passives at T1 and T3. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- [DEV] Class slots are bought with dice. [WIKI] 10 dice for the first extra, 20 for the second. — [Classes](https://pixelblade.fandom.com/wiki/Classes)
- [WIKI] Set bonus: Void Reaper with Void Reaver gives +1 Spirit Capacity. — [Void Reaper](https://pixelblade.fandom.com/wiki/Void_Reaper)

**Contradictions**
- **Potion use limit:** max 3 uses per run (Fandom, 2025 sheet) vs unlimited uses with 15 to 25s cooldowns (PBW, Nov 2026). PBW is newer. — [Potions](https://pixelblade.fandom.com/wiki/Potions); [PBW Items](https://pixelblade.wiki/wiki/Items)
- **Potion values:** Health Flask 20% vs 12% HP. Energy Flask 10% HP + 50% energy vs 6% + 30%. — same two pages
- **Tank class speed:** -5% (Fandom, Dec 11) vs -10% (PBW, Dec 2). **Paladin aura:** 40 vs 15 studs. — [Fandom Classes](https://pixelblade.fandom.com/wiki/Classes); [PBW Classes](https://pixelblade.wiki/wiki/Classes)
- **Enchanting unlock:** "Enchanting unlocks at level 50" (PBW Guide) vs level 50 is only for merging books (Fandom and PBW Levels). — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started); [Levels](https://pixelblade.fandom.com/wiki/Levels)

### Inferences
- [INFERRED] A separate slot implies a mythical is worn alongside normal gear, but this is not confirmed.

### Gaps
- [UNKNOWN] Mythical slot: stats, passive, ability or all; one slot or separate weapon and armor slots; how it unlocks; whether enchants apply there; whether a mythical can also go in a normal slot.
- [UNKNOWN] Number of equipped rings.
- **Fastest fix:** one in-game check. Note HP, speed and energy, put a mythical armor in the slot, and compare.

## Upgrades: tiers, copies, obsidian, coins, XP

### Takeaway
The current Fandom table states each row is the cost to upgrade INTO that tier, so costs are per tier and should be summed. T1 is owning the item. XP is gained, not spent.

### Cited Findings
- [WIKI, 2026-12-08] Copies / Coins / XP gained per tier — [UpgradeRequirements template](https://pixelblade.fandom.com/wiki/Template:UpgradeRequirements)

| Rarity | Max tier | Copies per tier (T2 onward) | Coins per tier | XP per tier |
|---|---|---|---|---|
| Common | 9 | 8, 20, 45, 85, 150, 250, 550, 1250 | 0, 10, 10, 25, 25, 50, 100, 125 | 250 |
| Rare | 8 | 4, 10, 20, 40, 65, 110, 250 | 10, 20, 20, 25, 50, 100, 150 | 500 |
| Epic | 7 | 3, 8, 12, 30, 55, 100 | 150, 150, 250, 250, 400, 600 | 1,500 |
| Legendary | 6 | 2, 4, 7, 12, 15 | 500, 500, 750, 750, 1250 | 4,000 |
| Vaulted | 6 | 2, 1, 2, 1, 1 | 1000, 1000, 1500, 2000, 2000 | 4,000 |
| Mythical | 5 | 2, 1, 1, 1 | 1250, 1750, 2500, 3750 | 6,000 |

- [WIKI] Mythical upgrades also cost Molten Obsidian: 30, 48, 72, 102. — same template
- [WIKI] Forging a Mythical (T1): 3 relic pieces, 100 Molten Obsidian, 2,500 Stardust. — [Relic](https://pixelblade.fandom.com/wiki/Relic)
- [WIKI] Upgrading armor raises only HP, except Vaulted (also energy and recovery). Mythical pages show energy rising too, so that sentence is incomplete. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started); [Elk Armor](https://pixelblade.fandom.com/wiki/Elk_Armor)
- [WIKI] Rings: level 1 to 8, +4 quality per level, max quality 118. — [Rings](https://pixelblade.fandom.com/wiki/Rings), [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)

**Ability and passive unlock tiers**
- [DEV] Since v1.16.0 (Feb 2026) weapon abilities unlock at level 1 instead of 2. — [Fandom main page history](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)
- [WIKI] Current: Common to Legendary weapons T1; Vaulted T2 and T4; Mythical T1 and T3. Legendary and World 5 armor passives T2; Vaulted armor T2 and T4; Mythical armor T1 and T3. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- **OUTDATED:** Fandom's Abilities page and Guide to Defense still say level 2 for weapons. — [Abilities](https://pixelblade.fandom.com/wiki/Abilities)

**Contradictions**
- **Per tier or not:** PBW's guide says "one duplicate per upgrade", against every cost table. Likely loose wording. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- **Vaulted copies vary by page:** Chronos Armor lists 1 for T2, the shared table lists 2. For Celestial Dragon, Fandom gives 2,1,2,1,1 and PBW gives 1,2,1,2,2 for T2 to T6. — [Chronos Armor](https://pixelblade.fandom.com/wiki/Chronos_Armor); [Fandom](https://pixelblade.fandom.com/wiki/Celestial_Dragon_Armor); [PBW](https://pixelblade.wiki/wiki/Celestial_Dragon)
- **Celestial Dragon HP:** Fandom lists 5410 HP / 243 energy as tier 1; PBW shows that is tier 6 (T1 = 2739 HP / 187 energy). — same two pages
- **Mythical tier count:** Volt and Dragon Spear pages say "six-tier"; tables and the template stop at 5. — [Volt](https://pixelblade.fandom.com/wiki/Volt)
- **Valor Armor HP:** the stat table says 2880 to 4824 (PBW agrees); the page text says 3280 to 5160 and energy 120 to 144. Use the table. — [Fandom Valor](https://pixelblade.fandom.com/wiki/Valor_Armor); [PBW Valor](https://pixelblade.wiki/wiki/Valor_Armor)
- **Ring refine cost per level:** 75/150/300/600 Stardust (Fandom, sheet) vs 50/100/200/350 (PBW, Nov 2026). — [Fandom Rings](https://pixelblade.fandom.com/wiki/Rings); [PBW Rings](https://pixelblade.wiki/wiki/Rings)

### Inferences
- [INFERRED] Vaulted (2,1,2,1,1) and Mythical (2,1,1,1) go down between tiers, so they cannot be cumulative totals. Legendary and below only rise, so for them the per-tier reading rests on the template's wording alone.
- [INFERRED] Totals to max if per tier (T1 copy not included):

| Rarity | Copies | Coins | XP gained | Obsidian |
|---|---|---|---|---|
| Common | 2,358 | 345 | 2,000 | 0 |
| Rare | 499 | 375 | 3,500 | 0 |
| Epic | 208 | 1,800 | 9,000 | 0 |
| Legendary | 40 | 3,750 | 20,000 | 0 |
| Vaulted | 7 | 7,500 | 20,000 | 0 |
| Mythical | 5 | 9,250 | 24,000 | 252 (352 with forging) |

### Gaps
- No developer source or recorded test confirms copies are consumed per tier. What counts as a Mythical "copy" (a second full forge or relic parts) is not explained.

## Difficulty scaling, player count, raids, armored enemies

### Takeaway
Heroic and Nightmare raise enemy health and damage, and Nightmare adds Armor, but no source publishes multipliers. More players raise enemy health; the campaign and raid sources differ on damage.

### Cited Findings
- [WIKI] Each world has Normal, Heroic, Nightmare, unlocked in order. Values are only words ("Low", "Very High"). — [Enemies](https://pixelblade.fandom.com/wiki/Enemies)
- [WIKI] Enemies rise 1 to 2 levels per cleared room, gaining health and damage. — [Enemies](https://pixelblade.fandom.com/wiki/Enemies)
- [TESTED, 2025, small sample] Ghoul, World 3 Normal: 32.7, 35.4, 38.1, 40.8, 43.5 damage at levels 2 to 6, i.e. a flat +2.7 per level. HP estimates were erratic and the author says he did not understand them. — [Kennot sheet, EnemyTestData](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- [WIKI] Nightmare enemies have Armor, new names and (Worlds 3 and 4) unique abilities. Elements, Rage Spirits and Bleed bypass armor. — [Enemies](https://pixelblade.fandom.com/wiki/Enemies), [Upgrade Banners](https://pixelblade.fandom.com/wiki/Upgrade_Banners), [Kennot sheet](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/), [PBW FAQ](https://pixelblade.wiki/wiki/FAQ)
- [WIKI] Random modifiers: Burning, Freezing, Poison, Shielded, Swift, Strong (knockback), Damage+, Atk Speed. Strength can be 1.5x, 2x, 4x or 8x (last two rare); more common on Heroic. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- [WIKI] Campaign: enemy health rises with players and stays raised if they leave or die; damage does not. — [FAQ](https://pixelblade.fandom.com/wiki/FAQ)
- [WIKI] Raids: more players mean "stronger, tankier enemies". This differs from the campaign rule; the modes may differ. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- [DEV] Campaign party up to 4. [WIKI] Raids up to 6. — [Roblox listing](https://www.roblox.com/games/18172550962/Pixel-Blade); [Raids](https://pixelblade.fandom.com/wiki/Raids)
- [DEV] v2.0.4: quest materials drop x1.25 on Heroic and x1.5 on Nightmare; friends bonus +10/15/20% drop chance with 1/2/3+ friends. — [PBW Patch Notes](https://pixelblade.wiki/wiki/Patch_Notes)
- **Raids (current)** [DEV] v2.4.0: boss arrives at wave 15 instead of 20; tree upgrades every 3 waves (Shroom Minions, Projectile Shield, Spirit Boost, Healing Roots, Thorns). — [Fandom main page history](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)
- **OUTDATED:** Fandom Raids (Dec 2025) describes a 60-wave goal; PBW describes 20 waves then endless. Both predate v2.4.0. — [Fandom Raids](https://pixelblade.fandom.com/wiki/Raids); [PBW Raids](https://pixelblade.wiki/wiki/Raids)
- **Hell Raid** [WIKI]: ended event (2026-05-29 to 06-28), level 10+, survival instead of tree defense. No scaling numbers. — [Hell Raids](https://pixelblade.fandom.com/wiki/Hell_Raids)
- [DEV] v2.6.1: Frost King Invasion enemies "gain strength more slowly". — [Fandom main page](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki)

### Inferences
- [INFERRED] The Ghoul data fits damage = 27.3 + 2.7 x level for that one enemy. Do not generalise.

### Gaps
- [UNKNOWN] Health and damage multipliers for Heroic and Nightmare, health per extra player, the armor formula or value, and raid wave scaling.

## Levels, XP and unlock requirements

### Takeaway
Player level gives no stats. It gates worlds, potion slots, fishing and book merging. No source lists a level requirement to equip any weapon or armor.

### Cited Findings
- [WIKI] Levels give no stats; 500 Coins every 5 levels. — [Levels](https://pixelblade.fandom.com/wiki/Levels)
- [WIKI] Unlocks: 5 potion stand; 10 Ancient Sands; 20 Haunted Tundra and Fishing Island; 30 Crimson Abyss and potion slot 2; 40 Sunken Depths; 50 merging books. — [Levels](https://pixelblade.fandom.com/wiki/Levels)
- [WIKI] The armor enchant box unlocks at armor level 2. — [FAQ](https://pixelblade.fandom.com/wiki/FAQ)
- [TESTED, 2025, v1.6.1] XP per level: 300 (1 to 2), 550 (3 to 9), 1,000 (10 to 24), 5,000 (25 to 30). Reaching the end of level 30 totals 49,450. May have changed since. — [Kennot sheet, Game Notes](https://docs.google.com/spreadsheets/d/1NXE4ryqe67pTsxlNRfBQnLbKL_q0QSKKYOs9LDluwy0/)
- [WIKI] In-run XP is a separate bar shared by the party; each level-up offers 3 banners, each up to 4 levels. — [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)

**Contradictions**
- **World unlocks:** player level (Fandom Levels and FAQ) vs beating the previous world on Heroic, and Mill's questline for World 5 (PBW Guide). v2.0.4 shows an "unlock checklist" for locked worlds, so both may apply. — [Levels](https://pixelblade.fandom.com/wiki/Levels); [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started); [PBW Patch Notes](https://pixelblade.wiki/wiki/Patch_Notes)
- **Raid access:** Fandom says level 8 is required and, in the same paragraph, "regardless of their level". PBW says after part of Clyde's questline. — [Raids](https://pixelblade.fandom.com/wiki/Raids); [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)
- **Potions:** level 5 (Fandom) vs Clyde's questline (PBW Guide). — same pages
- **Banners per run:** about 9 to 10 (2025) vs 12 to 13 or more (Nov 2026). — [Guide to Defense](https://pixelblade.fandom.com/wiki/Guide_to_Defense); [PBW Guide](https://pixelblade.wiki/wiki/Getting_Started)

### Gaps
- [UNKNOWN] XP curve above level 30 and after v2.0; any level gate on the mythical slot.

## Recent updates and what they changed

### Takeaway
The game left alpha with v2.0 on 2026-09-07, and much wiki text predates it. The latest confirmed version is 2.6.1.

### Cited Findings
Event dates are [DEV], from the [Roblox events API](https://apis.roblox.com/virtual-events/v1/universes/6161049307/virtual-events?limit=100). Patch contents are developer notes transcribed by [Fandom's main page history](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history) (F) or [PBW Patch Notes](https://pixelblade.wiki/wiki/Patch_Notes) (P). "Seen" = date the wiki posted it, so the release may be earlier.

| Version | Date | Mechanics changed |
|---|---|---|
| 1.13.2 | seen 2026-01-12 (F) | Most ability energy costs reduced; health potion buffed; enemy stuns reduced |
| 1.16.0 | 2026-02-21 | Weapon ability at level 1 instead of 2 (F) |
| not stated | 2026-03-14 | Void Fishing, enchantments, charms |
| 1.20.0 | 2026-07-05 | Perry the merchant |
| 2.0 | 2026-09-07 | Full release: classes, raid bosses, new lobby and UI |
| 2.0.4 | Sept 2026 (P) | Elemental stacks decay normally; summon cap; friends drop bonus; raid arenas no longer need that world's campaign boss |
| 2.1.0 | 2026-10-11 | World 5, Chronos set |
| 2.2.0 | 2026-10-19 | World 5 Nightmare; no loot when dead; Dual Blades lose parry; Shroom Milk |
| not found (2.3?) | 2026-11-14 | Mythicals, Lost Islands, Sunken Volcano Raid, Serpent set |
| 2.4.0 | 2026-11-29 | Mage, class slots, class pity, Speed and Moon Potions, raid boss at wave 15 (F) |
| 2.5.0 | 2026-12-13 | Guilds |
| 2.6.0 | 2026-12-17 | Celestial Dragon set, Bow of Luna, Frost Invasion (to 2027-01-10) |
| 2.6.1 | seen 2026-12-23 (F) | Invasion enemies nerfed; Bow of Luna pierces small enemies; Mace fix |

- [DEV] v2.4.0 potions, missing from Fandom's Potions page: Speed Potion (80 Coins + 2 fish): +20% move speed, attack speed and max Energy for 10s. Moon Potion (250 Coins + 2 starfish): 15% shield, 5s invisibility, double jump height for 10s. — [Fandom main page history](https://pixelblade.fandom.com/wiki/PIXEL_BLADE_Wiki?action=history)

### Inferences
- [INFERRED] The Mythicals update is probably v2.3: it falls between 2.2.0 and 2.4.0, and a video is titled ["Pixel Blade 2.3 - Update Highlights"](https://www.youtube.com/watch?v=KAhgAFp3HlY). Not confirmed.
- [INFERRED] Fandom pages last edited before 2026-09-07 (Combat, Spirits, Raids, Enemies, XP, Guide to Defense, Rings, Armory) should carry an "unverified since 2.0" flag.

### Gaps
- Full notes for 2.3, 2.5.x and 2.6.0 were not found in text. A video titled ["MYTHICAL BUFFS and FISHING UPDATE"](https://www.youtube.com/watch?v=UkMfhyo6tvc) suggests mythical stats changed after launch, so mythical numbers need a date.
- The 2026-12-28 Roblox update has no notes that I could find.
- For the effect-stacking researcher: [PBW Misc](https://pixelblade.wiki/wiki/Misc) has exact element and bleed formulas written like game code, with no stated origin. Check provenance before use.
