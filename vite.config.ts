import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * The first project's status appears inside guides, page descriptions and
 * llms.txt, so the build reads it from the admin once and compiles it in.
 */
const firstProjectRow = async (api: string): Promise<unknown> => {
  if (!api) return null;
  try {
    const response = await fetch(`${api.replace(/\/+$/, '')}/api/cms`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const cms = (await response.json()) as { first_project?: unknown[] };
    return cms.first_project?.[0] ?? null;
  } catch (error) {
    // The production build stops later if the CMS is down (prerender.mjs).
    console.warn(`first project not read from ${api}: ${String(error)}`);
    return null;
  }
};

// https://vitejs.dev/config/
export default defineConfig(async ({ mode }) => ({
  define: {
    __FIRST_PROJECT_ROW__: JSON.stringify(
      await firstProjectRow(loadEnv(mode, process.cwd(), '').VITE_API_URL ?? '')
    ),
  },
  plugins: [react()],
  // GitHub Pages base path.
  // Serving at the custom domain https://infinitycoolmaster.com/ -> root base.
  // (If ever reverting to https://<user>.github.io/<repo>/, set '/<repo>/'.)
  base: '/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
  },
}));
