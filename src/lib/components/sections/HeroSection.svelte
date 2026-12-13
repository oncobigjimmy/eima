<script>
  import { selectedSituation } from '$lib/data/situation';
  import PrimaryCta from '$lib/components/PrimaryCta.svelte';
  import { onMount } from 'svelte';
  import { getCopy, getWhatsAppHref } from '$lib/i18n/copy';
  import { language } from '$lib/i18n/language';
  import { watchReducedMotion } from '$lib/motion';
  import TypedSequence from '$lib/components/TypedSequence.svelte';
  /** @type {HTMLVideoElement} */
  let heroVideo;


  /** @param {string} html */
  function parseInlineHtml(html) {
    const segments = [];
    const pattern = /<br\s*\/?>|<(strong|span)(?: class="([^"]*)")?>(.*?)<\/\1>/g;
    let cursor = 0;
    let match;

    while ((match = pattern.exec(html)) !== null) {
      if (match.index > cursor) {
        segments.push({ text: html.slice(cursor, match.index), tag: 'text' });
      }

      if (match[0].startsWith('<br')) {
        segments.push({ tag: 'br' });
      } else {
        segments.push({ text: match[3], tag: match[1], className: match[2] });
      }
      cursor = pattern.lastIndex;
    }

    if (cursor < html.length) {
      segments.push({ text: html.slice(cursor), tag: 'text' });
    }

    return segments;
  }

  let typedPhrase = '';
  let complete = false;
  $: hero = getCopy($language).home.hero;
  $: whatsappHref = getWhatsAppHref($language, true, $selectedSituation);
  $: prefix = { es: 'Más ', ca: 'Més ', en: 'More ' }[$language];
  $: words = { es: ['energía.', 'salud.', 'vida.'], ca: ['energia.', 'salut.', 'vida.'], en: ['energy.', 'health.', 'life.'] }[$language];

  onMount(() => watchReducedMotion(reduced => {
    if (heroVideo) heroVideo.autoplay = !reduced;
    if (reduced) heroVideo?.pause();
    else heroVideo?.play().catch(() => {});
  }));
</script>

<section class="home-hero hero-video-backdrop relative isolate w-full overflow-hidden" style="min-height: 92vh;" data-water-media>
  <video
    bind:this={heroVideo}
    class="absolute inset-0 h-full w-full object-cover"
    autoplay
    muted
    loop
    playsinline
    poster="/videos/hero-poster.webp"
    preload="metadata"
    data-hero-video
    aria-hidden="true"
  >
    <source media="(max-width: 767px)" src="/videos/hero-mobile-v2.mp4" type="video/mp4" />
    <source src="/videos/hero-v2.mp4" type="video/mp4" />
  </video>
  <div class="photo-tint" aria-hidden="true"></div>
  <div
    class="site-hero-overlay absolute inset-0"
    aria-hidden="true"
  ><canvas class="hero-water"></canvas></div>

  <div class={`home-hero-content photo-text-contrast relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-20 md:px-10 md:pt-24 lg:pt-[111px]`}>
    <div class="max-w-3xl leading-[1.02] tracking-tight">

      <span class="block text-[2.1rem] font-normal text-white md:text-6xl">{hero.intro}</span>
      <span class="sr-only">{prefix + words[2]}</span>
      <span
        class="mt-1 block text-5xl font-bold text-white md:mt-2 md:text-[5rem]"
        class:review-typed={true}
        aria-hidden="true"
      >
        <span aria-hidden="true">{prefix}</span>{#key $language}<TypedSequence {words} />{/key}
      </span>
      <span
        class="hero-accent-line mt-3 block font-serif-italic text-3xl md:text-[3.2rem]"
        class:home-hero-accent={true}
        style="color: var(--color-brand-accent);"
      >
        {hero.fromHome}
      </span>
    </div>

    <div class="mt-10 max-w-lg text-[15px] font-light leading-relaxed text-white/96 md:text-base" class:home-hero-copy={true}>
      {#each hero.mobileParagraphs as paragraph, index (paragraph)}
        <p class:mt-4={index > 0} class="md:hidden">
          {#each parseInlineHtml(paragraph) as segment}
            {#if segment.tag === 'strong'}
              <strong class={segment.className}>{segment.text}</strong>
            {:else if segment.tag === 'span'}
              <span class={segment.className}>{segment.text}</span>
            {:else if segment.tag === 'br'}
              <br />
            {:else}
              {segment.text}
            {/if}
          {/each}
        </p>
      {/each}
      {#each hero.desktopParagraphs as paragraph, index (paragraph.join('|'))}
        <p class:mt-4={index > 0} class="hidden md:block">
          {#each paragraph as line, lineIndex (line)}
            {#each parseInlineHtml(line) as segment}
              {#if segment.tag === 'strong'}
              <strong class={segment.className}>{segment.text}</strong>
            {:else if segment.tag === 'span'}
              <span class={segment.className}>{segment.text}</span>
            {:else if segment.tag === 'br'}
              <br />
            {:else}
              {segment.text}
            {/if}
            {/each}{#if lineIndex < paragraph.length - 1}<br />{/if}
          {/each}
        </p>
      {/each}
    </div>

    <div class="hero-cta mt-10 flex flex-col items-center gap-4">
      <PrimaryCta href={whatsappHref} target="_blank" rel="noopener noreferrer" label={hero.cta} surface="hero" shadowless />

    </div>
  </div>
</section>

<style>
  .review-typed { min-height: 1.08em; font-size: clamp(2.5rem, 10vw, 5rem); }
  @media (max-width: 767px) { .hero-accent-line { --newsreader-mobile-accent-size: 30; } .hero-cta { margin-top: 1.667rem; } }
  @media (min-width: 768px) { .hero-cta { max-width: 32rem; } }

  .hero-accent-line {
    font-weight: 300 !important;
  }

  .home-hero-accent { margin-top: .375rem; }
  .home-hero-copy { margin-top: 1.75rem; }
  @media (max-width: 767.98px) {
    .home-hero-copy { font-size: 14.5px; font-weight: 400; line-height: 1.6; }
    .home-hero { min-height: 0 !important; }
    .home-hero-content { padding-bottom: 40px; padding-inline: 16px; }
  }
</style>




