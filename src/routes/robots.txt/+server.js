import { site } from '$lib/site';

export const prerender = true;

export function GET() {
  return new Response(`User-agent: *
Allow: /
Content-Signal: search=yes, ai-train=no

Sitemap: ${site.url}/sitemap.xml
Sitemap: ${site.url}/sitemap_index.xml
`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
