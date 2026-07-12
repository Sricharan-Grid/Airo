/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SESSION_EMAIL_KEY: string
  readonly VITE_SESSION_DEVICES_KEY: string
  readonly VITE_MAP_TILE_URL: string
  readonly VITE_MAP_ATTRIBUTION: string
  readonly VITE_MAP_DEFAULT_LAT: string
  readonly VITE_MAP_DEFAULT_LNG: string
  readonly VITE_MAP_DEFAULT_ZOOM: string
  readonly VITE_GEOCODING_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
