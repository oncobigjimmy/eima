import { getLlmsText } from '$lib/server/agent-content';

export const prerender = true;

export function GET() {
  return new Response(getLlmsText(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
