import * as Sentry from '@sentry/react-native'
import { Integrations } from '@sentry/tracing'

// Configuración de Sentry para React Native
export const initSentry = () => {
  Sentry.init({
    // DSN de Sentry (reemplazar con tu DSN real)
    dsn: 'https://your-dsn-here@sentry.io/your-project-id',
    
    // Configuración del entorno
    environment: __DEV__ ? 'development' : 'production',
    
    // Configuración de debug
    debug: __DEV__,
    
    // Configuración de release
    release: 'electricity-info-app@1.0.0',
    
    // Configuración de traces
    tracesSampleRate: __DEV__ ? 1.0 : 0.2,
    
    // Configuración de profiles
    profilesSampleRate: __DEV__ ? 1.0 : 0.2,
    
    // Configuración de errores
    beforeSend(event, hint) {
      // Filtrar errores en desarrollo
      if (__DEV__) {
        console.log('Sentry Event:', event)
        console.log('Sentry Hint:', hint)
      }
      
      // Filtrar errores específicos si es necesario
      if (event.exception) {
        const exception = event.exception.values?.[0]
        if (exception?.value?.includes('Network request failed')) {
          return null // No enviar errores de red
        }
      }
      
      return event
    },
    
    // Configuración de breadcrumbs
    beforeBreadcrumb(breadcrumb, hint) {
      // Filtrar breadcrumbs innecesarios
      if (breadcrumb.category === 'console') {
        return null
      }
      
      return breadcrumb
    },
    
    // Configuración de integraciones
    integrations: [
      // Integración para React Navigation
      new Sentry.ReactNavigationInstrumentation({
        routingInstrumentation: new Sentry.ReactNavigationInstrumentation(),
      }),
      // Integración para tracing avanzado
      new Integrations.BrowserTracing({
        tracePropagationTargets: ['localhost', 'api.electricity.com'],
      }),
    ],
    
    // Configuración de contexto
    initialScope: {
      tags: {
        app: 'electricity-info-app',
        platform: 'react-native',
      },
      user: {
        id: 'anonymous',
      },
    },
  })
}

// Función para establecer usuario
export const setSentryUser = (userId: string, email?: string, username?: string) => {
  Sentry.setUser({
    id: userId,
    email,
    username,
  })
}

// Función para agregar contexto
export const setSentryContext = (key: string, value: any) => {
  Sentry.setContext(key, value)
}

// Función para agregar tags
export const setSentryTags = (tags: Record<string, string>) => {
  Sentry.setTags(tags)
}

// Función para capturar errores manualmente
export const captureException = (error: Error, context?: any) => {
  if (context) {
    Sentry.setContext('error-context', context)
  }
  Sentry.captureException(error)
}

// Función para capturar mensajes
export const captureMessage = (message: string, level: Sentry.SeverityLevel = 'info') => {
  Sentry.captureMessage(message, level)
}

// Función para agregar breadcrumbs
export const addBreadcrumb = (
  message: string,
  category: string = 'manual',
  data?: Record<string, any>
) => {
  Sentry.addBreadcrumb({
    message,
    category,
    data,
    level: 'info',
  })
}

// Función para iniciar transacción
export const startTransaction = (name: string, operation: string) => {
  return Sentry.startTransaction({
    name,
    op: operation,
  })
}

// Función para configurar Sentry con React Navigation
export const setupSentryWithNavigation = (navigationRef: any) => {
  Sentry.ReactNavigationInstrumentation.registerNavigationContainer(navigationRef)
}

// Configuración específica para diferentes entornos
export const sentryConfig = {
  development: {
    dsn: 'https://your-dev-dsn@sentry.io/your-dev-project',
    environment: 'development',
    debug: true,
    tracesSampleRate: 1.0,
    profilesSampleRate: 1.0,
  },
  staging: {
    dsn: 'https://your-staging-dsn@sentry.io/your-staging-project',
    environment: 'staging',
    debug: false,
    tracesSampleRate: 0.5,
    profilesSampleRate: 0.5,
  },
  production: {
    dsn: 'https://your-prod-dsn@sentry.io/your-prod-project',
    environment: 'production',
    debug: false,
    tracesSampleRate: 0.1,
    profilesSampleRate: 0.1,
  },
}

// Hook personalizado para Sentry
export const useSentry = () => {
  return {
    captureException,
    captureMessage,
    addBreadcrumb,
    setUser: setSentryUser,
    setContext: setSentryContext,
    setTags: setSentryTags,
    startTransaction,
  }
}
