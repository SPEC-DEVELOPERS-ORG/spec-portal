import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { canAccessMemberArea } from '../utils/access'
import AccessPending from './AccessPending'

export default function ProtectedRoute() {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  if (!canAccessMemberArea(user)) return <AccessPending user={user} />
  return <Outlet />
}
