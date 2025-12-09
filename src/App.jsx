import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './contexts/AuthContext'
import CadastroPage from './pages/CadastroPage'
import EntradaPage from './pages/EntradaPage'
import LoginPage from './pages/LoginPage'
import SaidaPage from './pages/SaidaPage'
import VeiculosPage from './pages/VeiculosPage'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<CadastroPage />} />

          <Route
            path="/veiculos"
            element={
              <ProtectedRoute>
                <VeiculosPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/entradas"
            element={
              <ProtectedRoute>
                <EntradaPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/saidas"
            element={
              <ProtectedRoute>
                <SaidaPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
