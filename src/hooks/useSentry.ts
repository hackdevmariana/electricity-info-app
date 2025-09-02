import { useCallback } from 'react'
import { useSentry as useSentryBase } from '../config/sentry'
import { useAppSettings } from './useElectricityWithZustand'

// Hook personalizado para Sentry con contexto específico de la app
export const useSentry = () => {
  const sentry = useSentryBase()
  const settings = useAppSettings()

  // Función para capturar errores de API
  const captureApiError = useCallback((error: Error, endpoint: string, params?: any) => {
    sentry.captureException(error, {
      endpoint,
      params,
      region: settings.region,
      isDarkMode: settings.isDarkMode,
    })
  }, [sentry, settings])

  // Función para capturar errores de navegación
  const captureNavigationError = useCallback((error: Error, screen: string, params?: any) => {
    sentry.captureException(error, {
      screen,
      params,
      navigation: 'error',
    })
  }, [sentry])

  // Función para capturar errores de gráficos
  const captureChartError = useCallback((error: Error, chartType: string, data?: any) => {
    sentry.captureException(error, {
      chartType,
      data,
      component: 'chart',
    })
  }, [sentry])

  // Función para capturar errores de configuración
  const captureSettingsError = useCallback((error: Error, setting: string, value?: any) => {
    sentry.captureException(error, {
      setting,
      value,
      component: 'settings',
    })
  }, [sentry])

  // Función para agregar breadcrumbs de navegación
  const addNavigationBreadcrumb = useCallback((screen: string, params?: any) => {
    sentry.addBreadcrumb(`Navigated to ${screen}`, 'navigation', {
      screen,
      params,
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  // Función para agregar breadcrumbs de API
  const addApiBreadcrumb = useCallback((endpoint: string, method: string, status?: number) => {
    sentry.addBreadcrumb(`API ${method} ${endpoint}`, 'api', {
      endpoint,
      method,
      status,
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  // Función para agregar breadcrumbs de usuario
  const addUserActionBreadcrumb = useCallback((action: string, data?: any) => {
    sentry.addBreadcrumb(`User action: ${action}`, 'user', {
      action,
      data,
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  // Función para establecer contexto de usuario
  const setUserContext = useCallback((userId: string, userData?: any) => {
    sentry.setUser(userId, userData?.email, userData?.username)
    sentry.setContext('user-settings', {
      region: settings.region,
      isDarkMode: settings.isDarkMode,
      refreshInterval: settings.refreshInterval,
      notifications: settings.notifications,
      language: settings.language,
    })
  }, [sentry, settings])

  // Función para capturar métricas de rendimiento
  const capturePerformanceMetric = useCallback((metric: string, value: number, unit: string = 'ms') => {
    sentry.captureMessage(`Performance: ${metric} = ${value}${unit}`, 'info')
    sentry.setContext('performance', {
      [metric]: { value, unit, timestamp: new Date().toISOString() }
    })
  }, [sentry])

  // Función para capturar errores de datos de electricidad
  const captureElectricityDataError = useCallback((error: Error, dataType: string, region?: string) => {
    sentry.captureException(error, {
      dataType,
      region: region || settings.region,
      component: 'electricity-data',
      timestamp: new Date().toISOString(),
    })
  }, [sentry, settings])

  // Función para capturar errores de gráficos de Victory
  const captureVictoryChartError = useCallback((error: Error, chartType: string, dataPoints?: number) => {
    sentry.captureException(error, {
      chartType,
      dataPoints,
      library: 'victory-native',
      component: 'chart',
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  // Función para capturar errores de React Navigation
  const captureNavigationError = useCallback((error: Error, routeName: string, params?: any) => {
    sentry.captureException(error, {
      routeName,
      params,
      library: 'react-navigation',
      component: 'navigation',
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  // Función para capturar errores de Zustand
  const captureZustandError = useCallback((error: Error, store: string, action?: string) => {
    sentry.captureException(error, {
      store,
      action,
      library: 'zustand',
      component: 'state-management',
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  // Función para capturar errores de React Native Paper
  const capturePaperError = useCallback((error: Error, component: string, props?: any) => {
    sentry.captureException(error, {
      component,
      props,
      library: 'react-native-paper',
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  // Función para capturar errores de NativeWind
  const captureNativeWindError = useCallback((error: Error, className: string, component?: string) => {
    sentry.captureException(error, {
      className,
      component,
      library: 'nativewind',
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  // Función para capturar errores de React Native Vector Icons
  const captureVectorIconsError = useCallback((error: Error, iconName: string, family?: string) => {
    sentry.captureException(error, {
      iconName,
      family,
      library: 'react-native-vector-icons',
      timestamp: new Date().toISOString(),
    })
  }, [sentry])

  return {
    // Funciones base de Sentry
    ...sentry,
    
    // Funciones específicas de la app
    captureApiError,
    captureNavigationError,
    captureChartError,
    captureSettingsError,
    addNavigationBreadcrumb,
    addApiBreadcrumb,
    addUserActionBreadcrumb,
    setUserContext,
    capturePerformanceMetric,
    
    // Funciones específicas por librería
    captureElectricityDataError,
    captureVictoryChartError,
    captureNavigationError,
    captureZustandError,
    capturePaperError,
    captureNativeWindError,
    captureVectorIconsError,
  }
}
