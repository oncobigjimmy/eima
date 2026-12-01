import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';

import adapter from '@sveltejs/adapter-node';
import { mdsvex } from 'mdsvex';
import { copyFileSync, renameSync, writeFileSync } from 'node:fs';

const nodeAdapter = adapter();
const canonicalAdapter = {
  ...nodeAdapter,
  async adapt(builder) {
    await nodeAdapter.adapt(builder);
    renameSync('build/handler.js', 'build/svelte-handler.js');
    copyFileSync('server/canonical-domain.mjs', 'build/canonical-domain.mjs');
    writeFileSync(
      'build/handler.js',
      "import { handler as appHandler } from './svelte-handler.js';\n" +
        "import { withCanonicalDomain } from './canonical-domain.mjs';\n" +
        'export const handler = withCanonicalDomain(appHandler);\n'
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
  prerender: { entries: ['*', '/ca/blog.xml', '/en/blog.xml'] }
};

export default defineConfig({
  plugins: [tailwindcss(), sveltekit(config)],
  define: {
    'import.meta.env.VERCEL_ANALYTICS_ID': JSON.stringify(process.env.VERCEL_ANALYTICS_ID)
  }
});
