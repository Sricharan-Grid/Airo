import { useCallback, useState } from 'react'
import type { Device } from '../../types/device'
import { getSessionDevices, setSessionDevices } from '../../utils/session'
import Header from '../Header/Header'
import SidePanel from '../SidePanel/SidePanel'
import MapView from '../MapView/MapView'
import AddDeviceModal from '../AddDeviceModal/AddDeviceModal'
import './MapPage.scss'

function MapPage() {
  const [devices, setDevices] = useState<Device[]>(() => getSessionDevices())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [flyTo, setFlyTo] = useState<{ lat: number; lng: number } | null>(null)
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null)

  const gateways = devices.filter((device) => device.type === 'gateway')

  const persistDevices = useCallback((nextDevices: Device[]) => {
    setDevices(nextDevices)
    setSessionDevices(nextDevices)
  }, [])

  const handleAddDevice = (deviceData: Omit<Device, 'id'>) => {
    const newDevice: Device = {
      ...deviceData,
      id: crypto.randomUUID(),
    }
    persistDevices([...devices, newDevice])
    setSelectedDeviceId(newDevice.id)
    setFlyTo({ lat: newDevice.lat, lng: newDevice.lng })
  }

  const handleRemoveDevice = (id: string) => {
    persistDevices(devices.filter((device) => device.id !== id))
    if (selectedDeviceId === id) {
      setSelectedDeviceId(null)
    }
  }

  const handleDeviceClick = (device: Device) => {
    setSelectedDeviceId(device.id)
    setFlyTo({ lat: device.lat, lng: device.lng })
  }

  const handleSearchLocation = (lat: number, lng: number) => {
    setSelectedDeviceId(null)
    setFlyTo({ lat, lng })
  }

  return (
    <div className="map-page">
      <Header
        onSearchLocation={handleSearchLocation}
      />

      <div className="map-page__content">
        <div className="map-page__map-area">
          <MapView devices={devices} flyTo={flyTo} onFlyToComplete={() => setFlyTo(null)} />
        </div>
        <SidePanel
          devices={devices}
          selectedDeviceId={selectedDeviceId}
          onAddNew={() => setIsModalOpen(true)}
          onDeviceClick={handleDeviceClick}
          onRemoveDevice={handleRemoveDevice}
        />
      </div>

      <AddDeviceModal
        isOpen={isModalOpen}
        gateways={gateways}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddDevice}
      />
    </div>
  )
}

export default MapPage
