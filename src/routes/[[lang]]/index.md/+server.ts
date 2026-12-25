import { error } from '@sveltejs/kit';
import { homepageMarkdownResponse } from '$lib/server/agent-content';
import type { RequestHandler } from './$types';

export const prerender = true;

export function entries() {
  return [{ lang: undefined }, { lang: 'ca' }, { lang: 'en' }];
}

export const GET: RequestHandler = ({ params }) => {
  const { lang } = params;
  if (lang !== undefined && lang !== 'ca' && lang !== 'en') error(404);
  return homepageMarkdownResponse(lang ?? 'es');
};
