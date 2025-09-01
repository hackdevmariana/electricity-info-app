import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { ElectricityData } from '../services/api'

interface ElectricityState {
  // Estado
  data: ElectricityData | null
  isLoading: boolean
  error: string | null
  lastUpdated: Date | null
  
  // Acciones
  setData: (data: ElectricityData) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  updateLastUpdated: () => void
  reset: () => void
}

const initialState = {
  data: null,
  isLoading: false,
  error: null,
  lastUpdated: null,
}

export const useElectricityStore = create<ElectricityState>()(
  devtools(
    (set, get) => ({
      ...initialState,

      setData: (data: ElectricityData) => {
        set(
          { 
            data, 
            error: null,
            lastUpdated: new Date()
          },
          false,
          'electricity/setData'
        )
      },

      setLoading: (loading: boolean) => {
        set(
          { isLoading: loading },
          false,
          'electricity/setLoading'
        )
      },

      setError: (error: string | null) => {
        set(
          { 
            error,
            isLoading: false,
            data: null
          },
          false,
          'electricity/setError'
        )
      },

      updateLastUpdated: () => {
        set(
          { lastUpdated: new Date() },
          false,
          'electricity/updateLastUpdated'
        )
      },

      reset: () => {
        set(initialState, false, 'electricity/reset')
      },
    }),
    {
      name: 'electricity-store',
    }
  )
)
