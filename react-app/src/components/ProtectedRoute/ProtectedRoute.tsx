import { Navigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { getSessionEmail } from '../../utils/session'

interface ProtectedRouteProps {
  children: ReactNode
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
  const email = getSessionEmail()

  if (!email) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
