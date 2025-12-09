import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout'
import api from '../services/api'
import { formatDate, formatTime } from '../utils/formatters'
import './VeiculosPage.css'

const VeiculosPage = () => {
  const [veiculos, setVeiculos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const fetchVeiculos = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.get('/api/veiculos')
      setVeiculos(response.data)
    } catch (err) {
      console.error('Error fetching vehicles:', err)
      setError('Erro ao carregar veículos. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchVeiculos()
  }, [])

  return (
    <Layout>
      <div className="page-container">
        <div className="page-header">
          <h1 className="page-title">Veículos Ativos</h1>
          <button className="add-button" onClick={() => navigate('/entradas')}>
            Adicionar Veículo
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}

        <div className="table-container">
          {loading ? (
            <div className="loading">Carregando...</div>
          ) : veiculos.length === 0 ? (
            <div className="empty-state">Nenhum veículo estacionado no momento</div>
          ) : (
            <table className="vehicles-table">
              <thead>
                <tr>
                  <th>Placa</th>
                  <th>Data de Entrada</th>
                  <th>Horário de Entrada</th>
                </tr>
              </thead>
              <tbody>
                {veiculos.map((veiculo, index) => (
                  <tr key={veiculo.id || index}>
                    <td>{veiculo.placa}</td>
                    <td>{formatDate(veiculo.dataEntrada)}</td>
                    <td>{formatTime(veiculo.horarioEntrada)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </Layout>
  )
}

export default VeiculosPage
