# PostHog - Analytics y Experimentación

## 📋 Índice
1. [Instalación y Configuración](#instalación-y-configuración)
2. [Configuración Básica](#configuración-básica)
3. [Hooks Personalizados](#hooks-personalizados)
4. [Eventos Específicos](#eventos-específicos)
5. [Feature Flags](#feature-flags)
6. [Experimentos A/B](#experimentos-ab)
7. [Cohortes](#cohortes)
8. [Gestión de Usuarios](#gestión-de-usuarios)
9. [Mejores Prácticas](#mejores-prácticas)
10. [Troubleshooting](#troubleshooting)

## 🚀 Instalación y Configuración

### Dependencias Instaladas
```bash
npm install posthog-react-native
```

### Configuración Base
```typescript
// src/config/posthog.ts
import PostHog from 'posthog-react-native'

export const initPostHog = () => {
  PostHog.setup('<YOUR_POSTHOG_API_KEY>', {
    host: 'https://app.posthog.com',
    enable: __DEV__ ? false : true,
    captureApplicationLifecycleEvents: true,
    recordScreenViews: true,
    enableAutomaticSessionRecording: false,
  })
}
```

## ⚙️ Configuración Básica

### Inicialización en App.tsx
```typescript
import { initPostHog } from './src/config/posthog'

// Inicializar PostHog
initPostHog()

export default function App() {
  return (
    <SentryErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AppContent />
      </QueryClientProvider>
    </SentryErrorBoundary>
  )
}
```

### Configuración por Entorno
```typescript
export const posthogConfig = {
  development: {
    apiKey: '<YOUR_DEV_API_KEY>',
    host: 'https://app.posthog.com',
    enable: false,
  },
  production: {
    apiKey: '<YOUR_PROD_API_KEY>',
    host: 'https://app.posthog.com',
    enable: true,
  },
}
```

## 🎣 Hooks Personalizados

### usePostHog Hook
```typescript
import { usePostHog } from '../hooks/usePostHogAnalytics'

const MyComponent = () => {
  const analytics = usePostHogAnalytics()
  
  const handleEvent = () => {
    analytics.captureEvent('button_clicked', {
      button_name: 'submit',
      page: 'home',
    })
  }
  
  return <Button onPress={handleEvent}>Submit</Button>
}
```

### Funciones Específicas
```typescript
const analytics = usePostHogAnalytics()

// Eventos de electricidad
analytics.captureElectricityEvent('price_checked', {
  current_price: 0.15,
  region: 'Madrid',
})

// Eventos de navegación
analytics.captureNavigationEvent('HomeScreen', 'DetailsScreen', {
  navigation_method: 'button_press',
})

// Eventos de gráficos
analytics.captureChartEvent('PriceChart', 'viewed', {
  data_points: 24,
})

// Eventos de configuración
analytics.captureSettingsEvent('refresh_interval', 30000, 60000)
```

## 📊 Eventos Específicos

### Eventos de Electricidad
```typescript
const analytics = usePostHogAnalytics()

// Capturar evento de precio
analytics.captureElectricityEvent('price_checked', {
  current_price: data.currentPrice,
  unit: data.unit,
  renewable_percentage: data.renewablePercentage,
  region: settings.region,
})

// Capturar evento de datos específicos
analytics.captureElectricityDataEvent('price', 0.15, 'EUR/kWh', {
  timestamp: new Date().toISOString(),
})
```

### Eventos de Navegación
```typescript
const analytics = usePostHogAnalytics()

// Tracking automático de pantallas
useEffect(() => {
  analytics.registerScreenWithContext('HomeScreen', {
    component: 'main_screen',
  })
}, [analytics])

// Eventos de navegación manual
analytics.captureNavigationEvent('HomeScreen', 'DetailsScreen', {
  navigation_method: 'button_press',
  user_id: 'user123',
})
```

### Eventos de Gráficos
```typescript
const analytics = usePostHogAnalytics()

// Interacciones con gráficos
analytics.captureChartEvent('PriceChart', 'viewed', {
  data_points: 24,
  chart_type: 'line',
  time_range: '24h',
})

analytics.captureChartEvent('ConsumptionChart', 'interacted', {
  interaction_type: 'zoom',
  zoom_level: 2,
})
```

### Eventos de API
```typescript
const analytics = usePostHogAnalytics()

// Tracking de llamadas a API
analytics.captureApiEvent('/electricity/current', 'GET', 200, 150)

// En interceptores de Axios
api.interceptors.response.use(
  (response) => {
    analytics.captureApiEvent(
      response.config.url || '',
      response.config.method || 'GET',
      response.status,
      response.headers['x-response-time']
    )
    return response
  }
)
```

### Eventos de Rendimiento
```typescript
const analytics = usePostHogAnalytics()

// Métricas de rendimiento
analytics.capturePerformanceEvent('component_render', 45, 'ms')
analytics.capturePerformanceEvent('api_call', 150, 'ms')
analytics.capturePerformanceEvent('navigation', 200, 'ms')
```

### Eventos de Error
```typescript
const analytics = usePostHogAnalytics()

// Capturar errores
try {
  // Código que puede fallar
} catch (error) {
  analytics.captureErrorEvent(error, {
    component: 'MyComponent',
    action: 'data_loading',
  })
}
```

## 🚩 Feature Flags

### Obtener Feature Flags
```typescript
const analytics = usePostHogAnalytics()

// Obtener valor de feature flag
const newFeatureEnabled = analytics.getFeatureFlag('new_chart_feature')

// Usar en componente
const MyComponent = () => {
  const newFeature = analytics.getFeatureFlag('new_chart_feature')
  
  return (
    <View>
      {newFeature && <NewChartComponent />}
      <LegacyChartComponent />
    </View>
  )
}
```

### Capturar Eventos de Feature Flags
```typescript
const analytics = usePostHogAnalytics()

const handleFeatureFlagAccess = () => {
  const flagValue = analytics.getFeatureFlag('new_chart_feature')
  analytics.captureFeatureFlagEvent('new_chart_feature', flagValue, {
    user_segment: 'beta_tester',
    feature_type: 'chart',
  })
}
```

## 🧪 Experimentos A/B

### Configurar Experimento
```typescript
const analytics = usePostHogAnalytics()

const MyComponent = () => {
  const variant = analytics.getExperiment('new_ui_design')
  
  return (
    <View>
      {variant === 'variant_a' && <VariantA />}
      {variant === 'variant_b' && <VariantB />}
      {!variant && <ControlVariant />}
    </View>
  )
}
```

### Capturar Eventos de Experimento
```typescript
const analytics = usePostHogAnalytics()

const handleExperimentView = () => {
  const variant = analytics.getExperiment('new_ui_design')
  analytics.captureExperimentEvent('new_ui_design', variant || 'control', {
    user_id: 'user123',
    page: 'home',
  })
}
```

## 👥 Cohortes

### Obtener Cohorte
```typescript
const analytics = usePostHogAnalytics()

const MyComponent = () => {
  const isPowerUser = analytics.getCohort('power_users')
  
  return (
    <View>
      {isPowerUser && <PremiumFeatures />}
      <BasicFeatures />
    </View>
  )
}
```

### Capturar Eventos de Cohorte
```typescript
const analytics = usePostHogAnalytics()

const handleCohortAccess = () => {
  const cohortValue = analytics.getCohort('power_users')
  analytics.captureCohortEvent('power_users', {
    cohort_value: cohortValue,
    feature_accessed: 'premium_charts',
  })
}
```

## 👤 Gestión de Usuarios

### Identificar Usuario
```typescript
const analytics = usePostHogAnalytics()

// Identificar usuario con propiedades
analytics.setUserAnalytics('user123', {
  email: 'user@example.com',
  name: 'John Doe',
  subscription_type: 'premium',
  region: 'Madrid',
  isDarkMode: true,
})
```

### Establecer Propiedades
```typescript
const analytics = usePostHogAnalytics()

// Establecer propiedades del usuario
analytics.set({
  subscription_type: 'premium',
  last_login: new Date().toISOString(),
  app_version: '1.0.0',
})
```

### Resetear Usuario
```typescript
const analytics = usePostHogAnalytics()

// Resetear usuario (logout)
const handleLogout = () => {
  analytics.reset()
  // Navegar a login
}
```

## 🎯 Mejores Prácticas

### 1. Nomenclatura de Eventos
```typescript
// ✅ Bueno
analytics.captureEvent('electricity_price_checked', {
  price: 0.15,
  region: 'Madrid',
})

// ❌ Malo
analytics.captureEvent('click', {
  data: 'some data',
})
```

### 2. Propiedades Consistentes
```typescript
// Usar propiedades consistentes
const commonProperties = {
  app_version: '1.0.0',
  platform: 'react-native',
  user_id: 'user123',
}

analytics.captureEvent('event_name', {
  ...commonProperties,
  specific_data: 'value',
})
```

### 3. Eventos Específicos
```typescript
// Eventos específicos para la app
analytics.captureElectricityEvent('price_alert_triggered', {
  price_threshold: 0.20,
  current_price: 0.25,
  alert_type: 'high_price',
})
```

### 4. Feature Flags Inteligentes
```typescript
const MyComponent = () => {
  const newFeature = analytics.getFeatureFlag('new_chart_feature')
  
  useEffect(() => {
    if (newFeature) {
      analytics.captureFeatureFlagEvent('new_chart_feature', newFeature, {
        component: 'MyComponent',
      })
    }
  }, [newFeature, analytics])
  
  return newFeature ? <NewComponent /> : <LegacyComponent />
}
```

### 5. Tracking de Pantallas
```typescript
const ScreenComponent = () => {
  const analytics = usePostHogAnalytics()
  
  useEffect(() => {
    analytics.registerScreenWithContext('ScreenName', {
      component: 'screen',
      user_segment: 'premium',
    })
  }, [analytics])
  
  return <View />
}
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. PostHog no se inicializa
```typescript
// Verificar que initPostHog se llame antes de renderizar
// En App.tsx, antes de cualquier componente
initPostHog()
```

#### 2. Eventos no se envían
```typescript
// Verificar API key
// Verificar conectividad de red
// Verificar configuración de entorno
```

#### 3. Feature flags no funcionan
```typescript
// Verificar que el usuario esté identificado
// Verificar que el feature flag esté configurado en PostHog
// Verificar que el usuario esté en el grupo correcto
```

#### 4. Experimentos no se asignan
```typescript
// Verificar que el experimento esté activo
// Verificar que el usuario esté en el grupo de experimento
// Verificar que el experimento tenga variantes configuradas
```

### Debugging
```typescript
// Habilitar debug en desarrollo
PostHog.setup('<API_KEY>', {
  enable: __DEV__,
  debug: __DEV__,
})

// Logs de PostHog
if (__DEV__) {
  console.log('PostHog initialized')
}
```

## 📚 Recursos Adicionales

### Documentación Oficial
- [PostHog React Native Docs](https://posthog.com/docs/libraries/react-native)
- [PostHog Feature Flags](https://posthog.com/docs/feature-flags)
- [PostHog Experiments](https://posthog.com/docs/experiments)

### Ejemplos de Uso
- Ver `src/config/posthog.ts`
- Ver `src/hooks/usePostHogAnalytics.ts`
- Ver `src/components/PostHogExample.tsx`

### Configuración
- Ver `App.tsx` para inicialización
- Ver `src/config/posthog.ts` para configuración completa

## 🎨 Personalización Avanzada

### Integración con React Navigation
```typescript
import { useFocusEffect } from '@react-navigation/native'

const ScreenWithTracking = () => {
  const analytics = usePostHogAnalytics()
  
  useFocusEffect(
    useCallback(() => {
      analytics.registerScreenWithContext('ScreenName', {
        navigation_source: 'react_navigation',
      })
    }, [analytics])
  )
  
  return <View />
}
```

### Integración con React Query
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      onSuccess: (data, query) => {
        analytics.captureApiEvent(query.queryKey[0], 'GET', 200)
      },
      onError: (error, query) => {
        analytics.captureErrorEvent(error, {
          query_key: query.queryKey[0],
        })
      },
    },
  },
})
```

### Integración con Sentry
```typescript
const analytics = usePostHogAnalytics()

// En Sentry error boundary
const handleError = (error: Error) => {
  analytics.captureErrorEvent(error, {
    source: 'sentry',
    component: 'ErrorBoundary',
  })
}
```

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración de PostHog.
