import axios from 'axios'
import { captureApiError, addApiBreadcrumb } from '../config/sentry'

// Configuración base de axios
const api = axios.create({
  baseURL: 'https://api.electricity.com', // URL base de tu API
  timeout: 10000, // Timeout de 10 segundos
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para requests
api.interceptors.request.use(
  (config) => {
    // Aquí puedes agregar headers de autenticación, logging, etc.
    console.log('🚀 Request:', config.method?.toUpperCase(), config.url)
    
    // Agregar breadcrumb de Sentry
    addApiBreadcrumb(config.url || '', config.method || 'GET')
    
    return config
  },
  (error) => {
    console.error('❌ Request Error:', error)
    
    // Capturar error de request en Sentry
    captureApiError(error, 'request', { url: error.config?.url, method: error.config?.method })
    
    return Promise.reject(error)
  }
)

// Interceptor para responses
api.interceptors.response.use(
  (response) => {
    // Aquí puedes procesar las respuestas exitosas
    console.log('✅ Response:', response.status, response.config.url)
    
    // Agregar breadcrumb de respuesta exitosa
    addApiBreadcrumb(response.config.url || '', response.config.method || 'GET', response.status)
    
    return response
  },
  (error) => {
    // Manejo centralizado de errores
    if (error.response) {
      // El servidor respondió con un código de estado fuera del rango 2xx
      console.error('❌ API Error:', error.response.status, error.response.data)
      
      // Capturar error de respuesta en Sentry
      captureApiError(error, 'response', {
        url: error.config?.url,
        method: error.config?.method,
        status: error.response.status,
        data: error.response.data,
      })
      
      switch (error.response.status) {
        case 401:
          // No autorizado - redirigir a login
          console.error('No autorizado')
          break
        case 403:
          // Prohibido
          console.error('Acceso prohibido')
          break
        case 404:
          // No encontrado
          console.error('Recurso no encontrado')
          break
        case 500:
          // Error del servidor
          console.error('Error interno del servidor')
          break
        default:
          console.error('Error de API:', error.response.status)
      }
    } else if (error.request) {
      // La request fue hecha pero no se recibió respuesta
      console.error('❌ Network Error:', error.request)
      
      // Capturar error de red en Sentry
      captureApiError(error, 'network', {
        url: error.config?.url,
        method: error.config?.method,
      })
    } else {
      // Algo más causó el error
      console.error('❌ Error:', error.message)
      
      // Capturar error general en Sentry
      captureApiError(error, 'general', {
        message: error.message,
      })
    }
    
    return Promise.reject(error)
  }
)

// Tipos para las respuestas de la API
export interface ElectricityData {
  currentPrice: number
  unit: string
  timestamp: string
  region: string
  renewablePercentage: number
}

// Servicios específicos
export const electricityAPI = {
  // Obtener datos de electricidad
  getElectricityData: async (): Promise<ElectricityData> => {
    try {
      const response = await api.get<ElectricityData>('/electricity/current')
      return response.data
    } catch (error) {
      // Para desarrollo, retornamos datos simulados si la API falla
      console.warn('⚠️ API no disponible, usando datos simulados')
      return {
        currentPrice: 0.15,
        unit: 'EUR/kWh',
        timestamp: new Date().toISOString(),
        region: 'Madrid',
        renewablePercentage: 45.2
      }
    }
  },

  // Obtener histórico de precios
  getPriceHistory: async (days: number = 7) => {
    try {
      const response = await api.get(`/electricity/history?days=${days}`)
      return response.data
    } catch (error) {
      console.error('Error obteniendo histórico:', error)
      throw error
    }
  },

  // Obtener datos por región
  getDataByRegion: async (region: string) => {
    try {
      const response = await api.get(`/electricity/region/${region}`)
      return response.data
    } catch (error) {
      console.error('Error obteniendo datos por región:', error)
      throw error
    }
  }
}

export default api
