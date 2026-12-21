import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import DivisionRoute from './components/DivisionRoute'
import Layout from './components/Layout'
import ThemeToggle from './components/ThemeToggle'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import ApplyDivision from './pages/ApplyDivision'
import Dashboard from './pages/Dashboard'
import MyDivision from './pages/MyDivision'
import DivisionDetails from './pages/DivisionDetails'
import Events from './pages/Events'
import Profile from './pages/Profile'
import Showcase from './pages/Showcase'
import Telegram from './pages/Telegram'

function PublicLayout() {
  return (
    <>
      <ThemeToggle />
      <Outlet />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public pages */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Welcome />} />
              <Route path="/login" element={<Login />} />
              <Route path="/apply" element={<ApplyDivision />} />
            </Route>

            {/* Protected member pages */}
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/home" element={<Navigate to="/dashboard" replace />} />
                <Route path="/divisions" element={<MyDivision />} />
                <Route element={<DivisionRoute />}>
                  <Route path="/divisions/:slug" element={<DivisionDetails />} />
                </Route>
                <Route path="/events" element={<Events />} />
                <Route path="/showcase" element={<Showcase />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/telegram" element={<Telegram />} />
              </Route>
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
