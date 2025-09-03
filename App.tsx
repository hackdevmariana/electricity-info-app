import React, { useEffect } from 'react'
import { StatusBar } from 'expo-status-bar'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { StyleSheet, View } from 'react-native'
import { Provider as PaperProvider, MD3LightTheme, MD3DarkTheme } from 'react-native-paper'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { enableScreens } from 'react-native-screens'
import 'react-native-gesture-handler'
import 'react-native-reanimated'
import RootNavigator from './src/navigation/RootNavigator'
import { useAppSettings } from './src/hooks/useElectricityWithZustand'
import { initSentry } from './src/config/sentry'
import { initPostHog } from './src/config/posthog'
import SentryErrorBoundary from './src/components/SentryErrorBoundary'
import './src/styles/global.css'

// Habilitar react-native-screens para mejor rendimiento
enableScreens()

// Inicializar Sentry y PostHog
initSentry()
initPostHog()

// Crear una instancia de QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutos
      cacheTime: 10 * 60 * 1000, // 10 minutos
      retry: 3,
      refetchOnWindowFocus: false,
    },
  },
})

// Tema personalizado para la aplicación
const customLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#667eea',
    secondary: '#00d2d3',
    background: '#667eea',
    surface: 'rgba(255, 255, 255, 0.1)',
    onSurface: '#ffffff',
    error: '#ff4757',
  },
}

const customDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#667eea',
    secondary: '#00d2d3',
    background: '#1a1a1a',
    surface: 'rgba(255, 255, 255, 0.05)',
    onSurface: '#ffffff',
    error: '#ff4757',
  },
}

function AppContent() {
  const { isDarkMode } = useAppSettings()
  const theme = isDarkMode ? customDarkTheme : customLightTheme

  return (
    <PaperProvider theme={theme}>
      <SafeAreaProvider>
        <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
          <StatusBar style="light" />
          <RootNavigator />
        </View>
      </SafeAreaProvider>
    </PaperProvider>
  )
}

export default function App() {
  return (
    <SentryErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AppContent />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </SentryErrorBoundary>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
