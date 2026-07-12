import { useNavigate } from 'react-router-dom'
import userAvatar from '../../assets/images/user-avatar.svg'
import { Icon } from '../Icons'
import type { Device } from '../../types/device'
import { clearSession, getDisplayName, getEmailHandle, getSessionEmail } from '../../utils/session'
import './SidePanel.scss'

interface SidePanelProps {
  devices: Device[]
  selectedDeviceId: string | null
  onAddNew: () => void
  onDeviceClick: (device: Device) => void
  onRemoveDevice: (id: string) => void
}

function formatLocation(location: string): string {
  const parts = location.split(',').map((part) => part.trim())
  if (parts.length <= 4) return location
  return parts.slice(0, 4).join(', ')
}

function SidePanel({
  devices,
  selectedDeviceId,
  onAddNew,
  onDeviceClick,
  onRemoveDevice,
}: SidePanelProps) {
  const navigate = useNavigate()
  const email = getSessionEmail() ?? ''

  const handleSignOut = () => {
    clearSession()
    navigate('/login')
  }

  return (
    <aside className="side-panel">
      <div className="side-panel__profile">
        <img className="side-panel__avatar" src={userAvatar} alt="User avatar" />
        <div className="side-panel__user-info">
          <h2 className="side-panel__name">{getDisplayName(email)}</h2>
          <p className="side-panel__handle">{getEmailHandle(email)}</p>
        </div>
      </div>

      <div className="side-panel__devices">
        {devices.length === 0 ? (
          <p className="side-panel__empty">No devices added yet.</p>
        ) : (
          <ul className="side-panel__list">
            {devices.map((device) => (
              <li key={device.id}>
                <div
                  className={`device-card device-card--sidebar side-panel__device ${
                    selectedDeviceId === device.id ? 'device-card--active' : ''
                  }`}
                  role="button"
                  tabIndex={0}
                  onClick={() => onDeviceClick(device)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault()
                      onDeviceClick(device)
                    }
                  }}
                >
                  <div className="device-card__icon" aria-hidden="true">
                    <Icon name={device.type === 'gateway' ? 'gateway' : 'device'} size={22} />
                  </div>
                  <div className="device-card__content">
                    <span className="device-card__name">{device.name}</span>
                    <span className="device-card__location">{formatLocation(device.location)}</span>
                  </div>
                  <button
                    type="button"
                    className="device-card__remove"
                    onClick={(event) => {
                      event.stopPropagation()
                      onRemoveDevice(device.id)
                    }}
                    aria-label={`Remove ${device.name}`}
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <button type="button" className="side-panel__add-btn" onClick={onAddNew}>
          + Add new
        </button>
      </div>

      <div className="side-panel__footer">
        <button type="button" className="side-panel__footer-action" onClick={handleSignOut}>
          <span className="side-panel__footer-icon" aria-hidden="true">
            <Icon name="sign-out" size={20} />
          </span>
          Sign Out
        </button>
      </div>
    </aside>
  )
}

export default SidePanel
