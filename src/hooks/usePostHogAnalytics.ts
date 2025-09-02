import { useCallback } from 'react'
import { usePostHog } from '../config/posthog'
import { useAppSettings } from './useElectricityWithZustand'

// Hook personalizado para PostHog con funciones específicas de la app
export const usePostHogAnalytics = () => {
  const posthog = usePostHog()
  const settings = useAppSettings()

  // Función para capturar eventos de electricidad
  const captureElectricityEvent = useCallback((
    eventName: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture(eventName, {
      ...properties,
      region: settings.region,
      isDarkMode: settings.isDarkMode,
      refreshInterval: settings.refreshInterval,
      timestamp: new Date().toISOString(),
    })
  }, [posthog, settings])

  // Función para capturar eventos de navegación
  const captureNavigationEvent = useCallback((
    fromScreen: string,
    toScreen: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture('navigation', {
      from_screen: fromScreen,
      to_screen: toScreen,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de gráficos
  const captureChartEvent = useCallback((
    chartType: string,
    action: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture('chart_interaction', {
      chart_type: chartType,
      action,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de configuración
  const captureSettingsEvent = useCallback((
    setting: string,
    oldValue: any,
    newValue: any
  ) => {
    posthog.capture('setting_changed', {
      setting,
      old_value: oldValue,
      new_value: newValue,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de API
  const captureApiEvent = useCallback((
    endpoint: string,
    method: string,
    status: number,
    duration?: number
  ) => {
    posthog.capture('api_call', {
      endpoint,
      method,
      status,
      duration,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de error
  const captureErrorEvent = useCallback((
    error: Error,
    context?: Record<string, any>
  ) => {
    posthog.capture('error', {
      error_message: error.message,
      error_stack: error.stack,
      ...context,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de rendimiento
  const capturePerformanceEvent = useCallback((
    metric: string,
    value: number,
    unit: string = 'ms'
  ) => {
    posthog.capture('performance_metric', {
      metric,
      value,
      unit,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de usuario
  const captureUserAction = useCallback((
    action: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture('user_action', {
      action,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para establecer propiedades del usuario
  const setUserAnalytics = useCallback((
    userId: string,
    userData?: Record<string, any>
  ) => {
    posthog.identify(userId, {
      ...userData,
      region: settings.region,
      isDarkMode: settings.isDarkMode,
      refreshInterval: settings.refreshInterval,
      notifications: settings.notifications,
      language: settings.language,
    })
  }, [posthog, settings])

  // Función para registrar pantalla con contexto
  const registerScreenWithContext = useCallback((
    screenName: string,
    properties?: Record<string, any>
  ) => {
    posthog.screen(screenName, {
      ...properties,
      region: settings.region,
      isDarkMode: settings.isDarkMode,
      timestamp: new Date().toISOString(),
    })
  }, [posthog, settings])

  // Función para capturar eventos de feature flags
  const captureFeatureFlagEvent = useCallback((
    flagKey: string,
    value: any,
    properties?: Record<string, any>
  ) => {
    posthog.capture('feature_flag_accessed', {
      flag_key: flagKey,
      flag_value: value,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de experimentos
  const captureExperimentEvent = useCallback((
    experimentKey: string,
    variant: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture('experiment_viewed', {
      experiment_key: experimentKey,
      variant,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de cohortes
  const captureCohortEvent = useCallback((
    cohortKey: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture('cohort_accessed', {
      cohort_key: cohortKey,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de electricidad específicos
  const captureElectricityDataEvent = useCallback((
    dataType: string,
    value: number,
    unit: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture('electricity_data', {
      data_type: dataType,
      value,
      unit,
      region: settings.region,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog, settings])

  // Función para capturar eventos de alertas
  const captureAlertEvent = useCallback((
    alertType: string,
    message: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture('alert_triggered', {
      alert_type: alertType,
      message,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  // Función para capturar eventos de notificaciones
  const captureNotificationEvent = useCallback((
    notificationType: string,
    action: string,
    properties?: Record<string, any>
  ) => {
    posthog.capture('notification', {
      notification_type: notificationType,
      action,
      ...properties,
      timestamp: new Date().toISOString(),
    })
  }, [posthog])

  return {
    // Funciones base de PostHog
    ...posthog,
    
    // Funciones específicas de la app
    captureElectricityEvent,
    captureNavigationEvent,
    captureChartEvent,
    captureSettingsEvent,
    captureApiEvent,
    captureErrorEvent,
    capturePerformanceEvent,
    captureUserAction,
    setUserAnalytics,
    registerScreenWithContext,
    captureFeatureFlagEvent,
    captureExperimentEvent,
    captureCohortEvent,
    captureElectricityDataEvent,
    captureAlertEvent,
    captureNotificationEvent,
  }
}
