import { json } from '@sveltejs/kit';
import { serverCard } from '$lib/server/agent-mcp';

export const prerender = true;

export function GET() {
  return json(serverCard);
}
