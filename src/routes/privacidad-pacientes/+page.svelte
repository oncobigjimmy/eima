<script>
  export let data;
</script>

<svelte:head>
  <title>Política de privacidad de pacientes | Eima Salut</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="patient-privacy">
  {@html data.patientPrivacyHtml}
</div>

<style>
  @font-face {
    font-family: Fraunces;
    src: url('/fonts/fraunces/fraunces-latin-400-normal.woff2') format('woff2');
    font-style: normal;
    font-weight: 400;
    font-display: swap;
  }

  .patient-privacy :global(article), .patient-privacy :global(h1) { color: white; }
  .patient-privacy :global(h2) {
    color: white;
    font-family: Fraunces, Georgia, serif;
    font-size: clamp(1.5rem, 3vw, 1.875rem);
    line-height: 1.25;
  }
  .patient-privacy :global(p), .patient-privacy :global(li) { font-weight: 400; }
  .patient-privacy :global(a) { color: #a5dce1; }
</style>
