import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { canAccessMemberArea, isAdmin } from '../utils/access'
import AccessPending from './AccessPending'

export default function ProtectedRoute({ adminOnly = false }) {
  const { user } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  if (!canAccessMemberArea(user)) return <AccessPending user={user} />
  if (adminOnly && !isAdmin(user)) return <Navigate to="/dashboard" replace />
  return <Outlet />
}
