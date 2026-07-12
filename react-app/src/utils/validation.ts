import type { DeviceFormData, DeviceFormErrors } from '../types/device'

export function validateDeviceForm(data: DeviceFormData): DeviceFormErrors {
  const errors: DeviceFormErrors = {}
  const name = data.name.trim()

  if (!name) {
    errors.name = 'Name is required'
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters'
  } else if (name.length > 64) {
    errors.name = 'Name must be 64 characters or less'
  }

  if (data.type === 'device' && !data.gatewayId) {
    errors.gatewayId = 'Gateway is required'
  }

  if (!data.location.trim()) {
    errors.location = 'Location is required'
  }

  return errors
}
