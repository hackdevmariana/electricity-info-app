import PostHog from 'posthog-react-native'

// Configuración de PostHog para React Native
export const initPostHog = () => {
  PostHog.setup('<YOUR_POSTHOG_API_KEY>', {
    host: 'https://app.posthog.com', // o tu host personalizado
    enable: __DEV__ ? false : true, // Deshabilitar en desarrollo
    captureApplicationLifecycleEvents: true,
    recordScreenViews: true,
    enableAutomaticSessionRecording: false, // Deshabilitar grabación automática
  })
}

// Función para identificar usuario
export const identifyUser = (userId: string, userProperties?: Record<string, any>) => {
  PostHog.identify(userId, userProperties)
}

// Función para capturar eventos
export const captureEvent = (eventName: string, properties?: Record<string, any>) => {
  PostHog.capture(eventName, properties)
}

// Función para establecer propiedades del usuario
export const setUserProperties = (properties: Record<string, any>) => {
  PostHog.set(properties)
}

// Función para resetear usuario
export const resetUser = () => {
  PostHog.reset()
}

// Función para obtener feature flags
export const getFeatureFlag = (flagKey: string) => {
  return PostHog.getFeatureFlag(flagKey)
}

// Función para obtener todas las feature flags
export const getAllFeatureFlags = () => {
  return PostHog.getAllFeatureFlags()
}

// Función para registrar pantalla
export const registerScreen = (screenName: string, properties?: Record<string, any>) => {
  PostHog.screen(screenName, properties)
}

// Función para obtener experimento
export const getExperiment = (experimentKey: string) => {
  return PostHog.getFeatureFlag(experimentKey)
}

// Función para obtener cohorte
export const getCohort = (cohortKey: string) => {
  return PostHog.getFeatureFlag(cohortKey)
}

// Configuración específica para diferentes entornos
export const posthogConfig = {
  development: {
    apiKey: '<YOUR_DEV_API_KEY>',
    host: 'https://app.posthog.com',
    enable: false,
  },
  staging: {
    apiKey: '<YOUR_STAGING_API_KEY>',
    host: 'https://app.posthog.com',
    enable: true,
  },
  production: {
    apiKey: '<YOUR_PROD_API_KEY>',
    host: 'https://app.posthog.com',
    enable: true,
  },
}

// Hook personalizado para PostHog
export const usePostHog = () => {
  return {
    identify: identifyUser,
    capture: captureEvent,
    set: setUserProperties,
    reset: resetUser,
    getFeatureFlag,
    getAllFeatureFlags,
    screen: registerScreen,
    getExperiment,
    getCohort,
  }
}
