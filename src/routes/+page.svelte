<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { afterNavigate, beforeNavigate } from '$app/navigation';

  import { vehicles } from '$lib/data/vehicles';
  import { rankings, rankingById, rankFor, reasonFor, type RankingId } from '$lib/data/rankings';
  import { vehicleImages } from '$lib/data/vehicle-images';
  let view = $state<'all' | 'shortlist' | 'watchlist'>('all');
  let search = $state('');
  let sort = $state<'rank' | 'price' | 'year'>('rank');
  let ranking = $state<RankingId>('original');
  let rankedOnly = $state(false);
  const displayRank = (v: (typeof vehicles)[number]) => rankFor(v, ranking);
  let perspective = $derived(rankingById(ranking));
  let showUnavailable = $state(false);
  const money = (n: number) => n ? 'J$' + new Intl.NumberFormat('en-JM').format(n) : 'Price TBD';
  let visible = $derived(vehicles.filter(v => (!rankedOnly || displayRank(v) !== undefined) && (showUnavailable || (v.availability !== 'sold' && v.availability !== 'expired')) && (view === 'all' || v.status === view) && (v.title + ' ' + v.notes).toLowerCase().includes(search.toLowerCase())).sort((a,b) => sort === 'price' ? (a.priceJmd || Infinity) - (b.priceJmd || Infinity) : sort === 'year' ? b.year - a.year : (displayRank(a) ?? 99) - (displayRank(b) ?? 99)));

  const browsingStateKey = 'pickup-tracker:browsing:v1';
  let restored = $state(false);
  let active = true;

  function saveBrowsingState() {
    if (!restored || window.location.pathname !== '/') return;
    try {
      sessionStorage.setItem(browsingStateKey, JSON.stringify({
        view, search, sort, ranking, rankedOnly, showUnavailable, scrollY: window.scrollY
      }));
    } catch {
      // Browsing remains usable when browser storage is unavailable.
    }
  }

  beforeNavigate(saveBrowsingState);
  onMount(() => {
    window.addEventListener('pagehide', saveBrowsingState);
    return () => {
      active = false;
      window.removeEventListener('pagehide', saveBrowsingState);
    };
  });

  afterNavigate(({ to }) => {
    if (restored || to?.url.pathname !== '/') return;
    let saved: Record<string, unknown> | null = null;
    try {
      const value = JSON.parse(sessionStorage.getItem(browsingStateKey) ?? 'null');
      if (value && typeof value === 'object' && !Array.isArray(value)) saved = value;
    } catch {
      // Ignore invalid or inaccessible saved data.
    }
    if (saved) {
      if (saved.view === 'all' || saved.view === 'shortlist' || saved.view === 'watchlist') view = saved.view;
      if (typeof saved.search === 'string') search = saved.search;
      if (saved.sort === 'rank' || saved.sort === 'price' || saved.sort === 'year') sort = saved.sort;
      if (saved.ranking === 'chatgpt') ranking = 'original';
      if (rankings.some(r => r.id === saved.ranking)) ranking = saved.ranking as RankingId;
      if (typeof saved.rankedOnly === 'boolean') rankedOnly = saved.rankedOnly;
      if (typeof saved.showUnavailable === 'boolean') showUnavailable = saved.showUnavailable;
      const scrollY = typeof saved.scrollY === 'number' && Number.isFinite(saved.scrollY)
        ? Math.max(0, saved.scrollY) : 0;
      // Restore the filtered list before restoring its scroll offset, including
      // when the detail page's dashboard link creates a fresh navigation.
      void tick().then(() => {
        requestAnimationFrame(() => {
          if (active && window.location.pathname === '/') window.scrollTo({ top: scrollY, left: 0, behavior: 'instant' });
        });
      });
    }
    restored = true;
  });

  $effect(() => {
    // Persist control changes even when an external advert opens in another tab.
    if (restored) saveBrowsingState();
  });
</script>
<svelte:head><title>Pickup Tracker | Jamaica</title><meta name="description" content="Final pickup selection and archived Jamaican pickup rankings, shortlist and watchlist." /></svelte:head>
<div class="min-h-screen bg-zinc-950 text-zinc-100">
  <header class="border-b border-zinc-800/80"><div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-5"><a href="/" class="text-xl font-bold tracking-tight">PICKUP<span class="text-amber-400">/</span>TRACKER</a><div class="flex flex-wrap items-center gap-3"><a href="/tyres" class="rounded-lg border border-zinc-700 px-3 py-2 text-xs font-bold text-amber-400 hover:border-amber-400">Tyre shortlist →</a><a href="/new-pickups" class="rounded-lg bg-amber-400 px-3 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300">New pickup ranking →</a><span class="rounded-full border border-zinc-700 px-3 py-1 text-xs text-zinc-400">Jamaica · Search complete</span></div></div></header>
  <main class="mx-auto max-w-6xl px-5 py-12">
    <p class="mb-3 text-xs font-semibold uppercase tracking-[.25em] text-amber-400">Final result · 18 December 2026</p>
    <h1 class="max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl">2027 MAXUS T60 MAX PLUS</h1>
    <p class="mt-4 inline-flex rounded-full border border-amber-400/60 bg-amber-400/10 px-4 py-1.5 text-sm font-bold text-amber-300">Winner · Blanc White</p>
    <p class="mt-5 max-w-2xl text-zinc-400">The search is complete. The rankings, shortlist and watchlist below are preserved as they stood when the search closed.</p><a href="/new-pickups" class="mt-5 inline-flex items-center rounded-xl border border-amber-400/60 bg-amber-400/10 px-4 py-3 text-sm font-semibold text-amber-300 hover:bg-amber-400/20">Browse the archived 18-truck new-pickup ranking · Price, looks, long-term reliability, warranty →</a>
    <div class="mt-9 grid gap-3 sm:grid-cols-3">
      <div class="rounded-xl border border-zinc-800 bg-zinc-900 p-5"><div class="text-3xl font-bold">{vehicles.filter(v=>v.status==='shortlist').length}</div><div class="mt-1 text-sm text-zinc-400">Recorded shortlist entries</div></div>
      <div class="rounded-xl border border-zinc-800 bg-zinc-900 p-5"><div class="text-3xl font-bold">{vehicles.filter(v=>v.status==='watchlist').length}</div><div class="mt-1 text-sm text-zinc-400">Watchlist entries</div></div>
      <div class="rounded-xl border border-zinc-800 bg-zinc-900 p-5"><div class="text-3xl font-bold">3%</div><div class="mt-1 text-sm text-zinc-400">Staff financing reference rate</div></div>
    </div>
    <div class="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div class="flex gap-2">{#each ['all','shortlist','watchlist'] as tab}<button onclick={() => view = tab as typeof view} class={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${view === tab ? "bg-amber-400 text-zinc-950" : "bg-zinc-800 text-zinc-300"}`}>{tab}</button>{/each}</div>
      <div class="flex gap-2"><input aria-label="Search vehicles" placeholder="Search trucks..." bind:value={search} class="min-w-0 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm outline-none focus:border-amber-400" /><select aria-label="Sort vehicles" bind:value={sort} class="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"><option value="rank">Rank</option><option value="price">Lowest price</option><option value="year">Newest</option></select></div>
    </div>
    <div class="mt-5 flex flex-wrap items-center gap-3">
      <label for="ranking" class="text-sm font-semibold text-zinc-300">Ranking perspective</label>
      <select id="ranking" bind:value={ranking} onchange={() => { sort = 'rank'; view = 'all'; }} class="max-w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm">
        {#each rankings as option}<option value={option.id}>{option.label}</option>{/each}
      </select>
      <label class="flex items-center gap-2 text-sm text-zinc-400"><input type="checkbox" bind:checked={rankedOnly} /> Ranked vehicles only</label>
    </div>
    <p class="mt-3 max-w-3xl text-sm text-zinc-400">{perspective.description}</p>
    {#if ranking === 'gemini' || ranking === 'original'}<p class="mt-2 max-w-3xl text-xs text-amber-300">Loan corrections: 2021 Wildtrak uses five years in 2026, not six. New Rely and Ranger XL can fit the staff loan-payment target under the supplied terms. Fees, insurance and eligibility still require confirmation.</p>{/if}
    <label class="mt-4 flex items-center gap-2 text-sm text-zinc-400"><input type="checkbox" bind:checked={showUnavailable} /> Show sold and expired historical listings</label>
    <p class="mt-5 text-xs text-zinc-500">Archived snapshot. Prices and availability reflect the research at the time, not current offers.</p>
    <div class="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {#each visible as vehicle (vehicle.id)}
      <article class="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
        <a href={`/vehicles/${vehicle.id}`} class="flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-950 text-zinc-600 hover:text-amber-400">{#if vehicleImages[vehicle.id]?.cover}<img src={vehicleImages[vehicle.id].cover} alt={`${vehicle.year} ${vehicle.title}`} loading="lazy" class="h-full w-full object-cover" />{:else}<span class="text-sm uppercase tracking-[.2em]">Photo pending · View details →</span>{/if}</a>
        <div class="p-5"><div class="mb-3 flex items-center justify-between"><span class="rounded-md bg-zinc-800 px-2 py-1 text-xs uppercase text-zinc-300">{vehicle.availability === 'sold' ? 'Sold' : vehicle.availability === 'expired' ? 'Expired advert' : vehicle.availability === 'dealer-catalogue' ? 'Dealer catalogue' : 'Availability unconfirmed'}</span>{#if displayRank(vehicle)}<span class="text-sm font-semibold text-amber-400"># {displayRank(vehicle)}</span>{/if}</div>
        <h2 class="text-xl font-bold"><a class="hover:text-amber-400" href={`/vehicles/${vehicle.id}`}>{vehicle.year || 'Year TBD'} {vehicle.title}</a></h2><p class="mt-2 text-2xl font-bold">{money(vehicle.priceJmd)}</p>
        <p class="mt-2 text-sm text-zinc-400">{vehicle.mileageKm ? vehicle.mileageKm.toLocaleString() + ' km' : 'Mileage TBD'} {vehicle.drivetrain ? ' · ' + vehicle.drivetrain : ''} {vehicle.transmission ? ' · ' + vehicle.transmission : ''}</p>
        {#if reasonFor(vehicle, ranking) || vehicle.notes}<p class="mt-4 text-sm leading-relaxed text-zinc-400">{reasonFor(vehicle, ranking) || vehicle.notes}</p>{/if}
        <a href={`/vehicles/${vehicle.id}`} class="mt-5 mr-3 inline-block rounded-lg border border-zinc-700 px-4 py-2 text-sm font-semibold text-zinc-200 hover:border-amber-400">Details →</a>
        {#if vehicle.listingUrl}<a href={vehicle.listingUrl} target="_blank" rel="noopener noreferrer" class="mt-5 inline-block rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-zinc-950 hover:bg-amber-300">{vehicle.sourceKind === 'dealer-catalogue' ? 'Dealer inventory ↗' : 'View listing ↗'}</a>{/if}
        </div>
      </article>
      {/each}
    </div>
    {#if visible.length===0}<p class="mt-10 text-zinc-400">No vehicles match your filters.</p>{/if}
  </main>
  <footer class="mx-auto max-w-6xl border-t border-zinc-800 px-5 py-8 text-sm text-zinc-500">Personal research tracker · Verify listing details and availability with sellers.</footer>
</div>


