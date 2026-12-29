<script lang="ts">
  import { dps } from '../../../shared/dps.ts';
  import type { LocalItem } from '../lib/data.ts';
  import { colourWords, ICONS, itemIcon, num, rarityColor, statLook, type IconName } from '../lib/look.ts';

  let { item, worlds, article }: { item: LocalItem; worlds: string[]; article?: string } = $props();

  const top = $derived(item.tiers.length);
  let picked = $state<number>();
  const n = $derived(picked ?? top);
  const tier = $derived(item.tiers[n - 1]!);
  const color = $derived(rarityColor(item.rarity));
  const lastListed = $derived(item.tiers.slice(0, n).findLastIndex((t) => t.stats) + 1);
  const speed = $derived(tier.attackSpeed);
  const damage = $derived(tier.stats?.Damage);
  const estimate = $derived(damage === undefined ? null : dps({ damage, critPct: tier.stats?.Crit ?? 0, ...(speed && { speed: speed.value }) }));
  const names = { fandom: 'Fandom', 'pixelblade.wiki': 'pixelblade.wiki' };
  const cost = $derived([
    ['Copies', n === 1 ? 0 : tier.cost.copies], ['Obsidian', tier.cost.obsidian], ['Coins', tier.cost.coins], ['XP', tier.cost.xp],
  ].filter((c): c is [string, number] => typeof c[1] === 'number' && c[1] > 0));
</script>

{#snippet icon(name: IconName, size = 18, colour = '')}
  <svg class="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style:color={colour || null}><path d={ICONS[name]} /></svg>
{/snippet}

{#snippet add(where: string)}
  <a class="button {where}" href="/planner?add={encodeURIComponent(item.name)}&tier={n}">{@render icon('plus')} Add to build</a>
{/snippet}

<div class="stack" style:--c={color}>
  <div class="hero">
    <span class="box big">{#if item.image}<img src={item.image} alt="" />{:else}{@render icon(itemIcon(item), 44)}{/if}</span>
    <div class="who">
      <h1 class="desktop">{item.name}</h1>
      <b class="rarity">{item.rarity ?? 'Rarity unknown'}</b>
      <span class="stars" role="img" aria-label="{n} of {top} stars">{'★'.repeat(n)}<span class="off">{'★'.repeat(top - n)}</span></span>
      <span class="muted at">Tier {n} of {top}</span>
    </div>
    {@render add('desktop')}
  </div>

  <section class="panel">
    <h2>{@render icon('bars', 18, 'var(--accent)')} Tier</h2>
    <div class="steps">
      {#each item.tiers as _, i}
        <button type="button" aria-label="Tier {i + 1}" aria-pressed={n === i + 1} onclick={() => (picked = i + 1)}>{i + 1}</button>
      {/each}
    </div>
  </section>

  <div class="halves">
    <div>
      <section class="panel unlocks" style:order="1">
        <h2><span class="muted lock">{@render icon('lock')}</span> Unlocked at this tier</h2>
        {#each tier.unlocks as text}
          <div class="good gain"><span>+</span><span>{text}</span></div>
        {:else}
          <span class="muted">{n === 1 ? 'Base stats' : 'Higher stats, nothing new'}</span>
        {/each}
      </section>
      <section class="panel" style:order="3">
        <h2><span class="muted lock">{@render icon('info')}</span> Cost to reach it</h2>
        {#each cost as [label, value]}
          <div class="line"><span>{label}</span><b>{num(value)}</b></div>
        {:else}
          <div class="line"><span>Unlock</span><b>{n === 1 ? 'Your first copy' : 'Not listed'}</b></div>
        {/each}
      </section>
    </div>
    <div>
      <section class="panel" style:order="2" data-testid="stats">
        <h2>Stats at tier {n}</h2>
        {#if tier.stats}
          {#each Object.entries(tier.stats).map(([stat, value]) => ({ look: statLook(stat), value })) as { look, value }}
            <div class="line"><span>{@render icon(look.icon, 18, look.color)} {look.label}</span><b>{num(value)}{look.pct ? '%' : ''}</b></div>
          {/each}
          {#if speed}
            <div class="line">
              <span>{@render icon('bolt', 18, '#facc15')} Attack speed</span>
              <b>{num(speed.value)} hits/s</b>
            </div>
            {#if speed.other !== undefined}<div class="muted small">{names[speed.source]} says {num(speed.value)}, Fandom says {num(speed.other)}.</div>{/if}
          {/if}
          {#if tier.statsSource === 'pixelblade.wiki'}<div class="muted small">From pixelblade.wiki, Fandom does not list this tier.</div>{/if}
        {:else}
          <b>Unknown</b>
          <div class="muted small">No wiki lists this tier{lastListed ? `, last listed at tier ${lastListed}` : ''}.</div>
        {/if}
      </section>
      {#if item.kind === 'weapon'}
        <section class="panel dps" style:order="2" data-testid="dps">
          <h2>{@render icon('bars', 18, 'var(--accent)')} Estimated DPS</h2>
          {#if estimate !== null}
            <span class="number">{num(estimate)}</span>
            <div class="muted small">Weapon hits only, with average crits and no bonuses.</div>
          {:else}
            <b>DPS unknown</b>
            <div class="muted small">No wiki lists {damage === undefined ? 'the damage' : 'the attack speed'}.</div>
          {/if}
        </section>
      {/if}
      {#if item.obtain}
        <section class="panel" style:order="4">
          <h2>{@render icon('pin', 18, '#f08a9b')} Where to get it</h2>
          {#each colourWords(item.obtain, worlds) as part}<span class={{ tag: part.tag, place: part.color }} style:--c={part.color}>{part.text}</span>{/each}
        </section>
      {/if}
      {#if article}<a class="full" style:order="5" href={article}>Read the full wiki page ›</a>{/if}
    </div>
  </div>
  {@render add('phone')}
</div>

<style>
  .hero { display: flex; gap: 14px; align-items: center; flex-wrap: wrap; }
  .who { flex: 1; min-width: 0; }
  .rarity { display: block; color: var(--c); }
  .who .stars { font-size: 22px; letter-spacing: 2px; line-height: 1.2; }
  .off { color: var(--field); }
  .at { display: block; font-size: 13px; }
  .steps { display: flex; flex-wrap: wrap; gap: 12px; }
  .steps button { width: 44px; height: 44px; border-radius: 50%; border: 2px solid var(--accent); background: none; font-weight: 600; }
  .steps button[aria-pressed='true'] { background: var(--accent); color: var(--on-accent); }
  .unlocks { border: 1px solid var(--accent); }
  .gain { display: flex; gap: 8px; }
  .lock { display: flex; }
  .place { color: var(--c); font-weight: 600; }
  .number { font: 700 28px var(--head); color: var(--accent); }
  .halves { display: flex; flex-direction: column; gap: 12px; }
  .halves > div { display: contents; }
  .full { font-weight: 600; padding: 6px 0; }
  @media (min-width: 900px) {
    .who { display: grid; grid-template-columns: auto auto 1fr; gap: 0 8px; align-items: center; }
    .who h1 { grid-column: 1 / -1; }
    .who .stars { font-size: 20px; }
    .at { font-size: 15px; }
    .steps { gap: 14px; }
    .halves { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 14px; align-items: start; }
    .halves > div { display: flex; flex-direction: column; gap: 14px; }
  }
</style>
