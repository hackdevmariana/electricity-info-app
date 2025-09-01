import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface SettingsState {
  // Configuraciones
  region: string
  refreshInterval: number // en minutos
  notifications: boolean
  darkMode: boolean
  language: 'es' | 'en'
  
  // Acciones
  setRegion: (region: string) => void
  setRefreshInterval: (interval: number) => void
  toggleNotifications: () => void
  toggleDarkMode: () => void
  setLanguage: (language: 'es' | 'en') => void
  resetSettings: () => void
}

const defaultSettings = {
  region: 'Madrid',
  refreshInterval: 10,
  notifications: true,
  darkMode: false,
  language: 'es' as const,
}

export const useSettingsStore = create<SettingsState>()(
  devtools(
    persist(
      (set, get) => ({
        ...defaultSettings,

        setRegion: (region: string) => {
          set(
            { region },
            false,
            'settings/setRegion'
          )
        },

        setRefreshInterval: (interval: number) => {
          set(
            { refreshInterval: interval },
            false,
            'settings/setRefreshInterval'
          )
        },

        toggleNotifications: () => {
          set(
            (state) => ({ notifications: !state.notifications }),
            false,
            'settings/toggleNotifications'
          )
        },

        toggleDarkMode: () => {
          set(
            (state) => ({ darkMode: !state.darkMode }),
            false,
            'settings/toggleDarkMode'
          )
        },

        setLanguage: (language: 'es' | 'en') => {
          set(
            { language },
            false,
            'settings/setLanguage'
          )
        },

        resetSettings: () => {
          set(defaultSettings, false, 'settings/reset')
        },
      }),
      {
        name: 'settings-storage',
        storage: {
          getItem: async (name) => {
            try {
              const value = await AsyncStorage.getItem(name)
              return value ? JSON.parse(value) : null
            } catch (error) {
              console.error('Error reading from AsyncStorage:', error)
              return null
            }
          },
          setItem: async (name, value) => {
            try {
              await AsyncStorage.setItem(name, JSON.stringify(value))
            } catch (error) {
              console.error('Error writing to AsyncStorage:', error)
            }
          },
          removeItem: async (name) => {
            try {
              await AsyncStorage.removeItem(name)
            } catch (error) {
              console.error('Error removing from AsyncStorage:', error)
            }
          },
        },
      }
    ),
    {
      name: 'settings-store',
    }
  )
)
