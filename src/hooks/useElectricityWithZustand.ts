import { useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { electricityAPI } from '../services/api'
import { useElectricityStore } from '../stores/electricityStore'
import { useSettingsStore } from '../stores/settingsStore'

// Hook que combina React Query con Zustand
export const useElectricityWithZustand = () => {
  const queryClient = useQueryClient()
  const { region, refreshInterval } = useSettingsStore()
  const { 
    data: zustandData, 
    isLoading: zustandLoading, 
    error: zustandError,
    setData, 
    setLoading, 
    setError 
  } = useElectricityStore()

  // Query de React Query
  const query = useQuery({
    queryKey: ['electricityData', region],
    queryFn: () => electricityAPI.getElectricityData(),
    staleTime: refreshInterval * 60 * 1000, // Convertir minutos a milisegundos
    refetchInterval: refreshInterval * 60 * 1000,
    enabled: true,
  })

  // Mutation para actualización manual
  const mutation = useMutation({
    mutationFn: electricityAPI.getElectricityData,
    onSuccess: (data) => {
      setData(data)
      queryClient.setQueryData(['electricityData', region], data)
    },
    onError: (error: any) => {
      setError(error.message || 'Error al actualizar datos')
    },
  })

  // Sincronizar React Query con Zustand
  useEffect(() => {
    if (query.data) {
      setData(query.data)
    }
  }, [query.data, setData])

  useEffect(() => {
    setLoading(query.isLoading)
  }, [query.isLoading, setLoading])

  useEffect(() => {
    if (query.error) {
      setError(query.error.message || 'Error desconocido')
    }
  }, [query.error, setError])

  // Función para actualizar manualmente
  const refreshData = () => {
    mutation.mutate()
  }

  return {
    // Estado combinado (prioridad a Zustand para UI, React Query para caché)
    data: zustandData || query.data,
    isLoading: zustandLoading || query.isLoading,
    error: zustandError || query.error,
    
    // Acciones
    refreshData,
    isRefreshing: mutation.isPending,
    
    // Estado de React Query para debugging
    queryState: {
      isFetching: query.isFetching,
      isStale: query.isStale,
      dataUpdatedAt: query.dataUpdatedAt,
    },
  }
}

// Hook para obtener solo datos de configuración
export const useAppSettings = () => {
  const settings = useSettingsStore()
  
  return {
    ...settings,
    // Computed values
    refreshIntervalMs: settings.refreshInterval * 60 * 1000,
    isDarkMode: settings.darkMode,
    currentLanguage: settings.language,
  }
}
