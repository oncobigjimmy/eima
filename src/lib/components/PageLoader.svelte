<script>
  import { onMount } from 'svelte';
  import { mallorcaPath, mallorcaLetterPath } from '$lib/brand/mallorca';

  let visible = true;
  /** @type {SVGGElement} */
  let islandFill;

  onMount(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const layout = document.querySelector('.site-water-layout');
    const video = document.querySelector('video[data-hero-video]');
    const started = performance.now();
    const maxWait = 1800;
    let frame = 0;

    /** @param {number} now */
    function update(now) {
      const waterReady = Boolean(layout?.matches('.water-rendered, .water-no-gl'));
      const bounds = video?.getBoundingClientRect();
      const videoInView = bounds && bounds.top < window.innerHeight && bounds.bottom > 0;
      const videoReady = reduced || !videoInView || !(video instanceof HTMLVideoElement)
        || video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA || Boolean(video.error);
      const fill = islandFill.getAnimations()[0];
      const fillComplete = reduced || !fill || fill.playState === 'finished';
      if (fillComplete && ((waterReady && videoReady) || now - started >= maxWait)) {
        visible = false;
        return;
      }
      frame = requestAnimationFrame(update);
    }

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  });
</script>

{#if visible}
  <div class="page-loader" aria-hidden="true">
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="loader-mallorca" d={mallorcaPath} />
        <path id="loader-mallorca-e" d={mallorcaLetterPath} />
      </defs>
      <g>
        <use href="#loader-mallorca" fill="#fff" />
        <use href="#loader-mallorca-e" fill="#4083A7" />
      </g>
      <g class="island-fill" bind:this={islandFill}>
        <use href="#loader-mallorca" fill="#4083A7" />
        <use href="#loader-mallorca-e" fill="#fff" />
      </g>
    </svg>
  </div>
{/if}

<style>
  .page-loader {
    position: fixed;
    z-index: 100;
    inset: 0;
    display: grid;
    place-items: center;
    -webkit-backdrop-filter: blur(16px);
    backdrop-filter: blur(16px);
    pointer-events: none;
    opacity: 1;
    /* A failed JS bundle must not leave the mark on screen indefinitely. */
    animation: loader-failsafe 0s 5s forwards;
  }
  .page-loader svg {
    display: block;
    width: clamp(120px, 18vw, 160px);
    overflow: visible;
    visibility: hidden;
    animation: loader-mark 0s 120ms forwards;
    filter: drop-shadow(0 3px 5px #071a25b3) drop-shadow(0 8px 20px #071a2580);
  }
  @keyframes loader-mark { to { visibility: visible; } }
  .island-fill {
    clip-path: inset(100% 0 0);
    animation: loader-fill 1s linear 120ms both;
  }
  @keyframes loader-fill {
    100% { clip-path: inset(0); }
  }
  @media (prefers-reduced-motion: reduce) {
    .island-fill { animation: none; clip-path: inset(0); }
  }
  @keyframes loader-failsafe { to { opacity: 0; } }
</style>
