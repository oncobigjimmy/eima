<script>
  export let data;
</script>

<svelte:head>
  <title>Política de privacidad | Eima Salut</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="patient-privacy">
  {@html data.patientPrivacyHtml}
</div>

<style>
  @font-face {
    font-family: Fraunces;
    src: url('/fonts/fraunces/fraunces-latin-300-normal.woff2') format('woff2');
    font-style: normal;
    font-weight: 300;
    font-display: swap;
  }

  .patient-privacy :global(h2) {
    color: var(--color-brand-soft);
    font-family: Fraunces, Georgia, serif;
    font-weight: 300 !important;
    font-size: clamp(1.5rem, 3vw, 1.875rem);
    line-height: 1.25;
  }
</style>
