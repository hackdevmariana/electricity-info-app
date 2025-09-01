import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { Zap, MapPin, Leaf, Clock, RefreshCw } from 'lucide-react'

// Función de ejemplo para simular una API
const fetchElectricityData = async () => {
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  // Datos de ejemplo
  return {
    currentPrice: 0.15,
    unit: 'EUR/kWh',
    timestamp: new Date().toISOString(),
    region: 'Madrid',
    renewablePercentage: 45.2
  }
}

const ElectricityInfo: React.FC = () => {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['electricityData'],
    queryFn: fetchElectricityData,
  })

  if (isLoading) {
    return (
      <div className="loading">
        <h2>Cargando información de electricidad...</h2>
        <div className="spinner">
          <RefreshCw className="spinner-icon" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error">
        <h2>Error al cargar los datos</h2>
        <p>{error.message}</p>
        <button onClick={() => refetch()}>Reintentar</button>
      </div>
    )
  }

  return (
    <div className="electricity-info">
      <h2>Información de Electricidad</h2>
      <div className="info-grid">
        <div className="info-card">
          <div className="card-header">
            <Zap className="card-icon" />
            <h3>Precio Actual</h3>
          </div>
          <p className="price">{data?.currentPrice} {data?.unit}</p>
        </div>
        <div className="info-card">
          <div className="card-header">
            <MapPin className="card-icon" />
            <h3>Región</h3>
          </div>
          <p>{data?.region}</p>
        </div>
        <div className="info-card">
          <div className="card-header">
            <Leaf className="card-icon" />
            <h3>Energía Renovable</h3>
          </div>
          <p>{data?.renewablePercentage}%</p>
        </div>
        <div className="info-card">
          <div className="card-header">
            <Clock className="card-icon" />
            <h3>Última Actualización</h3>
          </div>
          <p>{new Date(data?.timestamp || '').toLocaleString('es-ES')}</p>
        </div>
      </div>
      <button onClick={() => refetch()} className="refresh-btn">
        <RefreshCw className="btn-icon" />
        Actualizar Datos
      </button>
    </div>
  )
}

export default ElectricityInfo
