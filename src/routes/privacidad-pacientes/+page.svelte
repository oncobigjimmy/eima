<script>
  export let data;
</script>

<svelte:head>
  <title>Política de privacidad de pacientes | Eima Salut</title>
  <meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="bg-default">
  {@html data.patientPrivacyHtml}
</div>
