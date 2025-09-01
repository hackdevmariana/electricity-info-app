import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { electricityAPI, ElectricityData } from '../services/api'

// Hook para obtener datos de electricidad
export const useElectricityData = () => {
  return useQuery<ElectricityData>({
    queryKey: ['electricityData'],
    queryFn: electricityAPI.getElectricityData,
    staleTime: 5 * 60 * 1000, // 5 minutos
    refetchInterval: 10 * 60 * 1000, // Refetch cada 10 minutos
  })
}

// Hook para obtener histórico de precios
export const usePriceHistory = (days: number = 7) => {
  return useQuery({
    queryKey: ['priceHistory', days],
    queryFn: () => electricityAPI.getPriceHistory(days),
    staleTime: 15 * 60 * 1000, // 15 minutos
  })
}

// Hook para obtener datos por región
export const useRegionData = (region: string) => {
  return useQuery({
    queryKey: ['regionData', region],
    queryFn: () => electricityAPI.getDataByRegion(region),
    staleTime: 5 * 60 * 1000, // 5 minutos
    enabled: !!region, // Solo ejecutar si hay una región
  })
}

// Hook para actualizar datos manualmente
export const useRefreshElectricityData = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: electricityAPI.getElectricityData,
    onSuccess: (data) => {
      // Actualizar el cache con los nuevos datos
      queryClient.setQueryData(['electricityData'], data)
      
      // Invalidar queries relacionadas para forzar refetch
      queryClient.invalidateQueries({ queryKey: ['electricityData'] })
    },
    onError: (error) => {
      console.error('Error al actualizar datos:', error)
    }
  })
}
