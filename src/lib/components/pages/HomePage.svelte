<script>
  import { site } from '$lib/site';
  import { createPageStore } from '$lib/page-store';
  import HomeReviewSections from '$lib/components/sections/HomeReviewSections.svelte';
  import HeroSection from '$lib/components/sections/HeroSection.svelte';
  import ValuePropsSection from '$lib/components/sections/ValuePropsSection.svelte';
  import { getCopy } from '$lib/i18n/copy';
  import { language } from '$lib/i18n/language';
  import { getAbsoluteUrl, getAlternateLinks, getLanguageFromPath, getLocalizedPath } from '$lib/i18n/routes';

  const page = createPageStore();

  $: pageLanguage = getLanguageFromPath($page.url.pathname) ?? $language;
  $: homeCopy = getCopy(pageLanguage).home;
  $: meta = homeCopy.meta;
  $: canonicalUrl = getAbsoluteUrl(getLocalizedPath($page.url.pathname, pageLanguage));
  $: alternateLinks = getAlternateLinks('home');
</script>

<svelte:head>
  <title>{meta.title}</title>
  <meta name="description" content={meta.description} />

  <link rel="canonical" href={canonicalUrl} />
  {#each alternateLinks as alternate}
    <link rel="alternate" hreflang={alternate.hreflang} href={alternate.href} />
  {/each}

  <meta property="og:title" content={meta.ogTitle} />
  <meta property="og:description" content={meta.ogDescription} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content={`${site.url}/og-image.png`} />
  <meta property="og:image:alt" content={meta.imageAlt} />
  <meta name="twitter:title" content={meta.ogTitle} />
  <meta name="twitter:description" content={meta.ogDescription} />
  <meta name="twitter:image" content={`${site.url}/og-image.png`} />
</svelte:head>

{#key pageLanguage}
  <div class="home-es-rhythm">
  <HeroSection />
  <HomeReviewSections pageLanguage={pageLanguage} />
  <ValuePropsSection />
  </div>
{/key}

<style>
  :global(body:has(.home-es-rhythm) .primary-cta .cta-arrow-swap svg) { filter: drop-shadow(0 1px 1.5px rgba(7, 26, 37, .3)); }
:global(body:has(.home-es-rhythm) .primary-cta:focus-visible .cta-arrow-swap svg) { filter: drop-shadow(0 0 3px #071a2566) drop-shadow(0 0 7px #071a2533); }
@media (hover: hover) and (pointer: fine) { :global(body:has(.home-es-rhythm) .primary-cta:hover .cta-arrow-swap svg) { filter: drop-shadow(0 0 3px #071a2566) drop-shadow(0 0 7px #071a2533); } }
  .home-es-rhythm {
    --home-section-start: 50px;
    --home-section-end: 50px;
  }
</style>
