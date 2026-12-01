import { getCanonicalPath } from '$lib/i18n/routes';

/** @type {import('@sveltejs/kit/hooks').Transport} */
export const transport = {};

/** @type {import('@sveltejs/kit/hooks').Reroute} */
export function reroute({ url }) {
  return getCanonicalPath(url.pathname) ?? url.pathname;
}
