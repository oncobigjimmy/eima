<script>
  import { onMount } from 'svelte';
  import { mallorcaPath, mallorcaLetterPath } from '$lib/brand/mallorca';

  let visible = true;
  let ready = false;

  onMount(() => {
    const started = performance.now();
    let secondFrame = 0;
    let removal = 0;

    function finish() {
      if (ready || !visible) return;
      const elapsed = performance.now() - started;
      if (elapsed < 400) { visible = false; return; }
      ready = true;
      removal = window.setTimeout(() => { visible = false; }, 200);
    }

    // Two frames allow the first rendered page to paint before fading the loader.
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(finish);
    });
    const deadline = window.setTimeout(finish, 1300);
    return () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      clearTimeout(deadline);
      clearTimeout(removal);
    };
  });
</script>

{#if visible}
  <div class="page-loader" class:ready aria-hidden="true">
    <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id="loader-mallorca" d={mallorcaPath} />
        <path id="loader-mallorca-e" d={mallorcaLetterPath} />
        <mask id="loader-fill-mask">
          <rect class="island-fill" width="512" height="512" fill="#fff" />
        </mask>
      </defs>
      <g>
        <use href="#loader-mallorca" fill="#fff" />
        <use href="#loader-mallorca-e" fill="#4083A7" />
      </g>
      <g mask="url(#loader-fill-mask)">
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
    opacity: 0;
    transition: opacity 200ms ease;
    animation: loader-show 0s 400ms forwards, loader-failsafe 200ms ease 1300ms forwards;
  }
  .page-loader.ready { opacity: 0; animation: none; }
  .page-loader svg {
    display: block;
    width: clamp(120px, 18vw, 160px);
    overflow: visible;
    filter: drop-shadow(0 3px 5px #071a25b3) drop-shadow(0 8px 20px #071a2580);
  }
  .island-fill {
    transform-origin: 0 512px;
    animation: loader-fill 1s linear 400ms both;
  }
  @keyframes loader-show { to { opacity: 1; } }
  @keyframes loader-fill { from { transform: scaleY(0); } to { transform: scaleY(1); } }
  @keyframes loader-failsafe { from { opacity: 1; } to { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .island-fill { animation: none; }
    .page-loader { transition: none; animation-duration: 0s; }
  }
</style>
