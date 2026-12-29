# Pixel Blade Wiki Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A private, fast Pixel Blade wiki with a build planner, in Docker.

**Architecture:** A sync job fetches and parses the wiki and builds a static Astro site. Caddy serves it behind a password. A small service stores saved builds.

**Tech Stack:** Node 22, TypeScript, Astro, Svelte, Pagefind, Vitest, Playwright, better-sqlite3, Caddy, Docker Compose. Use current stable releases and commit the lockfile.

**Changed 2026-12-29** after the research report and the owner's answers. Work inline (superpowers:executing-plans). Stop after Task 4 and show the owner real data.

**Spec:** `docs/superpowers/specs/2026-12-29-pixel-blade-wiki-design.md`

## Global Constraints
- Visitors' browsers never contact Fandom.
- pixelblade.wiki: only `/wiki/<page>`, never `/w/`; once a day, 2 seconds between requests.
- Never work around a wiki block. On 403/429, keep the last good site and log it.
- No scripts or `on*` attributes from wiki HTML reach the output.
- Colours, breakpoint (900px) and copy exactly as the spec says.
- Every task: write the test, see it fail, implement, see it pass, commit.

## Review Focus
1. A wiki template changes shape: the page is logged and skipped, the build succeeds (Task 3).
2. A tier has no stats or does not exist: shown as unknown, no crash (Tasks 3, 6).
3. The wiki blocks or times out mid-sync: old site stays (Task 4).
4. A sale window ends between builds: label flips to "Off sale" (Task 6).
5. A saved link names a removed item: rest of build loads with a notice (Task 8).

## Files
`sync/src/{api,parse,sanitize,run}.ts`, `site/src/{pages,components,lib}`, `builds/src/{server,store,validate}.ts`, `shared/types.ts`, `docker-compose.yml`, `Caddyfile`.

---

### Task 1: Shared types and DPS
**Files:** Create `shared/types.ts`, `shared/dps.ts`, `shared/clear.ts`, tests, workspace config.
**Produces:**
```ts
type Rarity = 'Common'|'Rare'|'Epic'|'Legendary'|'Mythical'|'Vaulted'
type Source = 'fandom'|'pixelblade.wiki'
interface Tier { stats: Record<string, number>|null; statsSource?: Source; attackSpeed?: {value:number;source:Source;other?:number}; unlocks: string[]; cost: {copies?:number;obsidian?:number;coins?:number;xp?:number} }
interface Item { name:string; kind:'weapon'|'armor'|'ring'; rarity:Rarity|null; weaponType?:string; image?:string; obtain?:string; tiers:Tier[]; saleWindow?:{from:string;to:string} }
function dps(w:{damage:number;speed?:number;critPct:number}, fx?:{damageBonusPct?:number[];critDamageLossPct?:number}): number|null  // rounded; null without speed
function healthRange(hits:number, w:{damage:number;critPct:number}, damageBonusPct?:number[]): {min:number;max:number}
function clearTime(w, enemies:{health:number;count:number}[], opts:{runs:number;random:()=>number;damageBonusPct?:number[]}): {mean:number;low:number;high:number}|null
```
- [ ] Test `dps`: `(26757.5,1.3,36.3)===41098`; `(12083.2,1.3,90)===22777`; bonuses `[80,20]` double it; crit above 100% counts as 100%; `critDamageLossPct:30` at 90% crit gives 18536 for Volt; no speed gives `null`.
- [ ] Test `healthRange`: 1 hit at 17933.1 gives min 0, max 17933.1; 5 hits at 26.6% crit gives 81274 to 101593 (rounded).
- [ ] Test `clearTime`: 200 enemies of 5000 health with Bow Of Luna tier 6 takes 200 hits / 1.3 = 153.8 s; damage beyond a kill is wasted; no speed gives `null`.
- [ ] Run `npx vitest run shared` (FAIL), implement, run (PASS), commit.

### Task 2: Wiki API client
**Files:** Create `sync/src/api.ts`, `sync/src/api.test.ts`.
**Produces:** `listPages(): Promise<{title:string;revid:number}[]>`, `fetchPages(titles:string[]): Promise<{title:string;revid:number;wikitext:string;html:string}[]>`, `class BlockedError extends Error`.
- [ ] Tests with a mocked `fetch`: follows `continue`; batches titles by 50; talk, wall, thread and comment namespaces excluded; 403 and 429 throw `BlockedError`; other errors retry 3 times. Requests carry an honest User-Agent naming this project. Redirects are followed once.
- [ ] `fetchSecondSource(titles): Promise<{title:string;html:string}[]>`: requests only `https://pixelblade.wiki/wiki/...`, waits 2 s between requests, throws `BlockedError` on 403/429, skips 404.
- [ ] Fail, implement, pass, commit.

### Task 3: Parsers
**Files:** Create `sync/src/parse.ts`, `sync/src/parse.test.ts`; use `fixtures/`.
**Consumes:** `Item`, `Tier`. **Produces:** `parseItem(title:string, wikitext:string): Item|null`, `parseFishing(wikitext): {name:string;chance:number;area:string}[]`, `parseWorlds(wikitext): {name:string;bosses:{name:string;nightmare?:string}[]}[]`, plus `parseEnchantments`, `parseRings`, `parseClasses`.
The item data is in `{{Statsbox}}`: `stats-N`, `copy-N`, `obsidianreq-N`, `coinreq-N`, `xpreq-N`, `ability-N`. Lines split on `<br>` or newlines; text lines without `Label: number` are unlocks. Some boxes have no `stats-N` for higher tiers.
- [ ] Tests: `fixtures/atlantis.wikitext` gives 6 tiers, tier 6 damage 19773, crit 61.7, tier 3 frost 15, tier 3 has an unlock containing "x0.25"; `fixtures/mushroom-armor.wikitext` gives 6 tiers, health 3520 to 6776; a box with only `stats-1` and `copy-1..6` gives 6 tiers with tiers 2-6 `stats:null`; garbage input returns `null` without throwing.
- [ ] For fishing, worlds, enchantments, rings and classes: first save the real page wikitext into `fixtures/` (pages `Void Fishing`, `Template:Poles`, `Template:Baits`, `Worlds`, `Sunken Depths`, `Books`, `Rings`, `Classes`), then write tests from what they contain. Worlds check: Nekros has nightmare name "Dark Nekros"; Sunken Depths lists three bosses.
- [ ] Also from page text: rarity, weapon type, sale window ("Dec 17, 2026 - Jan 10, 2027"), where to get it. Label variants map to one name; `NA` is not listed; `3.5*` is 3.5.
- [ ] `sync/src/second.ts`: `parseSecondSource(html)` and `merge(item, second)`: speed per tier, both values kept when they differ; the four items listed as "tier 1" get their real tiers.
- [ ] Coverage check over every real page: list items that failed to parse, so none disappears silently.
- [ ] Fail, implement, pass, commit.

### Task 4: Sanitize, images, atomic publish
**Files:** Create `sync/src/sanitize.ts`, `sync/src/run.ts`, tests.
**Produces:** `sanitize(html:string, links:Map<string,string>): string`, `runSync(opts:{full:boolean}): Promise<'published'|'unchanged'|'failed'>`; output `data/items.json`, `data/pages/*.json`, `public/img/*`.
- [ ] Tests: `<script>`, `onerror=`, `javascript:` links and iframes removed; wiki links rewritten to local paths; a parse failure logs and continues; `BlockedError` or a failed build returns `'failed'` and leaves the current site directory byte-identical.
- [ ] Schedule: hourly `full:false`, daily `full:true`; never two runs at once.
- [ ] Fail, implement, pass, commit.

### Task 5: Theme and shell
**Files:** Create `site/src/styles/tokens.css`, `site/src/components/{Shell,Tabs,Icon,Stars,Search}.astro`.
**Consumes:** `data/*.json`. **Produces:** `<Shell section="weapons|fishing|vaulted|worlds|more" list={...}>`.
- [ ] Playwright: at 390px the five tabs are at the bottom; at 1280px at the top with a list column; no horizontal scroll; Pagefind finds "Kori"; footer says unofficial and CC BY-SA.
- [ ] Fail, implement against `design/screens/`, pass, commit.

### Task 6: Weapon, armor and vaulted pages
**Files:** Create `site/src/pages/{weapons,armors,vaulted}/`, `site/src/components/TierStepper.svelte`, `site/src/lib/sale.ts`.
**Produces:** `saleState(window, today:Date): {onSale:boolean;label:string}`.
- [ ] Tests: `saleState({from:'2026-12-17',to:'2027-01-10'}, 2027-01-10)` is on sale "Until Jan 10"; 2027-01-11 is "Off sale". Stepper opens on the top tier, shows 5 steps for a 5-tier item and 9 without horizontal scroll at 390px, and shows unknown (not zero) for `stats:null`.
- [ ] Fail, implement, pass, commit.

### Task 7: Fishing, worlds, other articles
**Files:** Create `site/src/pages/{fishing,worlds,wiki}/`.
- [ ] Playwright: fishing rows sorted by chance, bar widths proportional within one common track; 26.7% is "Common", 0.267% is "Very rare"; world page shows difficulty tags and bosses in order; every synced article is reachable.
- [ ] Fishing calculator, `site/src/lib/fishing.ts`: 50 spaces at 5% gives 2.5 expected and 92.3% for at least one; 0% luck returns the published odds; odds always sum to 100%; more luck lowers plain fish; results with luck are labelled "estimate".
- [ ] Fail, implement, pass, commit.

### Task 8: Saved builds service
**Files:** Create `builds/src/{server,store,validate}.ts`, tests.
**Produces:** `POST /api/builds` body `{weapon,weaponTier,mythic,armor,armorTier,ring,class,enchants:{name,level}[]}` returns `201 {id}`; `GET /api/builds/:id` returns the build or 404. `encodeId(uuid:string):string` (22 base64url chars).
- [ ] Enemy health reports: `POST /api/hits` body `{world,difficulty,enemy:'small'|'boss',weapon,tier,damageBonusPct,hits}` and `GET /api/hits` (median range and count per world, difficulty and enemy). Unknown names, tiers or hits outside 1 to 1000 give 400. One wild report among five must not move the median out of the others' range.
- [ ] Tests: seven enchantments on one item gives 400; an armor enchantment on a weapon gives 400; round trip; id length 22; non-mythical in `mythic` gives 400; enchant level above max gives 400; unknown item gives 400 on save; body over 4 KB gives 413; no update or delete route; a stored build with a since-removed item still returns 200.
- [ ] Fail, implement, pass, commit.

### Task 9: Build planner
**Files:** Create `site/src/components/Planner.svelte`, `site/src/pages/{planner,b}/`.
**Consumes:** `dps`, items, Task 8 routes.
- [ ] Playwright: only mythicals offered in the Mythical slot; off-sale vaulted hidden until switched on; a seventh enchantment is refused; a mythical armor changes no stats; a mythical weapon shows its own DPS; clear time shown for Sunken Depths Normal and "health unknown" elsewhere; toggling Overhead IV changes DPS with a green or red difference; save yields `/b/<22 chars>` that reloads the same build; a removed item shows a notice; "Add to build" fills the right slot.
- [ ] Fail, implement, pass, commit.

### Task 10: Docker and Caddy
**Files:** Create `Dockerfile`s, `docker-compose.yml`, `Caddyfile`, `.env.example`, `README.md`.
- [ ] `.env.example`: `SITE_PORT` (plain HTTP for HAProxy), `SITE_USER`, `SITE_PASSWORD_HASH` (from `caddy hash-password`). Caddy `basic_auth` covers site and API, bound to 127.0.0.1 unless configured otherwise. Volumes for site output and the database; daily database backup.
- [ ] Verify: `docker compose up -d`; `curl -o /dev/null -w "%{http_code}" localhost` is 401, with credentials 200; stop `sync` and the site still serves; restart keeps saved builds.
- [ ] Document setup and restore in `README.md`, commit.
