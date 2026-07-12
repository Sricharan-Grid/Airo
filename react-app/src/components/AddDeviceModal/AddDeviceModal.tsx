import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { Device, DeviceFormData, DeviceFormErrors, DeviceType } from '../../types/device'
import { geocodeAddress } from '../../utils/geocoding'
import { validateDeviceForm } from '../../utils/validation'
import { Icon } from '../Icons'
import './AddDeviceModal.scss'

interface AddDeviceModalProps {
  isOpen: boolean
  gateways: Device[]
  onClose: () => void
  onAdd: (device: Omit<Device, 'id'>) => void
}

const initialFormData: DeviceFormData = {
  type: 'device',
  name: '',
  description: '',
  gatewayId: '',
  location: '',
  lat: null,
  lng: null,
}

function AddDeviceModal({ isOpen, gateways, onClose, onAdd }: AddDeviceModalProps) {
  const [formData, setFormData] = useState<DeviceFormData>(initialFormData)
  const [errors, setErrors] = useState<DeviceFormErrors>({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setFormData(initialFormData)
      setErrors({})
      setSubmitError('')
    }
  }, [isOpen])

  if (!isOpen) return null

  const updateField = <K extends keyof DeviceFormData>(key: K, value: DeviceFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setSubmitError('')
  }

  const handleTypeChange = (type: DeviceType) => {
    updateField('type', type)
    if (type === 'gateway') {
      updateField('gatewayId', '')
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validationErrors = validateDeviceForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)

    let lat = formData.lat
    let lng = formData.lng
    let location = formData.location.trim()

    if (lat === null || lng === null) {
      const geocoded = await geocodeAddress(location)
      if (!geocoded) {
        setErrors({ location: 'Could not find this location. Try a more specific address.' })
        setIsSubmitting(false)
        return
      }
      lat = geocoded.lat
      lng = geocoded.lng
      location = geocoded.displayName
    }

    onAdd({
      type: formData.type,
      name: formData.name.trim(),
      description: formData.description.trim(),
      gatewayId: formData.type === 'device' ? formData.gatewayId : undefined,
      location,
      lat,
      lng,
    })

    setIsSubmitting(false)
    onClose()
  }

  return (
    <div className="modal add-device-modal" role="dialog" aria-modal="true" aria-labelledby="add-device-title">
      <button type="button" className="modal__backdrop" onClick={onClose} aria-label="Close modal" />
      <div className="modal__dialog add-device-modal__dialog">
        <div className="modal__header">
          <h2 id="add-device-title" className="modal__title">
            Add new
          </h2>
          <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
            <Icon name="close" size={20} />
          </button>
        </div>

        <form className="modal__body add-device-modal__form" onSubmit={handleSubmit}>
          <div className="segment add-device-modal__segment">
            <button
              type="button"
              className={`segment__item ${formData.type === 'gateway' ? 'segment__item--active' : ''}`}
              onClick={() => handleTypeChange('gateway')}
            >
              Gateway
            </button>
            <button
              type="button"
              className={`segment__item ${formData.type === 'device' ? 'segment__item--active' : ''}`}
              onClick={() => handleTypeChange('device')}
            >
              Device
            </button>
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor="device-name">
              {formData.type === 'gateway' ? "Gateway's name" : "Device's name"}
            </label>
            <div className={`input ${errors.name ? 'input--error' : ''}`}>
              <div className="input__wrapper">
                <input
                  id="device-name"
                  type="text"
                  className="input__field"
                  placeholder="Type name..."
                  value={formData.name}
                  onChange={(event) => updateField('name', event.target.value)}
                />
              </div>
              {errors.name && <span className="input__error">{errors.name}</span>}
            </div>
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor="device-description">
              Description
            </label>
            <textarea
              id="device-description"
              className="form-field__textarea"
              placeholder="Type description..."
              value={formData.description}
              onChange={(event) => updateField('description', event.target.value)}
            />
          </div>

          {formData.type === 'device' && (
            <div className="form-field">
              <label className="form-field__label" htmlFor="device-gateway">
                Gateway
              </label>
              <div className={`select ${errors.gatewayId ? 'select--error' : ''}`}>
                <select
                  id="device-gateway"
                  className="select__field"
                  value={formData.gatewayId}
                  onChange={(event) => updateField('gatewayId', event.target.value)}
                >
                  <option value="">Select gateway</option>
                  {gateways.map((gateway) => (
                    <option key={gateway.id} value={gateway.id}>
                      {gateway.name}
                    </option>
                  ))}
                </select>
                {errors.gatewayId && <span className="select__error">{errors.gatewayId}</span>}
                {gateways.length === 0 && (
                  <span className="select__error">Add a gateway first before adding a device.</span>
                )}
              </div>
            </div>
          )}

          <div className="form-field">
            <label className="form-field__label" htmlFor="device-location">
              Location
            </label>
            <div className={`input ${errors.location ? 'input--error' : ''}`}>
              <div className="input__wrapper">
                <input
                  id="device-location"
                  type="text"
                  className="input__field"
                  placeholder="Type address..."
                  value={formData.location}
                  onChange={(event) => {
                    updateField('location', event.target.value)
                    updateField('lat', null)
                    updateField('lng', null)
                  }}
                />
                <span className="input__icon input__action" aria-hidden="true">
                  <Icon name="location-pin" size={18} />
                </span>
              </div>
              {errors.location && <span className="input__error">{errors.location}</span>}
            </div>
          </div>

          {submitError && <p className="add-device-modal__submit-error">{submitError}</p>}

          <div className="modal__footer add-device-modal__footer">
            <button
              type="submit"
              className="btn btn--primary btn--full"
              disabled={isSubmitting || (formData.type === 'device' && gateways.length === 0)}
            >
              <span className="btn__label">
                {isSubmitting ? 'Adding...' : `Add ${formData.type}`}
              </span>
            </button>
            <button type="button" className="btn btn--secondary btn--full" onClick={onClose}>
              <span className="btn__label">Cancel</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddDeviceModal
