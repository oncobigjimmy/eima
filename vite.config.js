import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';

import adapter from '@sveltejs/adapter-node';
import { mdsvex } from 'mdsvex';
import { appendFileSync, copyFileSync, renameSync, writeFileSync } from 'node:fs';
import { getSitemapLastmod } from './server/sitemap-lastmod.mjs';

const nodeAdapter = adapter();
const canonicalAdapter = {
  ...nodeAdapter,
  async adapt(builder) {
    await nodeAdapter.adapt(builder);
    renameSync('build/handler.js', 'build/svelte-handler.js');
    copyFileSync('server/canonical-domain.mjs', 'build/canonical-domain.mjs');
    copyFileSync('server/video-cache.mjs', 'build/video-cache.mjs');
    appendFileSync(
      'build/index.js',
      "\nimport { server as nodeServer } from './server/adapter-index.js';\n" +
        "import { applyVideoCache } from './video-cache.mjs';\n" +
        "nodeServer.prependListener('request', applyVideoCache);\n"
    );
    writeFileSync(
      'build/handler.js',
      "import { handler as appHandler } from './svelte-handler.js';\n" +
        "import { withCanonicalDomain } from './canonical-domain.mjs';\n" +
        "import { applyVideoCache } from './video-cache.mjs';\n" +
        'const canonicalHandler = withCanonicalDomain(appHandler);\n' +
        'export const handler = (request, response, next) => {\n' +
        '  applyVideoCache(request, response);\n' +
        '  return canonicalHandler(request, response, next);\n' +
        '};\n'
    );
  }
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
  extensions: ['.svelte', '.md'],
  preprocess: [
    mdsvex({
      extensions: ['.md']
    })
  ],
  adapter: canonicalAdapter,
  alias: { "$lib": "src/lib" },
  prerender: {
    // The localized homepages now negotiate their format at request time.
    // Seed these localized routes so the crawler can still prerender them and their articles.
    entries: [
      '*',
      '/ca/blog',
      '/en/blog',
      '/ca/privacitat-pacients',
      '/en/patient-privacy',
      '/ca/blog.xml',
      '/en/blog.xml'
    ]
  }
};

export default defineConfig({
  plugins: [tailwindcss(), sveltekit(config)],
  define: {
    'import.meta.env.SITEMAP_LASTMOD': JSON.stringify(getSitemapLastmod()),
    'import.meta.env.VERCEL_ANALYTICS_ID': JSON.stringify(process.env.VERCEL_ANALYTICS_ID)
  }
});
