import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'
import ThemeToggle from "./components/ThemeToggle";
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import ApplyDivision from './pages/ApplyDivision'

import DivisionPlaceholder from './pages/DivisionPlaceholder'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ThemeToggle />
          <Routes>
            {/* public pages */}
            <Route path="/" element={<Welcome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/apply" element={<ApplyDivision />} />

            {/* pages that need login */}
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>
                
                <Route path="/divisions/:slug" element={<DivisionPlaceholder />} />
                {/* Person B and C will add their routes here */}
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
