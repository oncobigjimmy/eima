<script>
  import { getAbsoluteUrl, getAlternateLinks, getRoutePath } from '$lib/i18n/routes';

  export let data;
  const alternates = getAlternateLinks('patientPrivacy');
</script>

<svelte:head>
  <title>{data.title} | Eima Salut</title>
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href={getAbsoluteUrl(getRoutePath('patientPrivacy', data.language))} />
  {#each alternates as alternate}
    <link rel="alternate" hreflang={alternate.hreflang} href={alternate.href} />
  {/each}
</svelte:head>

<div class="patient-privacy">
  {@html data.html}
</div>

<style>
  .patient-privacy :global(h2) {
    color: var(--color-brand-soft);
    font-family: 'Newsreader', Georgia, serif;
    font-weight: 300 !important;
    font-size: clamp(1.5rem, 3vw, 1.875rem);
    line-height: 1.25;
  }
</style>
