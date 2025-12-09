import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import api from '../services/api'
import { cleanPlaca, formatDate, formatPlaca, formatTime, isValidPlaca } from '../utils/formatters'
import './FormPages.css'

const EntradaPage = () => {
  const [placa, setPlaca] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [veiculoRegistrado, setVeiculoRegistrado] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!placa.trim()) {
      setError('Por favor, informe a placa do veículo.')
      return
    }

    if (!isValidPlaca(placa)) {
      setError('Placa inválida. Use o formato ABC-1234 ou ABC1D23')
      return
    }

    setLoading(true)

    try {
      const placaLimpa = cleanPlaca(placa)
      const response = await api.post('/api/veiculos/entrada', { placa: placaLimpa })
      setVeiculoRegistrado(response.data.veiculo || response.data)
      setShowModal(true)
      setPlaca('')
    } catch (err) {
      console.error('Error registering entry:', err)
      const errorMessage = err.response?.data?.message || err.response?.data?.error || 'Erro ao registrar entrada.'
      setError(typeof errorMessage === 'string' ? errorMessage : 'Erro ao registrar entrada.')
    } finally {
      setLoading(false)
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setVeiculoRegistrado(null)
  }

  return (
    <Layout>
      <div className="form-page">
        <div className="form-box">
          <h1 className="form-title">Registrar Entrada</h1>

          {error && <div className="error-box">{error}</div>}

          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label className="form-label">Placa</label>
              <input
                type="text"
                placeholder="Ex: ABC1D23"
                value={placa}
                onChange={(e) => setPlaca(formatPlaca(e.target.value.toUpperCase()))}
                className="form-input"
                maxLength={8}
                disabled={loading}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="form-button primary" disabled={loading}>
                {loading ? 'Registrando...' : 'Registrar Entrada'}
              </button>
              <button
                type="button"
                className="form-button secondary"
                onClick={() => navigate('/veiculos')}
                disabled={loading}
              >
                Voltar
              </button>
            </div>
          </form>
        </div>
      </div>

      {showModal && veiculoRegistrado && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title success">Entrada Registrada!</h2>
            <div className="modal-body">
              <p>
                <strong>Placa:</strong> {veiculoRegistrado.placa}
              </p>
              <p>
                <strong>Data:</strong> {formatDate(veiculoRegistrado.dataEntrada)}
              </p>
              <p>
                <strong>Horário:</strong> {formatTime(veiculoRegistrado.horarioEntrada)}
              </p>
            </div>
            <button className="modal-button" onClick={closeModal}>
              Fechar
            </button>
          </div>
        </div>
      )}
    </Layout>
  )
}

export default EntradaPage
