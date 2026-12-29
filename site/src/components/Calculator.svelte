<script lang="ts">
  import type { Drop, Tackle } from '../../../shared/types.ts';
  import { atLeastOne, catchOdds, rarityOf } from '../lib/fishing.ts';
  import { num } from '../lib/look.ts';

  let { drops, poles, baits }: { drops: Drop[]; poles: Tackle[]; baits: Tackle[] } = $props();
  const NONE: Tackle = { name: 'No bait', luck: 0, lure: null };
  const MAX = 200;

  const areas = $derived([...new Set(drops.map((d) => d.area))]);
  let area = $state('lobby');
  let rodName = $state('Classic Pole');
  let baitName = $state(NONE.name);
  let spaces = $state<number | null>(50);
  let pool = $state<number | null>(0);

  const rod = $derived(poles.find((p) => p.name === rodName) ?? poles[0]!);
  const bait = $derived([NONE, ...baits].find((b) => b.name === baitName) ?? NONE);
  const lures = $derived([rod.lure, bait.lure].filter((l) => l !== null));
  const luck = $derived((rod.luck ?? 0) + (bait.luck ?? 0) + Math.max(0, pool ?? 0));
  const valid = $derived(spaces !== null && Number.isInteger(spaces) && spaces >= 1 && spaces <= MAX);
  const odds = $derived(catchOdds(drops.filter((d) => d.area === area), luck, lures));
  const about = (t: Tackle) => [t.luck === null ? 'luck unknown' : `${t.luck}% luck`, t.lure && `draws ${t.lure}`].filter(Boolean).join(', ');
  const pct = (n: number) => n > 99.9 && n < 100 ? 'over 99.9%' : `${n >= 10 ? n.toFixed(1).replace(/\.0$/, '') : Number(n.toPrecision(3))}%`;
</script>

<div class="stack">
  <section class="panel inputs">
    <label>Place<select class="field" bind:value={area}>{#each areas as a}<option value={a}>{a === 'lobby' ? 'Lobby' : a}</option>{/each}</select></label>
    <label>Rod<select class="field" bind:value={rodName}>{#each poles as p}<option value={p.name}>{p.name}</option>{/each}</select></label>
    <label>Bait<select class="field" bind:value={baitName}>{#each [NONE, ...baits] as b}<option value={b.name}>{b.name}</option>{/each}</select></label>
    <label>Empty bag spaces<input class="field" type="number" min="1" max={MAX} bind:value={spaces} /></label>
    <label>Extra luck in % (optional)<input class="field" type="number" min="0" bind:value={pool} /></label>
  </section>
  <p class="muted">
    {rod.name}: {about(rod)}. {bait === NONE ? 'No bait.' : `${bait.name}: ${about(bait)}.`} Total luck {num(luck)}%. Every catch takes one bag space.
  </p>
  {#if !valid}
    <p class="bad" role="alert">Choose 1 to {MAX} spaces.</p>
  {:else}
    <section class="panel">
      {#if luck > 0 || lures.length}
        <p class="note"><span class="tag" style="--c:var(--accent)">Estimate</span> With luck these come from player formulas on pixelblade.wiki, not from the game.</p>
      {:else}
        <p class="note muted">Without luck these are the odds published on the wiki.</p>
      {/if}
      <table>
        <thead><tr><th scope="col">Catch</th><th scope="col">Per catch</th><th scope="col">In {spaces} catches</th><th scope="col">At least one</th></tr></thead>
        <tbody>
          {#each odds as o (o.name)}
            <tr>
              <th scope="row" style:color={rarityOf(o.chance).color}>{o.name}</th>
              <td>{pct(o.chance)}</td>
              <td>{num(Number(((o.chance / 100) * spaces!).toFixed(o.chance * spaces! < 100 ? 2 : 1)))}</td>
              <td><b>{pct(atLeastOne(o.chance, spaces!))}</b></td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>
  {/if}
</div>

<style>
  .inputs { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; align-items: end; }
  label { font-size: 13px; color: var(--muted); }
  label .field { margin-top: 4px; }
  p { margin: 0; }
  .note { margin-bottom: 10px; }
  table { width: 100%; border-collapse: collapse; }
  th, td { padding: 8px 4px; text-align: right; border-bottom: 1px solid var(--line); }
  th:first-child { text-align: left; }
  thead th { color: var(--muted); font-weight: 400; font-size: 13px; vertical-align: bottom; }
</style>
