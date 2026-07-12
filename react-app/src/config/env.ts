export const env = {
  sessionEmailKey: import.meta.env.VITE_SESSION_EMAIL_KEY,
  sessionDevicesKey: import.meta.env.VITE_SESSION_DEVICES_KEY,
  mapTileUrl: import.meta.env.VITE_MAP_TILE_URL,
  mapAttribution: import.meta.env.VITE_MAP_ATTRIBUTION,
  mapDefaultLat: Number(import.meta.env.VITE_MAP_DEFAULT_LAT),
  mapDefaultLng: Number(import.meta.env.VITE_MAP_DEFAULT_LNG),
  mapDefaultZoom: Number(import.meta.env.VITE_MAP_DEFAULT_ZOOM),
  geocodingUrl: import.meta.env.VITE_GEOCODING_URL,
}
