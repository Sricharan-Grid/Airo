import { env } from '../config/env'
import type { Device } from '../types/device'

export function setSessionEmail(email: string): void {
  sessionStorage.setItem(env.sessionEmailKey, email)
}

export function getSessionEmail(): string | null {
  return sessionStorage.getItem(env.sessionEmailKey)
}

export function clearSession(): void {
  sessionStorage.removeItem(env.sessionEmailKey)
  sessionStorage.removeItem(env.sessionDevicesKey)
}

export function getSessionDevices(): Device[] {
  const stored = sessionStorage.getItem(env.sessionDevicesKey)
  if (!stored) return []

  try {
    return JSON.parse(stored) as Device[]
  } catch {
    return []
  }
}

export function setSessionDevices(devices: Device[]): void {
  sessionStorage.setItem(env.sessionDevicesKey, JSON.stringify(devices))
}

export function getEmailHandle(email: string): string {
  const username = email.split('@')[0] ?? email
  return `@${username}`
}

export function getDisplayName(email: string): string {
  const username = email.split('@')[0] ?? email
  return username.charAt(0).toUpperCase() + username.slice(1)
}
