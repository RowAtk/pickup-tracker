<script lang="ts">
  import "./layout.css";
  let { children } = $props();
</script>

<aside aria-label="Archive notice" class="border-b border-amber-400/30 bg-zinc-950 text-zinc-300">
  <p class="mx-auto max-w-6xl px-5 py-3 text-sm leading-relaxed">
    <strong class="text-amber-300">Archived site · No longer maintained.</strong>
    Listings are likely outdated. Prices, availability and links are not checked or updated.
  </p>
</aside>

{@render children()}
