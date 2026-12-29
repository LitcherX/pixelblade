<script lang="ts">
  import { untrack } from 'svelte';
  import { DIFFICULTIES, MAX_ENCHANTS, type Build, type Catalogue, type CatalogueItem, type Difficulty, type Enemy, type HealthEstimate } from '../../../shared/build.ts';
  import { ICONS, itemIcon, num, rarityColor, type IconName } from '../lib/look.ts';
  import { addToBuild, effects, estimateClear, levelText, repair, weaponDps } from '../lib/plan.ts';
  import { saleState } from '../lib/sale.ts';
  import type { Rarity } from '../../../shared/types.ts';

  let props: { catalogue: Catalogue } = $props();
  /** Fixed for the life of the page. */
  const catalogue = untrack(() => props.catalogue);

  const DRAFT = 'pixel-blade-build';
  const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
  const savedId = location.pathname.match(/^\/b\/([\w-]+)$/)?.[1];
  const today = new Date();
  const offSale = (i: CatalogueItem) => i.rarity === 'Vaulted' && !saleState(i.saleWindow, today).onSale;
  const find = (name: string | null) => catalogue.items.find((i) => i.name === name);

  function start(): Build {
    const first = catalogue.items.find((i) => i.kind === 'weapon' && !offSale(i)) ?? catalogue.items.find((i) => i.kind === 'weapon')!;
    let build: Build = {
      weapon: first.name, weaponTier: first.tiers.length, mythic: null, mythicTier: null, armor: null, armorTier: null,
      ring: null, ringDamagePct: 0, class: null, enchants: [],
    };
    if (savedId) return build;
    try {
      const draft = localStorage.getItem(DRAFT);
      if (draft) build = repair(JSON.parse(draft) as Build, catalogue).build;
    } catch { /* An unreadable draft is no loss. */ }
    const query = new URLSearchParams(location.search);
    const added = find(query.get('add'));
    if (added) build = addToBuild(build, added, Number(query.get('tier')));
    if (location.search) history.replaceState(null, '', location.pathname);
    return build;
  }

  let build = $state(start());
  let jumping = $state(false);
  let showOffSale = $state(false);
  let notice = $state('');
  let refused = $state<'weapon' | 'armor' | null>(null);
  let link = $state('');
  let saving = $state(false);
  let copied = $state(false);
  let estimates = $state<HealthEstimate[] | null>(null);
  let world = $state(catalogue.worlds.includes('Sunken Depths') ? 'Sunken Depths' : catalogue.worlds[0]!);
  let difficulty = $state<Difficulty>('Normal');
  let enemy = $state<Enemy>('small');
  let hits = $state<number | null>(null);
  let sent = $state('');

  $effect(() => {
    const text = JSON.stringify(build);
    link = '';
    if (!savedId) try { localStorage.setItem(DRAFT, text); } catch { /* Private windows may refuse. */ }
  });

  async function api<T>(path: string, body?: unknown): Promise<{ status: number; data: T & { error?: string } }> {
    const res = await fetch(`/api/${path}`, body === undefined ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    return { status: res.status, data: await res.json() };
  }
  const OFFLINE = 'The server did not answer. Try again in a moment.';

  async function load(id: string) {
    try {
      const { status, data } = await api<Build>(`builds/${id}`);
      if (status !== 200) { notice = status === 404 ? 'This build does not exist. Check the link.' : OFFLINE; return; }
      const fixed = repair(data, catalogue);
      build = fixed.build;
      showOffSale = [build.weapon, build.armor].some((n) => { const i = find(n); return !!i && offSale(i); });
      if (fixed.missing.length) notice = `No longer on the wiki and left out: ${fixed.missing.join(', ')}.`;
    } catch { notice = OFFLINE; }
  }
  async function loadEstimates() {
    try { const { status, data } = await api<HealthEstimate[]>('hits'); estimates = status === 200 ? data : []; } catch { estimates = []; }
  }
  if (savedId) void load(savedId);
  void loadEstimates();

  async function save() {
    saving = true;
    copied = false;
    try {
      const { status, data } = await api<{ id: string }>('builds', build);
      if (status === 201) link = `${location.origin}/b/${data.id}`;
      else notice = data.error ?? OFFLINE;
    } catch { notice = OFFLINE; }
    saving = false;
  }
  async function copy() {
    try { await navigator.clipboard.writeText(link); copied = true; } catch { getSelection()?.selectAllChildren(document.querySelector('[data-testid=link]')!); }
  }
  async function report(event: SubmitEvent) {
    event.preventDefault();
    try {
      const { status, data } = await api('hits', {
        world, difficulty, enemy, weapon: build.weapon, tier: build.weaponTier, damageBonusPct: fx.damageBonusPct.reduce((a, b) => a + b, 0), hits,
      });
      sent = status === 201 ? 'Thanks, that helps everyone.' : data.error ?? OFFLINE;
      if (status === 201) { hits = null; await loadEstimates(); }
    } catch { sent = OFFLINE; }
  }

  function toggle(name: string, on: 'weapon' | 'armor', maxLevel: number) {
    refused = null;
    const has = build.enchants.some((e) => e.name === name && e.on === on);
    if (has) build.enchants = build.enchants.filter((e) => e.name !== name || e.on !== on);
    else if (build.enchants.filter((e) => e.on === on).length >= MAX_ENCHANTS) refused = on;
    else build.enchants = [...build.enchants, { name, level: maxLevel, on }];
  }
  function pick(slot: 'weapon' | 'mythic' | 'armor', name: string) {
    const item = find(name);
    const tier = item?.tiers.length ?? null;
    if (slot === 'weapon' && item) build = { ...build, weapon: item.name, weaponTier: item.tiers.length };
    if (slot === 'mythic') build = { ...build, mythic: item?.name ?? null, mythicTier: tier };
    if (slot === 'armor') build = { ...build, armor: item?.name ?? null, armorTier: tier };
  }

  const weapon = $derived(find(build.weapon)!);
  const mythic = $derived(find(build.mythic));
  const armor = $derived(find(build.armor));
  const ring = $derived(catalogue.rings.find((r) => r.name === build.ring));
  const cls = $derived(catalogue.classes.find((x) => x.name === build.class));
  const fits = (i: CatalogueItem, chosen: string | null) => i.name === chosen || ((showOffSale || !offSale(i)) && i.name !== build.mythic);
  const weapons = $derived(catalogue.items.filter((i) => i.kind === 'weapon' && fits(i, build.weapon)));
  const armors = $derived(catalogue.items.filter((i) => i.kind === 'armor' && fits(i, build.armor)));
  const mythicals = $derived(catalogue.items.filter((i) => i.rarity === 'Mythical' && i.name !== build.weapon && i.name !== build.armor));

  const fx = $derived(effects(build, catalogue, jumping));
  const plain = $derived(effects({ ...build, enchants: [] }, catalogue, jumping));
  const total = $derived(weaponDps(weapon, build.weaponTier, fx));
  const change = $derived(total === null ? 0 : total - weaponDps(weapon, build.weaponTier, plain)!);
  const second = $derived(mythic?.kind === 'weapon' ? weaponDps(mythic, build.mythicTier!, fx) : null);
  const here = $derived((estimates ?? []).filter((e) => e.world === world && e.difficulty === difficulty));
  const stats = $derived(weapon.tiers[build.weaponTier - 1]!);
  const clear = $derived(stats.damage === undefined ? null
    : estimateClear({ damage: stats.damage, critPct: stats.critPct ?? 0, ...(stats.speed && { speed: stats.speed }) }, fx.damageBonusPct, here, fx.critDamageLossPct));
  const minutes = (s: number) => (s < 90 ? `${Math.round(s)} s` : `${(s / 60).toFixed(1)} min`);
  const passives = (i: CatalogueItem, tier: number) => i.tiers.slice(0, tier).flatMap((t) => t.unlocks);
  const slots = $derived([
    { id: 'weapon', label: 'Weapon', item: weapon, tier: build.weaponTier, list: weapons, optional: false },
    { id: 'mythic', label: 'Mythical slot', item: mythic, tier: build.mythicTier, list: mythicals, optional: true },
    { id: 'armor', label: 'Armor', item: armor, tier: build.armorTier, list: armors, optional: true },
  ] as const);
</script>

{#snippet icon(name: IconName, size = 18, color = '')}
  <svg class="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style:color={color || null}><path d={ICONS[name]} /></svg>
{/snippet}

{#if notice}<p class="panel notice" role="status">{notice}</p>{/if}

<div class="plan">
  <div class="col">
  <div class="slots">
    {#each slots as s (s.id)}
      <div class="panel slot" style:--c={rarityColor((s.item?.rarity ?? null) as Rarity | null)}>
        <span class="box">{#if s.item?.image}<img src={s.item.image} alt="" />{:else}{@render icon(s.item ? itemIcon(s.item) : s.id === 'weapon' ? 'sword' : s.id === 'armor' ? 'armor' : 'gem', 26)}{/if}</span>
        <div class="fill">
          <div class="small"><span class="muted">{s.label}{s.item ? ' · ' : ''}</span>{#if s.item}<b class="rar">{s.item.rarity ?? 'Rarity unknown'}</b> <span class="stars" aria-hidden="true">{'★'.repeat(s.tier ?? 0)}</span>{/if}</div>
          <div class="pair">
            <select class="field" aria-label={s.label} value={s.item?.name ?? ''} onchange={(e) => pick(s.id, e.currentTarget.value)}>
              {#if s.optional}<option value="">None</option>{/if}
              {#each s.list as i (i.name)}<option value={i.name}>{i.name}</option>{/each}
            </select>
            {#if s.item}
              <select class="field tier" aria-label="{s.label} tier" value={String(s.tier)} onchange={(e) => {
                const tier = Number(e.currentTarget.value);
                if (s.id === 'weapon') build.weaponTier = tier; else if (s.id === 'mythic') build.mythicTier = tier; else build.armorTier = tier;
              }}>
                {#each s.item.tiers as _, i}<option value={String(i + 1)}>Tier {i + 1}</option>{/each}
              </select>
            {/if}
          </div>
          {#if s.id === 'mythic' && s.item?.kind === 'armor'}
            <div class="small muted note">Adds only its passives, not its stats.</div>
            {#each passives(s.item, s.tier!) as text}<div class="small good">+ {text}</div>{/each}
          {:else if s.id === 'armor' && s.item}
            <div class="small note" data-testid="health">Health <b>{s.item.tiers[s.tier! - 1]?.health === undefined ? 'unknown' : num(s.item.tiers[s.tier! - 1]!.health!)}</b></div>
          {/if}
        </div>
      </div>
    {/each}
    <div class="panel slot" style:--c={rarityColor((ring?.rarity ?? null) as Rarity | null)}>
      <span class="box">{#if ring?.image}<img src={ring.image} alt="" />{:else}{@render icon('ring', 26)}{/if}</span>
      <div class="fill">
        <div class="small"><span class="muted">Ring{ring ? ' · ' : ''}</span>{#if ring}<b class="rar">{ring.rarity}</b>{/if}</div>
        <select class="field" aria-label="Ring" value={build.ring ?? ''} onchange={(e) => { build.ring = e.currentTarget.value || null; build.ringDamagePct = 0; }}>
          <option value="">None</option>
          {#each catalogue.rings as r (r.name)}<option value={r.name}>{r.name}</option>{/each}
        </select>
        {#if ring}<div class="small good note">+ {ring.bonuses.join(', ')}</div>{/if}
        {#if ring?.bonuses.includes('Damage')}
          <label class="small muted">Ring damage in %<input class="field" type="number" min="0" max="1000" step="any" value={build.ringDamagePct}
            oninput={(e) => (build.ringDamagePct = Math.min(1000, Math.max(0, e.currentTarget.valueAsNumber || 0)))} /></label>
          <div class="small muted">No wiki lists the amount, so look at your ring in the game.</div>
        {/if}
      </div>
    </div>
    <div class="panel slot" style:--c={rarityColor((cls?.rarity ?? null) as Rarity | null)}>
      <span class="box">{#if cls?.image}<img src={cls.image} alt="" />{:else}{@render icon('crown', 26)}{/if}</span>
      <div class="fill">
        <div class="small"><span class="muted">Class{cls?.rarity ? ' · ' : ''}</span>{#if cls?.rarity}<b class="rar">{cls.rarity}</b>{/if}</div>
        <select class="field" aria-label="Class" value={build.class ?? ''} onchange={(e) => (build.class = e.currentTarget.value || null)}>
          <option value="">None</option>
          {#each catalogue.classes as x (x.name)}<option value={x.name}>{x.name}</option>{/each}
        </select>
        {#if cls?.modifiers.length}<div class="small muted note">{cls.modifiers.join(', ')}</div>{/if}
      </div>
    </div>
    <label class="check"><input type="checkbox" bind:checked={showOffSale} /> Show off-sale vaulted items</label>
  </div>

  <section class="panel clear" aria-label="Time to clear">
    <h2>{@render icon('clock', 18, 'var(--accent)')} Time to clear a world</h2>
    <div class="pair">
      <label class="small muted">World<select class="field" bind:value={world}>{#each catalogue.worlds as w}<option>{w}</option>{/each}</select></label>
      <label class="small muted">Difficulty<select class="field" bind:value={difficulty}>{#each DIFFICULTIES as d}<option>{d}</option>{/each}</select></label>
    </div>
    {#if estimates === null}
      <p class="muted">Loading…</p>
    {:else if here.length < 2}
      <p><b>Health unknown.</b> <span class="muted">Nobody has reported {here.length ? 'both kinds of enemy' : 'any hits'} here yet. Add yours below.</span></p>
    {:else if clear}
      <p><b class="time">about {minutes(clear.mean)}</b> <span class="muted">({minutes(clear.low)} to {minutes(clear.high)})</span></p>
      <p class="muted small">Only the time spent hitting, for 200 enemies including 3 bosses, one at a time. A simulation, using health worked out from {here.map((h) => `${h.reports} ${h.enemy === 'boss' ? 'boss' : 'small enemy'} report${h.reports === 1 ? '' : 's'}`).join(' and ')}.</p>
    {:else}
      <p><b>Time unknown</b> <span class="muted">without the DPS.</span></p>
    {/if}
    <form onsubmit={report}>
      <h3>How many hits did it take you?</h3>
      <p class="muted small">With {weapon.name} at tier {build.weaponTier} and the bonuses above, in {world} on {difficulty}. Shared with everyone here.</p>
      <div class="pair">
        <label class="small muted">Enemy<select class="field" bind:value={enemy}><option value="small">Small enemy</option><option value="boss">Boss</option></select></label>
        <label class="small muted">Hits needed<input class="field" type="number" min="1" max="1000" required bind:value={hits} oninput={() => (sent = '')} /></label>
        <button class="button outline" disabled={stats.damage === undefined}>Send</button>
      </div>
      {#if sent}<p class="small" role="status">{sent}</p>{/if}
    </form>
  </section>

  </div>
  <div class="col">
  <section class="panel dps" data-testid="planner-dps" aria-label="Estimated DPS">
    <div class="muted head">{@render icon('bars', 18, 'var(--accent)')} Estimated DPS</div>
    {#if total === null}
      <b class="big">DPS unknown</b>
      <div class="muted small">No wiki lists the {stats.damage === undefined ? 'damage' : 'attack speed'} of {weapon.name}.</div>
    {:else}
      <div class="sum"><span class="big">{num(total)}</span>{#if change}<b class={change > 0 ? 'good' : 'bad'}>{change > 0 ? '+' : '−'}{num(Math.abs(change))}</b>{/if}</div>
      <div class="muted small">{jumping ? 'Jump-attacking.' : 'Standing.'} Weapon hits only.</div>
    {/if}
    {#if mythic?.kind === 'weapon'}
      <div class="second" data-testid="mythic-dps">{mythic.name} after swapping with C: <b>{second === null ? 'DPS unknown' : num(second)}</b></div>
    {/if}
    {#if fx.notCounted.length}<div class="muted small">Not counted: {fx.notCounted.join(', ')}.</div>{/if}
  </section>

  <div class="effects">
    <button type="button" class="button outline" aria-pressed={jumping} onclick={() => (jumping = !jumping)}>{@render icon('up')} Jump-attacking: {jumping ? 'yes' : 'no'}</button>
    {#each ['weapon', 'armor'] as const as on}
      <section class="enchants" aria-label="{on === 'weapon' ? 'Weapon' : 'Armor'} enchantments">
        <h2 class="h2">{@render icon('book', 18, '#b8c0cc')} {on === 'weapon' ? 'Weapon' : 'Armor'} enchantments</h2>
        {#if refused === on}<p class="bad" role="alert">At most {MAX_ENCHANTS} enchantments on the {on}. Switch one off first.</p>{/if}
        {#each catalogue.enchantments.filter((e) => e.on === on).map((e) => ({ e, active: build.enchants.find((x) => x.name === e.name && x.on === on) })) as { e, active } (e.name)}
          <div class={['panel', 'ench', { active }]}>
            <button type="button" aria-pressed={!!active} onclick={() => toggle(e.name, on, e.maxLevel)}>
              <span class="fill"><b>{e.name} {ROMAN[active?.level ?? e.maxLevel]}</b>
                <span class="small good">+ {levelText(e.buff, active?.level ?? e.maxLevel)}</span>
                <span class="small bad">− {levelText(e.nerf, active?.level ?? e.maxLevel)}</span></span>
              <b class="small">{active ? 'On' : 'Off'}</b>
            </button>
            {#if active && e.maxLevel > 1}
              <label class="small muted level">Level <select class="field" value={String(active.level)} onchange={(ev) => {
                const level = Number(ev.currentTarget.value);
                build.enchants = build.enchants.map((x) => (x.name === e.name && x.on === on ? { ...x, level } : x));
              }}>{#each { length: e.maxLevel } as _, i}<option value={String(i + 1)}>{ROMAN[i + 1]}</option>{/each}</select></label>
            {/if}
          </div>
        {/each}
      </section>
    {/each}
  </div>

  <div class="save">
    <button type="button" class="button" disabled={saving} onclick={save}>{@render icon('link')} Save and get link</button>
    {#if link}
      <div class="panel">Link ready to copy <button type="button" class="copy" onclick={copy}>{copied ? 'Copied' : 'Copy'}</button><div class="address" data-testid="link">{link}</div></div>
    {/if}
  </div>
  </div>
</div>

<style>
  .plan { display: flex; flex-direction: column; gap: 12px; }
  .slots, .effects, .enchants, .save { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
  .notice { border-left: 4px solid var(--accent); }
  .dps { border: 1px solid var(--accent); }
  .head { display: flex; gap: 8px; align-items: center; }
  .sum { display: flex; align-items: baseline; gap: 12px; font-size: 17px; }
  .big { font: 700 36px var(--head); color: var(--accent); }
  .second { margin-top: 6px; }
  .slot { display: flex; gap: 12px; align-items: start; }
  .slot .box { width: 48px; height: 48px; }
  .fill { flex: 1; min-width: 0; }
  .rar { color: var(--c); }
  .pair { display: flex; gap: 8px; align-items: end; flex-wrap: wrap; }
  .pair > * { flex: 1 1 110px; min-width: 0; }
  .pair .tier { flex: 0 0 88px; }
  .slot .field { margin-top: 4px; }
  .note { margin-top: 6px; }
  .check { display: flex; gap: 10px; align-items: center; min-height: 40px; }
  .check input { width: 20px; height: 20px; accent-color: var(--accent); }
  .outline { background: none; color: var(--text); border: 1px solid var(--accent); }
  .outline:hover { color: var(--text); }
  .outline[aria-pressed='true'] { background: #3a3020; }
  .button:disabled { opacity: 0.5; cursor: default; }
  .ench { padding: 0; border: 2px solid transparent; }
  .ench.active { border-color: var(--accent); }
  .ench > button { display: flex; gap: 10px; align-items: center; width: 100%; text-align: left; background: none; border: 0; padding: 10px 14px; }
  .ench .fill > * { display: block; }
  .level { display: flex; gap: 8px; align-items: center; padding: 0 14px 10px; }
  .level .field { width: 90px; height: 38px; }
  .clear p { margin: 10px 0 0; }
  .time { font: 700 22px var(--head); color: var(--accent); }
  form { border-top: 1px solid var(--line); margin-top: 14px; padding-top: 12px; }
  h3 { font-size: 15px; }
  form .pair { margin-top: 8px; }
  .copy { float: right; background: none; border: 0; color: var(--accent); font-weight: 600; }
  .address { font-weight: 600; word-break: break-all; }
  @media (max-width: 899.9px) {
    .col { display: contents; }
    .dps { order: 1; } .slots { order: 2; } .effects { order: 3; } .save { order: 4; } .clear { order: 5; }
  }
  @media (min-width: 900px) {
    .plan { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; align-items: start; }
    .col { display: flex; flex-direction: column; gap: 14px; }
  }
</style>
