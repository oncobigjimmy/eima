<script lang="ts">
  import "./secondary-cta.css";
  import { onDestroy, onMount } from 'svelte';
  import { watchReducedMotion } from '$lib/motion';
  import { standardEntry } from '$lib/actions/standardEntry';
  import { getWhatsAppHref, type Language } from '$lib/i18n/copy';
  import { selectedSituation } from '$lib/data/situation';
  import { testimonialUi } from '$lib/data/testimonial-copy';
  import { testimonialChapters, getFeaturedTestimonials, patientProofCopy, type WrittenTestimonial } from '$lib/data/patient-responses';
  import { getRoutePath } from '$lib/i18n/routes';
  import PrimaryCta from '$lib/components/PrimaryCta.svelte';
  import ScreenshotModal from '$lib/components/ScreenshotModal.svelte';
  import CarouselControls from '$lib/components/CarouselControls.svelte';
  import { eimaBar } from '$lib/actions/eimaBar';
  import SearchIcon from '$lib/components/SearchIcon.svelte';
  export let pageLanguage: Language = 'es';
  type Slide = { kind: 'response'; item: WrittenTestimonial } | { kind: 'bridge1' | 'bridge2' | 'final' };
  const slides: Slide[] = [
    ...getFeaturedTestimonials('recupera').map(item => ({ kind: 'response' as const, item })), { kind: 'bridge1' },
    ...getFeaturedTestimonials('dificiles').map(item => ({ kind: 'response' as const, item })), { kind: 'bridge2' },
    ...getFeaturedTestimonials('acompanamos').map(item => ({ kind: 'response' as const, item })), { kind: 'final' }
  ];
  const chapterCounts = testimonialChapters.map(chapter => getFeaturedTestimonials(chapter).length);
  const chapterColors = ['#245b7d', '#4083a7', '#66aabf'];
  const chapterStarts = [0, chapterCounts[0] + 1, chapterCounts[0] + chapterCounts[1] + 2];
  function chapterFor(index: number) {
    return index >= chapterStarts[2] ? 2 : index >= chapterStarts[1] ? 1 : 0;
  }
  let current = 0, markerActive = true, mobile = false;
  let chapterProgress = [100 / chapterCounts[0], 0, 0];
  let sectionVisible = false;
  function seeJourney(node: HTMLElement) {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { sectionVisible = true; observer.disconnect(); } }, { threshold: .12 });
    observer.observe(node);
    return { destroy() { observer.disconnect(); } };
  }
  let markerTimer: ReturnType<typeof setTimeout>;
  let enlarged: WrittenTestimonial | null = null;
  let startX = 0, startY = 0, swiping = false, suppressClick = false;
  let dragOffset = 0, dragging = false, step = 350, reduced = false;
  let pointerId: number | null = null;
  let stage: HTMLDivElement;
  let clickTimer: ReturnType<typeof setTimeout> | undefined;
  onMount(() => {
    const mobileMedia = window.matchMedia('(max-width: 767px)');
    const sync = () => { mobile = mobileMedia.matches; step = mobile ? 262 : 350; };
    sync(); mobileMedia.addEventListener('change', sync);
    const stopMotion = watchReducedMotion(value => { reduced = value; if (value) dragOffset = 0; });
    return () => { mobileMedia.removeEventListener('change', sync); stopMotion(); };
  });
  $: copy = testimonialUi[pageLanguage];
  $: proofCopy = patientProofCopy[pageLanguage];
  $: whatsappHref = getWhatsAppHref(pageLanguage, false, $selectedSituation);
  $: chapter = chapterFor(current);
  function go(index: number) {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    if (next === current) return;
    current = next; markerActive = false; clearTimeout(markerTimer);
    const activeChapter = chapterFor(current);
    chapterProgress = chapterProgress.map((progress, index) => index < activeChapter ? 100 : index === activeChapter ? Math.max(progress, Math.min(100, (current - chapterStarts[activeChapter] + 1) / chapterCounts[activeChapter] * 100)) : progress);
    markerTimer = setTimeout(() => { markerActive = true; }, 0);
  }
  function keyboard(event: KeyboardEvent) {
    if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
      event.preventDefault(); go(event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }
  function pointerDown(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) return;
    clearTimeout(clickTimer);
    pointerId = event.pointerId;
    startX = event.clientX; startY = event.clientY;
    swiping = true; suppressClick = false;
  }
  function pointerMove(event: PointerEvent) {
    if (!swiping || pointerId !== event.pointerId) return;
    const dx = event.clientX - startX, dy = event.clientY - startY;
    if (!dragging) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { swiping = false; pointerId = null; return; }
      if (Math.abs(dx) < 8) return;
      dragging = true; suppressClick = true;
      stage?.setPointerCapture(event.pointerId);
    }
    event.preventDefault();
    const minimum = -(slides.length - 1 - current) * step, maximum = current * step;
    const resisted = dx < minimum ? minimum + (dx - minimum) * .2 : dx > maximum ? maximum + (dx - maximum) * .2 : dx;
    dragOffset = reduced ? 0 : resisted;
  }
  function pointerUp(event: PointerEvent) {
    if (!swiping || pointerId !== event.pointerId) return;
    const dx = event.clientX - startX, dy = event.clientY - startY;
    swiping = false; dragging = false; dragOffset = 0; pointerId = null;
    if (stage?.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      suppressClick = true;
      const steps = Math.max(1, Math.round(Math.abs(dx) / step));
      go(current + (dx < 0 ? steps : -steps));
    }
    clickTimer = setTimeout(() => { suppressClick = false; }, 0);
  }
  function pointerCancel(event: PointerEvent) {
    if (pointerId !== event.pointerId) return;
    swiping = false; dragging = false; dragOffset = 0; pointerId = null; suppressClick = false;
    if (stage?.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
  }
  function captureClick(event: MouseEvent) {
    if (suppressClick) { event.preventDefault(); event.stopPropagation(); suppressClick = false; }
  }
  // Crop only the unrelated first question from these previews; the dialog always shows the complete original.
  const previewTop: Record<string, number> = {
    'progress-2': .52, 'progress-3': .55,
    'difficult-day-1': .56, 'difficult-day-4': .52, 'difficult-day-5': .60, 'difficult-day-3': .67, 'difficult-day-2': .66
  };
  // These cards already show the relevant question and answer in the desktop carousel.
  const keepDesktopFraming = new Set([
    'progreso-fuerza-confianza', 'progress-2', 'progress-11', 'progress-3',
    'progress-return-pilates', 'progress-9', 'difficult-day-4', 'difficult-day-5',
    'acompanamiento-whatsapp', 'acompanamiento-animos'
  ]);

  // Keep the full text width and include the relevant question where it fits.
  const responsePreviewBands: Record<string, [number, number]> = {
    'gimnasio-y-excursiones': [.025, .445],
    'progress-12': [.02, .45],
    'difficult-day-1': [.58, .98],
    'difficult-day-weak-fog': [.04, .96],
    'difficult-day-2': [.67, .97],
    'eima-adaptation-1': [.48, .97],
    'eima-adaptation-9': [.46, .98],
    'eima-adaptation-11': [.44, .99]
  };

  function responsePreview(item: WrittenTestimonial) {
    const band = responsePreviewBands[item.id];
    if (!band) return null;
    const top = item.height * band[0];
    return { top, height: item.height * band[1] - top };
  }

  function previewBox(item: WrittenTestimonial) {
    if (item.id === 'progreso-reconocer-avances') return '58 287 846 344';
    const top = Math.round(item.height * (previewTop[item.id] ?? 0));
    const bottom = item.id === 'progress-12' ? Math.round(item.height * .49) : item.id === 'progreso-fuerza-confianza' ? Math.round(item.height * .44) : item.height;
    if (!keepDesktopFraming.has(item.id) && item.markers.length) {
      const start = Math.min(...item.markers.map(line => line.y));
      const end = Math.max(...item.markers.map(line => line.y + line.height));
      const focus = item.height * (start + end) / 200;
      const windowHeight = Math.min(item.height, focus * 2, (item.height - focus) * 2);
      if (windowHeight > 0) return `0 ${focus - windowHeight / 2} ${item.width} ${windowHeight}`;
    }
    return `0 ${top} ${item.width} ${bottom - top}`;
  }
  const spanishQuoteLines: Record<string, string> = {
    'progress-2': '…puedo volver a la rutina\nde antes del cáncer.',
    'difficult-day-2': 'Todo el día sin energía\ny con asco y vómitos.',
    'acompanamiento-whatsapp': '…un gran acompañamiento,\nno solo ejercicio físico.',
    'difficult-day-5': '…Náuseas y muchos mareos. No tengo\nfuerzas para nada.',
    'eima-adaptation-1': 'Me encanta que sea un plan adaptable\nal día a día y así no me frustro.',
    'eima-adaptation-9': 'Me he sentido acompañada con\nlas llamadas telefónicas.',
    'eima-adaptation-2': 'Me gusta saber lo que tengo que hacer\nal día siguiente.',
    'progreso-reconocer-avances': 'Las cifras, explicadas así,\nme hicieron sentir orgullosa.'
  };
  const mobileSpanishQuotes: Record<string, string> = {
    'progreso-fuerza-confianza': '…he recuperado seguridad y confianza.',
    'progress-12': '…y a sentirme «normal».',
    'progress-11': '…me he sentido un poco más yo al poder ir sola…',
    'progress-3': 'He podido ir de viaje a buen ritmo…',
    'progress-9': 'Lograr salir a caminar todos los días…',
    'difficult-day-1': 'Hemos ido a caminar pero estaba muy cansada.',
    'difficult-day-4': 'Sensación de malestar todo el día…',
    'difficult-day-5': '…Náuseas y muchos mareos.',
    'eima-adaptation-1': '…un plan adaptable al día a día…',
    'eima-adaptation-9': 'Me he sentido acompañada…',
    'eima-adaptation-2': 'Me gusta saber lo que tengo que hacer…',
    'eima-adaptation-11': '…agradezco de corazón la dedicación…'
  };
  const mobileBridgeLines = {
    es: 'Lo importante es saber <strong>cómo adaptar<br />el ejercicio</strong> a cada momento,<br />sin exigirte de más.',
    ca: 'L’important és saber <strong>com adaptar<br />l’exercici</strong> a cada moment,<br />sense exigir-te de més.',
    en: 'What matters is knowing <strong>how to adapt<br />exercise</strong> at each stage,<br />without pushing yourself too hard.'
  };
  $: mobileBridgeSubtitle = proofCopy.rows[0].subtitle?.split('</span>')[0] + '</span><span class="subtitle-line">' + mobileBridgeLines[pageLanguage] + '</span>';
  $: mobileFinal = {
    es: ['Para que puedas', 'volver a hacer las', 'cosas que más', 'echas de menos.'],
    ca: ['Perquè puguis', 'tornar a fer les', 'coses que més', 'enyores.'],
    en: ['So you can', 'get back to doing', 'the things you', 'miss the most.']
  }[pageLanguage];
  function phrase(item: WrittenTestimonial, isMobile = mobile) {
    const original = item.quote[pageLanguage] || item.caption[pageLanguage];
    if (!isMobile) return (pageLanguage === 'es' && spanishQuoteLines[item.id]) || original;
    if (pageLanguage === 'es' && mobileSpanishQuotes[item.id]) return mobileSpanishQuotes[item.id];
    if (original.length <= 48 || item.id === 'gimnasio-y-excursiones' || item.id === 'progreso-reconocer-avances') return original;
    const highlight = item.highlight[pageLanguage];
    const start = highlight && original.indexOf(highlight) >= 0 ? original.indexOf(highlight) : 0;
    const segment = original.slice(start, start + 46);
    const end = start + segment.length;
    const excerpt = end < original.length && !/\s/.test(original[end])
      ? segment.replace(/\s+\S*$/, '') : segment.trimEnd();
    return (start ? '…' : '') + excerpt + (end < original.length ? '…' : '');
  }
  function phraseParts(item: WrittenTestimonial, isMobile = mobile) {
    const text = phrase(item, isMobile), searchable = text.replace(/\n/g, ' '), highlight = item.highlight[pageLanguage];
    return highlight && searchable.includes(highlight) ? [text.slice(0, searchable.indexOf(highlight)), text.slice(searchable.indexOf(highlight), searchable.indexOf(highlight) + highlight.length), text.slice(searchable.indexOf(highlight) + highlight.length)] : [text, '', ''];
  }
  onDestroy(() => { clearTimeout(markerTimer); clearTimeout(clickTimer); });
</script>

<section class="patient-proof" aria-labelledby="patient-proof-title">
  <header use:standardEntry><h2 id="patient-proof-title">{#if pageLanguage === 'es'}Lo que nos cuentan<span class="heading-week"><br class="heading-mobile-break" /><span class="heading-desktop-space">{' '}</span>cada semana</span>{:else if pageLanguage === 'ca'}El que ens expliquen<span class="heading-week"><br class="heading-mobile-break" /><span class="heading-desktop-space">{' '}</span>cada setmana</span>{:else}What we hear<span class="heading-week"><br class="heading-mobile-break" /><span class="heading-desktop-space">{' '}</span>each week from</span>{/if}<br /><span>{copy.headingAccent}</span>{copy.headingAfter}</h2></header>
  <div class="chapter-bar eb eb-segments" data-eb="segments" data-drive="manual" data-duration="650" use:eimaBar={{ value: chapterProgress.reduce((sum, progress) => sum + progress, 0) / 300, slide: current, visible: sectionVisible }}>
    <div class="eb-segs" aria-hidden="true">
      {#each chapterColors as color}<div class="eb-seg" style:--chapter-color={color}><div class="eb-seg-fill"></div></div>{/each}
    </div>
    <div class="eb-labels">
      {#each testimonialChapters as _, index}
        <button type="button" class="eb-seg-label" class:active={chapter === index} style:--chapter-color={chapterColors[index]} aria-current={chapter === index ? 'step' : undefined} on:click={() => go(chapterStarts[index])}>
          <svg class="eb-check" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10" pathLength="1"/><path d="m6.5 11.3 3 3 6-6.4" pathLength="1"/></svg>
          <span class="chapter-desktop">{copy.chapters[index].replace(/^\s*\d+\s*[·.]\s*/, '')}</span><span class="chapter-mobile">{copy.shortChapters[index]}</span>
        </button>
      {/each}
    </div>
  </div>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex a11y_no_noninteractive_element_interactions -->
  <div class="journey-carousel" role="region" aria-roledescription="carousel" aria-label={copy.eyebrow} tabindex="0" on:keydown={keyboard}>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div class="journey-stage" class:response-active={slides[current].kind === 'response'} class:dragging bind:this={stage} role="presentation" use:seeJourney on:pointerdown={pointerDown} on:pointermove={pointerMove} on:pointerup={pointerUp} on:pointercancel={pointerCancel} on:click|capture={captureClick}>
      {#each slides as slide, index}
        {@const distance = index - current + dragOffset / step}
        {@const magnitude = Math.abs(distance)}
        <article class="journey-card" class:blue-response={slide.kind === 'response'} class:recovery-response={slide.kind === 'response' && slide.item.chapter === 'recupera'} class:support-response={slide.kind === 'response' && slide.item.chapter === 'acompanamos'} class:bridge={slide.kind !== 'response'} class:first-bridge={slide.kind === 'bridge1'} class:final={slide.kind === 'final'} class:central={index === current} aria-hidden={index !== current} style:--chapter-color={slide.kind === 'response' ? chapterColors[testimonialChapters.indexOf(slide.item.chapter)] : '#233f4e'} style:--distance={distance} style:--scale={magnitude <= 1 ? 1 - .14 * magnitude : Math.max(.74, .86 - .12 * (magnitude - 1))} style:--blur={`${Math.min(5, magnitude * 2.5)}px`} style:--opacity={magnitude <= 1 ? 1 - .4 * magnitude : Math.max(0, .6 - .32 * (magnitude - 1))} style:z-index={Math.round(100 - magnitude * 10)} style:visibility={magnitude > 2.2 ? 'hidden' : 'visible'}>
          {#if slide.kind === 'response'}
            {@const parts = phraseParts(slide.item, mobile)}
            <blockquote class="key-phrase"><button class="quote-open" type="button" tabindex={index === current ? 0 : -1} aria-label={`${copy.expand}: ${phrase(slide.item)}`} aria-haspopup="dialog" on:click={() => { enlarged = slide.item; }}>“{parts[0]}<span class:marked={index === current && markerActive && sectionVisible}>{parts[1]}</span>{parts[2]}”</button></blockquote>
            {#if slide.item.initial}<span class="patient-initial">{slide.item.initial}</span>{/if}
            <div class="capture-group" class:hint-running={index === current && sectionVisible}><button class="capture-action" type="button" tabindex={index === current ? 0 : -1} aria-label={copy.expand} aria-haspopup="dialog" on:click={() => { enlarged = slide.item; }}>
              <span class="capture-window">
                {#if magnitude <= 2.2}
                  {@const band = responsePreview(slide.item)}
                  {#if band}
                    <svg class="capture-preview" viewBox={`0 0 ${slide.item.width} ${band.height}`} role="img" aria-label={slide.item.alt}>
                      <svg width={slide.item.width} height={band.height} overflow="hidden">
                        <image href={slide.item.image} y={-band.top} width={slide.item.width} height={slide.item.height} style:filter={slide.item.cleanBackground ? 'contrast(1.15)' : undefined} />
                      </svg>
                    </svg>
                  {:else}
                    <svg class="capture-preview" viewBox={previewBox(slide.item)} role="img" aria-label={slide.item.alt} preserveAspectRatio="xMidYMid slice">
                      <image href={slide.item.image} style:filter={slide.item.cleanBackground ? 'contrast(1.15)' : undefined} width={slide.item.width} height={slide.item.height} />
                    </svg>
                  {/if}
                {/if}
              </span>
              <span class="capture-prompt" aria-hidden="true">
                <span class="magnify"><SearchIcon /></span>
                <span class="capture-hint"><span class="hint-desktop">{copy.captureHint}</span><span class="hint-mobile">{pageLanguage === 'es' ? 'Pulsa para ampliar' : pageLanguage === 'ca' ? 'Toca per ampliar' : 'Tap to enlarge'}</span></span>
              </span>
            </button></div>
          {:else if slide.kind === 'bridge1'}
            <h3>{copy.bridge1}<span>{copy.bridge1Accent}</span></h3><p class="bridge-body">{@html mobile ? mobileBridgeSubtitle : proofCopy.rows[0].subtitle}</p>
          {:else if slide.kind === 'bridge2'}
            <h3>{copy.bridge2}<span>{copy.bridge2Accent}</span>{copy.bridge2End}</h3><p class="bridge-body">{@html proofCopy.rows[1].subtitle}</p>
          {:else}
            <h3>{#if mobile}{mobileFinal[0]}<br /><span>{mobileFinal[1]}<br />{mobileFinal[2]}</span><br />{mobileFinal[3]}{:else}{copy.final}<br /><span>{copy.finalAccent}</span><br />{copy.finalEnd}{/if}</h3>
            <div class="final-cta" inert={index !== current}><PrimaryCta href={whatsappHref} target="_blank" rel="noopener noreferrer" label={copy.cta} /></div>
          {/if}
          {#if index !== current && magnitude <= 2.2}<button class="side-select" type="button" tabindex="-1" aria-label={slide.kind === 'response' ? phrase(slide.item) : copy.chapters[chapterFor(index)]} on:click={() => go(index)}></button>{/if}
        </article>
      {/each}
    </div>
    <div class="restart-slot">{#if current === slides.length - 1}<button type="button" class="restart" on:click={() => go(0)}><span>{copy.restart}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 9M4 4v6h6" /></svg></button>{/if}</div>
    <div class="journey-navigation" class:response-active={slides[current].kind === 'response'}><CarouselControls {current} total={slides.length} previousLabel={copy.previous} nextLabel={copy.next} positionLabel={proofCopy.position} previous={() => go(current - 1)} next={() => go(current + 1)}>
    </CarouselControls></div>
  </div>
  <div class="proof-ctas"><PrimaryCta href={whatsappHref} target="_blank" rel="noopener noreferrer" label={copy.cta} /><a class="secondary-cta" href={`${getRoutePath('testimonials', pageLanguage)}?tab=escritas#historias`}>{copy.all}</a></div>
</section>
{#if enlarged}<ScreenshotModal item={enlarged} {pageLanguage} close={() => { enlarged = null; }} />{/if}

<style>
  .patient-proof { background: #f8f4f0; padding: var(--home-section-start, 3.75rem) 0 var(--home-section-end, 3.75rem); overflow: clip; color: #233f4e; }
  header { max-width: 1000px; margin: 0 auto; padding: 0 1.25rem; text-align: center; }
  h2 span { font: inherit; color: #4083a7; }
  h2 { font-family: 'Playfair Display', Georgia, serif; font-size: 50px; font-weight: 500; line-height: 1.15; }
  .chapter-bar { width: min(720px, calc(100% - 40px)); margin: 2.5rem auto .15rem; }
  .chapter-bar .eb-seg-fill { background: var(--chapter-color); }
  .chapter-bar .eb-labels { margin-top: 8px; }
  .chapter-bar .eb-seg-label { position: relative; display: block; min-height: 44px; padding-bottom: 23px; color: #245b7d; font-size: 14px; white-space: nowrap; text-align: center; }
  @media (min-width: 768px) {
    .chapter-bar .eb-seg-label { cursor: pointer; }
    .chapter-bar .eb-seg-label::before { content: ''; position: absolute; inset: auto 0 100%; height: 18px; }
  }
  .chapter-bar .eb-seg-label.active { font-weight: 700; }
  .chapter-bar .eb-check { position: absolute; inset: auto auto 0 50%; transform: translateX(-50%); opacity: 0; }
  .chapter-bar .eb-check circle { fill: var(--chapter-color); stroke: none; }
  .chapter-bar .eb-check path { stroke: white; filter: drop-shadow(0 1px 1px #233f4e60); }
  .chapter-bar .eb-seg-label:global(.is-done) .eb-check { opacity: 1; }
  .chapter-mobile { display: none; }
  .journey-carousel { position: relative; isolation: isolate; outline-offset: -4px; }
  .journey-stage { position: relative; height: 360px; touch-action: pan-y pinch-zoom; user-select: none; cursor: grab; }
  .journey-stage.dragging, .journey-stage.dragging .quote-open, .journey-stage.dragging .side-select { cursor: grabbing; }
  .journey-stage.dragging .journey-card { transition: none; }
  .journey-card { position: absolute; left: 50%; top: 20px; width: 390px; height: 320px; padding: 16px; display: flex; flex-direction: column; justify-content: center; gap: 8px; background: #fff; border-radius: 12px; box-shadow: 0 18px 38px #071a2524; transform: translateX(calc(-50% + var(--distance) * 350px)) scale(var(--scale)); filter: blur(var(--blur)); opacity: var(--opacity); transition: transform var(--dur-entrada) var(--ease-calma), opacity var(--dur-entrada) var(--ease-calma); }
  .key-phrase { white-space: pre-line; font-family: 'Newsreader', Georgia, serif; font-size: 18px; line-height: 1.42; font-weight: 300; font-style: italic; min-height: 0; margin: 0; text-align: center; }
  .quote-open { display: block; width: 100%; min-height: 44px; padding: 0; border: 0; background: transparent; font: inherit; color: inherit; text-align: inherit; cursor: grab; }
  .key-phrase span { font: inherit; background: linear-gradient(rgba(64,131,167,.30), rgba(64,131,167,.30)) left center / 0% 84% no-repeat; padding-block: 0; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
  @media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
    .journey-card {
      transition-duration: 720ms;
      transition-timing-function: cubic-bezier(.15, 1, .42, 1);
    }
  }
  .key-phrase .marked { background-size: 100% 84%; transition: background-size 1100ms var(--ease-calma) 200ms; }
  .patient-initial { position: absolute; bottom: 12px; right: 18px; color: #fff; font: italic 400 19px/1.2 'Playfair Display', Georgia, serif; text-shadow: 0 1px 3px #071a2580; }
  .capture-group { position: relative; align-self: center; flex: 1; min-height: 0; width: min(260px, 100%); }
  .capture-action { display: grid; grid-template-rows: auto minmax(0, 1fr); width: 100%; height: 100%; padding: 0; border: 0; background: transparent; cursor: zoom-in; }
  .blue-response .capture-action:focus-visible { outline: none; }
  .capture-action:focus-visible .capture-window { outline: 2px solid #f8f4f0; outline-offset: 4px; }
  .capture-prompt { align-self: center; display: grid; justify-items: center; gap: 3px; opacity: 0; transform: translateY(12px); transition: opacity var(--dur-estado) var(--ease-calma), transform var(--dur-estado) var(--ease-calma); }
  .capture-hint { display: block; text-align: center; font: italic 300 11px/16px Inter, sans-serif; color: #fff; text-shadow: 0 1px 2px #071a25aa, 0 0 5px #071a2540; }
  .capture-window { position: relative; display: block; align-self: center; width: 100%; height: 105px; min-height: 0; overflow: visible; padding: 7px; border: 1px solid #ffffff75; background: #fff; border-radius: 12px; box-shadow: 0 8px 24px #071a2524; cursor: zoom-in; text-align: left; }
  .capture-preview { display: block; width: 100%; height: 100%; border-radius: 5px; }
  .magnify { position: relative; z-index: 1; margin-inline: auto; width: 30px; height: 30px; display: grid; place-items: center; background: #233f4e; color: #fff; border: 0; border-radius: 10px; box-shadow: 0 3px 12px #233f4e12; }
  .magnify :global(svg) { filter: drop-shadow(0 1px 2px #071a2566); }
  .capture-action:focus-visible .capture-prompt { opacity: 1; transform: translateY(0); }
  .hint-mobile { display: none; }
  /* Response cards share the blue testimonial treatment. */
  .blue-response { top: 50%; height: 286px; margin-top: -143px; justify-content: flex-start; padding-block: 27px 0; gap: 15px; background: var(--chapter-color); color: #fff; }
  .blue-response .key-phrase { color: #fff; }
  .blue-response .quote-open { text-shadow: 0 0 3px #071a2580, 0 0 5px #071a2533; }
  .blue-response .key-phrase span { background-image: linear-gradient(#233f4e, #233f4e); }
  .recovery-response .key-phrase span { background-image: linear-gradient(#102c3b, #102c3b); }
  .recovery-response .magnify { background: #102c3b; }
  .support-response :is(.key-phrase, .patient-initial, .capture-hint) { color: #102c3b; }
  .support-response :is(.quote-open, .patient-initial, .capture-hint) { text-shadow: none; }
  .support-response .key-phrase { font-weight: 500; }
  .support-response .key-phrase span { background-image: linear-gradient(#edf8fa, #edf8fa); }
  .blue-response button:focus-visible { outline-color: #f8f4f0; }
  @media (hover: hover) and (pointer: fine) {
    .central.blue-response:is(:hover, :focus-within) .capture-prompt { opacity: 1; transform: translateY(0); }
    .central.blue-response:is(:hover, :focus-within) { box-shadow: 0 18px 38px #071a2540, 0 0 28px #8cd0d673; }
    .central.blue-response:is(:hover, :focus-within) .capture-window { box-shadow: 0 8px 24px #071a2530, 0 0 20px #8cd0d680; }
    .journey-stage:has(.central:hover) .journey-card:not(.central) { filter: blur(calc(var(--blur) + 2px)); }
  }
  .bridge { top: 50%; height: 290px; margin-top: -145px; background: #233f4e; justify-content: center; align-items: center; text-align: center; }
  h3, h3 span { font-family: 'Playfair Display', Georgia, serif; font-weight: 400; line-height: 1.25; }
  h3 span { line-height: 0; }
  h3 { font-size: 30px; } .bridge h3 { color: #fff; } .bridge h3 span { color: #8cd0d6; }
  .first-bridge h3 span { font-weight: 600; }
  .final-cta { display: grid; place-items: center; width: 100%; }
  .bridge-body :global(strong) { font-weight: 600; }
  .heading-mobile-break { display: none; }
  .heading-week { color: inherit; }
  .bridge-body :global(.subtitle-line) { display: block; }
  .bridge-body :global(.subtitle-line + .subtitle-line) { margin-top: .5rem; }
  .bridge-body { font: 300 14px/1.65 Inter, sans-serif; color: #f8f4f0; margin-top: 1rem; }
  .final { height: 320px; margin-top: -160px; border: 1px solid #8cd0d640; justify-content: center; align-items: center; text-align: center; }
  .final h3 { font-size: 30px; margin-bottom: 2.5rem; } .final h3 span { color: #8cd0d6; }
  .restart-slot { position: absolute; top: 150px; left: calc(50% + 215px); width: 150px; }
  .restart { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-width: 44px; min-height: 58px; color: #233f4e; font-size: 13px; padding: 8px 12px; border: 1px solid transparent; border-radius: 12px; transition: background var(--dur-estado) var(--ease-calma), border-color var(--dur-estado) var(--ease-calma); }
  .restart svg { width: 22px; height: 22px; }
  @media (hover: hover) and (pointer: fine) { .restart:is(:hover, :focus-visible) { background: #fff; border-color: #8cd0d6; } }
  .side-select { position: absolute; inset: 0; width: 100%; border-radius: inherit; cursor: grab; }
  .proof-ctas { display: flex; justify-content: center; gap: 16px; padding: 0 1.25rem; margin-top: 2rem; }
  button:focus-visible, a:focus-visible, .journey-carousel:focus-visible { outline: 2px solid #4083a7; outline-offset: 4px; }
  @media (max-width: 767px) {
    h2 { font-size: 32px; } h2 > span:last-child { --newsreader-mobile-accent-size: 36; } .heading-mobile-break { display: block; } .heading-desktop-space { display: none; } .chapter-desktop { display: none; } .chapter-mobile { display: inline; }
    .chapter-bar { margin-top: 2rem; margin-bottom: 0; }
    .chapter-bar .eb-labels { margin-top: 5px; }
    .chapter-bar .eb-seg-label { min-height: 35px; padding-bottom: 18px; font-size: clamp(9px, 2.75vw, 12px); }
    .chapter-bar .eb-check { width: 15px; height: 15px; }
    .journey-stage { height: 340px; }
    .journey-stage.response-active { height: 322px; }
    .journey-card { width: 300px; height: 320px; padding: 16px; gap: 10px; transform: translateX(calc(-50% + var(--distance) * 262px)) scale(var(--scale)); }
    .blue-response { height: 286px; padding-block: 20px 0; gap: 14px; }
    .key-phrase { font-size: 18px; white-space: normal; }
    .key-phrase span { background-position: left calc(50% + 1px); }
    .quote-open { text-wrap: balance; }
    .first-bridge { padding-block: 20px 26px; gap: 8px; }
    .first-bridge h3 { line-height: 32px; }
    .first-bridge .bridge-body { margin-top: .5rem; line-height: 1.5; }
    .capture-group { width: min(224px, 100%); }
    .capture-window { height: 100px; }
    .bridge { height: 310px; margin-top: -155px; }
    .final { height: 320px; margin-top: -160px; }
    h3 { font-size: 28px; } .final h3 { font-size: 26px; margin-bottom: 1rem; }
    .restart-slot { position: absolute; z-index: 110; top: 273px; left: calc(50% - 134px); width: 268px; display: flex; justify-content: center; height: 44px; margin: 0; }
    .restart { flex-direction: row; min-height: 44px; color: #F4F4F8; }
    .restart:is(:hover, :focus-visible) { color: #233f4e; background: #fff; }
    .final { padding-bottom: 56px; }
    .journey-navigation { margin-top: 20px; }
    .journey-navigation.response-active { margin-top: 15px; }
    .hint-desktop { display: none; } .hint-mobile { display: inline; }
    .hint-running .capture-prompt { animation: mobile-capture-prompt 350ms var(--ease-calma) 650ms both; }
    .proof-ctas { width: 300px; max-width: 100%; padding: 0; margin: 2rem auto 0; flex-direction: column; }
    .proof-ctas :global(.primary-cta), :global(.secondary-cta) { width: 100%; }
  }
  @keyframes mobile-capture-prompt { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
  @media (prefers-reduced-motion: reduce) { .key-phrase span { background-size: 100% 84%; } .journey-card, .key-phrase .marked, .capture-prompt { transition: none; } .hint-running .capture-prompt { animation: none; opacity: 1; transform: none; } }
</style>
