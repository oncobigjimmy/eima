import { page as state } from '$app/state';
import { toStore } from 'svelte/store';

// Keep legacy Svelte components reactive to Kit 3 navigation state.
export function createPageStore() {
  return toStore(() => ({ url: state.url, status: state.status }));
}
