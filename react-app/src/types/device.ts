export type DeviceType = 'gateway' | 'device'

export interface Device {
  id: string
  type: DeviceType
  name: string
  description: string
  gatewayId?: string
  location: string
  lat: number
  lng: number
}

export interface DeviceFormData {
  type: DeviceType
  name: string
  description: string
  gatewayId: string
  location: string
  lat: number | null
  lng: number | null
}

export interface DeviceFormErrors {
  name?: string
  gatewayId?: string
  location?: string
}
