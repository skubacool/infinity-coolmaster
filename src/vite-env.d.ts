/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Origin of the Cloudflare Worker API, e.g. https://icm-api.<account>.workers.dev */
  readonly VITE_API_URL: string | undefined;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** The admin's "Rayong Project" row, read by vite.config.ts at build time. */
declare const __FIRST_PROJECT_ROW__: Partial<
  import('./content/first-project').FirstProjectRow
> | null;
