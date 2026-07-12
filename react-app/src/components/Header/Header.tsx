import { useState } from 'react'
import type { FormEvent } from 'react'
import airoLogo from '../../assets/images/airo-logo.svg'
import userAvatar from '../../assets/images/user-avatar.svg'
import { Icon } from '../Icons'
import { getSessionEmail } from '../../utils/session'
import { geocodeAddress } from '../../utils/geocoding'
import './Header.scss'

interface HeaderProps {
  onSearchLocation: (lat: number, lng: number) => void
}

function Header({ onSearchLocation }: HeaderProps) {
  const email = getSessionEmail() ?? ''
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!searchQuery.trim()) return

    setIsSearching(true)
    const result = await geocodeAddress(searchQuery)
    setIsSearching(false)

    if (result) {
      onSearchLocation(result.lat, result.lng)
    }
  }

  return (
    <header className="header">
      <div className="header__brand">
        <img className="header__logo" src={airoLogo} alt="airo logo" />
        <span className="header__tagline">by Grid Dynamics</span>
      </div>

      <form className="header__search" onSubmit={handleSearch}>
        <div className="input header__search-input">
          <div className="input__wrapper">
            <input
              type="text"
              className="input__field"
              placeholder="Type address..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
            <button type="submit" className="input__action header__search-btn" disabled={isSearching}>
              <span className="input__icon" aria-hidden="true">
                <Icon name="search" size={18} />
              </span>
            </button>
          </div>
        </div>
      </form>

      <div className="header__user">
        <div className="header__user-info">
          <img className="header__avatar" src={userAvatar} alt="User avatar" />
          <span className="header__email">{email}</span>
          <span className="header__chevron" aria-hidden="true">
            <Icon name="chevron-down" size={12} />
          </span>
        </div>
      </div>
    </header>
  )
}

export default Header
