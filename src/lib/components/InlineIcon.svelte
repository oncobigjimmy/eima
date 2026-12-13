<script lang="ts">
  export let name: string;
  let className = '';
  export { className as class };

  const paths: Record<string, string> = {
    expand_more: 'm6 9 6 6 6-6',
    arrow_forward: 'M4 12h15m-6-6 6 6-6 6',
    call: 'M8 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-4l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z',
    chat: 'M4 4h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H8l-5 3V5a1 1 0 0 1 1-1Zm3 5h10M7 13h7',
    mail: 'M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 2 9 6 9-6',
    edit_note: 'M4 6h13M4 11h10M4 16h6m3 4 1-4 6-6 3 3-6 6-4 1Z',
    map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15',
    calendar_month: 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01M16 17h.01',
    calendar_today: 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5',
    account_circle: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM6 19a6 6 0 0 1 12 0m-3-9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    update: 'M4 11a8 8 0 1 1 2 7m-2-7V5m0 6h6m2-4v5l3 2',
    schedule: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-5v5l4 2',
    favorite: 'M12 21S3 15 3 9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 12-9 12Z',
    healing: 'm4 10 6-6a4 4 0 0 1 5 0l5 5a4 4 0 0 1 0 5l-6 6a4 4 0 0 1-5 0l-5-5a4 4 0 0 1 0-5Zm5 6 7-7m-7 0 7 7',
    fitness_center: 'M8 12h8M3 9v6m4-8v10m10-10v10m4-8v6',
    back_hand: 'M6 13V9a1.5 1.5 0 0 1 3 0v3-7a1.5 1.5 0 0 1 3 0v6-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v7-3a1.5 1.5 0 0 1 3 0v4a7 7 0 0 1-7 7h-1c-3 0-4-1-6-4l-3-4a1.5 1.5 0 0 1 2-2Z',
    school: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v5l6 3 6-3v-5m4-2v7',
  };
</script>

<svg class={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d={paths[name]} />
</svg>

<style>
  svg { display: inline-block; flex: none; width: 1em; height: 1em; font-size: 24px; }
</style>
