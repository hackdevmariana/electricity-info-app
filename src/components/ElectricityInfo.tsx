import React from 'react'
import { Zap, MapPin, Leaf, Clock, RefreshCw } from 'lucide-react'
import { useElectricityData, useRefreshElectricityData } from '../hooks/useElectricityData'

const ElectricityInfo: React.FC = () => {
  const { data, isLoading, error, refetch } = useElectricityData()
  const refreshMutation = useRefreshElectricityData()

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
      <button 
        onClick={() => refreshMutation.mutate()} 
        className="refresh-btn"
        disabled={refreshMutation.isPending}
      >
        <RefreshCw className={`btn-icon ${refreshMutation.isPending ? 'animate-spin' : ''}`} />
        {refreshMutation.isPending ? 'Actualizando...' : 'Actualizar Datos'}
      </button>
    </div>
  )
}

export default ElectricityInfo
