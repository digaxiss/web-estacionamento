import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import api from '../services/api'
import { cleanPlaca, formatCurrency, formatDate, formatPlaca, formatTime, isValidPlaca } from '../utils/formatters'
import './FormPages.css'

const SaidaPage = () => {
  const [placa, setPlaca] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [recibo, setRecibo] = useState(null)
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
      const response = await api.put('/api/veiculos/saida', { placa: placaLimpa })
      setRecibo(response.data.veiculo || response.data)
      setShowModal(true)
      setPlaca('')
    } catch (err) {
      console.error('❌ Error registering exit:', err)
      console.error('❌ Response data:', err.response?.data)
      console.error('❌ Status:', err.response?.status)
      if (err.response?.status === 403) {
        setError('Acesso negado. Verifique se você está autenticado.')
      } else if (err.response?.status === 404) {
        setError('Veículo não encontrado no estacionamento.')
      } else {
        const errorMessage = err.response?.data?.message || err.response?.data?.error || 'Erro ao registrar saída.'
        setError(typeof errorMessage === 'string' ? errorMessage : 'Erro ao registrar saída.')
      }
    } finally {
      setLoading(false)
    }
  }

  const closeModal = () => {
    setShowModal(false)
    setRecibo(null)
  }

  return (
    <Layout>
      <div className="form-page">
        <div className="form-box">
          <h1 className="form-title">Registrar Saída</h1>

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
                {loading ? 'Registrando...' : 'Registrar Saída'}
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

      {showModal && recibo && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title success">Saída Registrada!</h2>
            <div className="modal-body">
              <p>
                <strong>Placa:</strong> {recibo.placa}
              </p>
              <p>
                <strong>Entrada:</strong> {formatDate(recibo.dataEntrada)} às {formatTime(recibo.horarioEntrada)}
              </p>
              <p>
                <strong>Saída:</strong> {formatDate(recibo.dataSaida)} às {formatTime(recibo.horarioSaida)}
              </p>
              <hr className="modal-divider" />
              <p className="modal-total">
                <strong>Valor:</strong> {formatCurrency(recibo.valorPago)}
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

export default SaidaPage
