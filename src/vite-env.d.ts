/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the trips API. Empty = serve the static JSON in /public. */
  readonly VITE_API_URL?: string;
}
