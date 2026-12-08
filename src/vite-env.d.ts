/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL da API pública de indicadores. Vazia ("") desliga a busca. */
  readonly VITE_API_INDICADORES_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
