import { useEffect } from 'react'
import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import { Icon } from '../Icons'
import { getMapPinMarkerHtml, MAP_PIN_HEIGHT, MAP_PIN_WIDTH } from '../Icons/MapPin'
import type { Device } from '../../types/device'
import { env } from '../../config/env'
import 'leaflet/dist/leaflet.css'
import './MapView.scss'

interface MapViewProps {
  devices: Device[]
  flyTo: { lat: number; lng: number } | null
  onFlyToComplete: () => void
}

function FlyToHandler({
  flyTo,
  onComplete,
}: {
  flyTo: { lat: number; lng: number } | null
  onComplete: () => void
}) {
  const map = useMap()

  useEffect(() => {
    if (!flyTo) return
    map.flyTo([flyTo.lat, flyTo.lng], 15, { duration: 1.2 })
    onComplete()
  }, [flyTo, map, onComplete])

  return null
}

function MapResizeHandler() {
  const map = useMap()

  useEffect(() => {
    const handleResize = () => {
      map.invalidateSize()
    }

    const timer = window.setTimeout(() => map.invalidateSize(), 150)

    window.addEventListener('resize', handleResize)

    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('resize', handleResize)
    }
  }, [map])

  return null
}

function MapControls() {
  const map = useMap()

  const handleLocate = () => {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(
      (position) => {
        map.flyTo([position.coords.latitude, position.coords.longitude], 15, { duration: 1.2 })
      },
      () => undefined,
      { enableHighAccuracy: true },
    )
  }

  return (
    <div className="map-view__controls">
      <div className="map-view__zoom">
        <button type="button" className="map-view__control-btn" onClick={() => map.zoomIn()} aria-label="Zoom in">
          +
        </button>
        <button type="button" className="map-view__control-btn" onClick={() => map.zoomOut()} aria-label="Zoom out">
          −
        </button>
      </div>
      <button
        type="button"
        className="map-view__control-btn map-view__control-btn--locate"
        onClick={handleLocate}
        aria-label="Go to current location"
      >
        <Icon name="locate" size={18} />
      </button>
    </div>
  )
}

function createDeviceIcon(deviceId: string) {
  return L.divIcon({
    className: 'map-marker',
    html: getMapPinMarkerHtml(deviceId),
    iconSize: [MAP_PIN_WIDTH, MAP_PIN_HEIGHT],
    iconAnchor: [MAP_PIN_WIDTH / 2, MAP_PIN_HEIGHT],
    popupAnchor: [0, -MAP_PIN_HEIGHT + 4],
  })
}

function MapView({ devices, flyTo, onFlyToComplete }: MapViewProps) {
  const center: [number, number] = [env.mapDefaultLat, env.mapDefaultLng]

  return (
    <div className="map-view">
      <MapContainer center={center} zoom={env.mapDefaultZoom} className="map-view__map" zoomControl={false}>
        <TileLayer attribution={env.mapAttribution} url={env.mapTileUrl} />
        <FlyToHandler flyTo={flyTo} onComplete={onFlyToComplete} />
        <MapResizeHandler />
        <MapControls />
        {devices.map((device) => (
          <Marker key={device.id} position={[device.lat, device.lng]} icon={createDeviceIcon(device.id)} />
        ))}
      </MapContainer>
    </div>
  )
}

export default MapView
