/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_BASE_PATH?: string;
  /** 'true' keeps the whole build out of search results (previews). */
  readonly VITE_NOINDEX?: string;
  readonly VITE_API_BASE_URL?: string;
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
