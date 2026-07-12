import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import airoLogo from '../../assets/images/airo-logo.svg'
import { Icon } from '../Icons'
import { setSessionEmail } from '../../utils/session'
import './Login.scss'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSessionEmail(email.trim() || 'user@example.com')
    navigate('/map')
  }

  return (
    <div className="login">
      <div className="card card--auth">
        <header className="login__header">
          <div className="brand login__brand">
            <img className="brand__logo" src={airoLogo} alt="airo logo" />
          </div>

          <h1 className="heading heading--xl login__title">Welcome back</h1>
          <p className="text text--muted login__subtitle">Sign in to your airo workspace</p>
        </header>

        <form className="login__form" onSubmit={handleSubmit}>
          <div className="input login__input">
            <div className="input__wrapper">
              <span className="input__icon" aria-hidden="true">
                <Icon name="mail" size={18} />
              </span>
              <input
                id="email"
                type="email"
                className="input__field"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="input login__input">
            <div className="input__wrapper">
              <span className="input__icon" aria-hidden="true">
                <Icon name="lock" size={18} />
              </span>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                className="input__field"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="btn btn--text input__action"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn--primary btn--full login__submit">
            <span className="btn__label">Sign in</span>
            <span className="btn__arrow" aria-hidden="true">
              →
            </span>
          </button>
        </form>

        <div className="divider login__divider">
          <span className="divider__line" />
          <span className="divider__text">OR</span>
          <span className="divider__line" />
        </div>

        <button type="button" className="btn btn--ghost btn--full login__google">
          <span className="btn__icon" aria-hidden="true">
            <Icon name="google" size={20} />
          </span>
          <span className="btn__label">Continue with Google</span>
        </button>
      </div>
    </div>
  )
}

export default Login
