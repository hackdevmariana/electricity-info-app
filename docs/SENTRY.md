# Sentry - Monitoreo de Errores y Rendimiento

## 📋 Índice
1. [Instalación y Configuración](#instalación-y-configuración)
2. [Configuración Básica](#configuración-básica)
3. [Error Boundaries](#error-boundaries)
4. [Hooks Personalizados](#hooks-personalizados)
5. [Integración con APIs](#integración-con-apis)
6. [Monitoreo de Rendimiento](#monitoreo-de-rendimiento)
7. [Tracing Avanzado](#tracing-avanzado)
8. [Breadcrumbs](#breadcrumbs)
9. [Contexto y Tags](#contexto-y-tags)
10. [Mejores Prácticas](#mejores-prácticas)
11. [Troubleshooting](#troubleshooting)

## 🚀 Instalación y Configuración

### Dependencias Instaladas
```bash
npm install @sentry/react-native
npm install @sentry/tracing
```

### Configuración Base
```typescript
// src/config/sentry.ts
import * as Sentry from '@sentry/react-native'

export const initSentry = () => {
  Sentry.init({
    dsn: 'https://your-dsn-here@sentry.io/your-project-id',
    environment: __DEV__ ? 'development' : 'production',
    debug: __DEV__,
    release: 'electricity-info-app@1.0.0',
  })
}
```

## ⚙️ Configuración Básica

### Inicialización en App.tsx
```typescript
import { initSentry } from './src/config/sentry'
import SentryErrorBoundary from './src/components/SentryErrorBoundary'

// Inicializar Sentry
initSentry()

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
export const sentryConfig = {
  development: {
    dsn: 'https://your-dev-dsn@sentry.io/your-dev-project',
    environment: 'development',
    debug: true,
    tracesSampleRate: 1.0,
  },
  production: {
    dsn: 'https://your-prod-dsn@sentry.io/your-prod-project',
    environment: 'production',
    debug: false,
    tracesSampleRate: 0.1,
  },
}
```

## 🛡️ Error Boundaries

### Error Boundary Personalizado
```typescript
import SentryErrorBoundary from '../components/SentryErrorBoundary'

const MyComponent = () => {
  return (
    <SentryErrorBoundary>
      <YourComponent />
    </SentryErrorBoundary>
  )
}
```

### Fallback Personalizado
```typescript
const CustomErrorFallback = ({ error, resetError }) => {
  return (
    <View>
      <Text>Error personalizado</Text>
      <Button onPress={resetError}>Reintentar</Button>
    </View>
  )
}

<SentryErrorBoundary fallback={CustomErrorFallback}>
  <YourComponent />
</SentryErrorBoundary>
```

## 🎣 Hooks Personalizados

### useSentry Hook
```typescript
import { useSentry } from '../hooks/useSentry'

const MyComponent = () => {
  const sentry = useSentry()
  
  const handleError = () => {
    try {
      // Código que puede fallar
    } catch (error) {
      sentry.captureException(error)
    }
  }
  
  return <Button onPress={handleError}>Probar Error</Button>
}
```

### Funciones Específicas
```typescript
const sentry = useSentry()

// Capturar errores de API
sentry.captureApiError(error, '/api/electricity', { region: 'Madrid' })

// Capturar errores de navegación
sentry.captureNavigationError(error, 'HomeScreen', { userId: '123' })

// Capturar errores de gráficos
sentry.captureChartError(error, 'PriceChart', { dataPoints: 24 })

// Agregar breadcrumbs
sentry.addNavigationBreadcrumb('HomeScreen', { userId: '123' })
sentry.addApiBreadcrumb('/api/electricity', 'GET', 200)
sentry.addUserActionBreadcrumb('refresh_data', { region: 'Madrid' })
```

## 🔌 Integración con APIs

### Interceptores de Axios
```typescript
// Request interceptor
api.interceptors.request.use(
  (config) => {
    addApiBreadcrumb(config.url || '', config.method || 'GET')
    return config
  },
  (error) => {
    captureApiError(error, 'request', { url: error.config?.url })
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    addApiBreadcrumb(response.config.url || '', response.config.method || 'GET', response.status)
    return response
  },
  (error) => {
    captureApiError(error, 'response', {
      url: error.config?.url,
      status: error.response?.status,
    })
    return Promise.reject(error)
  }
)
```

### Captura de Errores Específicos
```typescript
export const electricityAPI = {
  getElectricityData: async () => {
    try {
      const response = await api.get('/electricity/current')
      return response.data
    } catch (error) {
      captureApiError(error, '/electricity/current', { region: 'Madrid' })
      throw error
    }
  },
}
```

## 📊 Monitoreo de Rendimiento

### Transacciones Personalizadas
```typescript
const sentry = useSentry()

const loadData = async () => {
  const transaction = sentry.startTransaction('load_electricity_data', 'api')
  
  try {
    const data = await electricityAPI.getElectricityData()
    transaction.setStatus('ok')
    return data
  } catch (error) {
    transaction.setStatus('error')
    sentry.captureException(error)
    throw error
  } finally {
    transaction.finish()
  }
}
```

### Métricas de Rendimiento
```typescript
const sentry = useSentry()

const measurePerformance = (operation: string, fn: () => any) => {
  const start = performance.now()
  
  try {
    const result = fn()
    const duration = performance.now() - start
    sentry.capturePerformanceMetric(operation, duration)
    return result
  } catch (error) {
    sentry.captureException(error)
    throw error
  }
}
```

## 🔗 Tracing Avanzado

### Instalación de Tracing
```bash
npm install @sentry/tracing
```

### Configuración de Tracing
```typescript
import { Integrations } from '@sentry/tracing'

Sentry.init({
  // ... otras configuraciones
  integrations: [
    new Sentry.ReactNavigationInstrumentation({
      routingInstrumentation: new Sentry.ReactNavigationInstrumentation(),
    }),
    new Integrations.BrowserTracing({
      tracePropagationTargets: ['localhost', 'api.electricity.com'],
    }),
  ],
})
```

### Hook de Tracing Avanzado
```typescript
import { useSentryTracing } from '../hooks/useSentryTracing'

const MyComponent = () => {
  const tracing = useSentryTracing()
  
  const handleComplexOperation = async () => {
    await tracing.measureOperation('complex_task', 'app.task', async () => {
      // Tu operación compleja aquí
    })
  }
  
  return <Button onPress={handleComplexOperation}>Ejecutar</Button>
}
```

### Spans Anidados
```typescript
const tracing = useSentryTracing()

const complexOperation = async () => {
  const transaction = tracing.startTransaction('complex_operation', 'app.operation')
  
  try {
    // Primer span: carga de datos
    const dataSpan = tracing.createSpan('complex_operation', 'load_data', 'data.load')
    await loadData()
    dataSpan?.finish()

    // Segundo span: procesamiento
    const processSpan = tracing.createSpan('complex_operation', 'process_data', 'data.process')
    await processData()
    processSpan?.finish()

    transaction.setStatus('ok')
  } catch (error) {
    transaction.setStatus('error')
    throw error
  } finally {
    tracing.finishTransaction('complex_operation')
  }
}
```

### Medición de Operaciones Específicas

#### API Calls
```typescript
const tracing = useSentryTracing()

const loadElectricityData = async () => {
  return await tracing.measureApiCall('/electricity/current', 'GET', async () => {
    return await electricityAPI.getElectricityData()
  })
}
```

#### Data Processing
```typescript
const tracing = useSentryTracing()

const processElectricityData = () => {
  tracing.measureDataProcessing('electricity', () => {
    // Procesamiento de datos
    const processedData = {
      ...data,
      processedAt: new Date().toISOString(),
    }
  })
}
```

#### User Interactions
```typescript
const tracing = useSentryTracing()

const handleUserAction = () => {
  tracing.measureUserInteraction('refresh_data', async () => {
    await refetch()
  })
}
```

#### Navigation
```typescript
const tracing = useSentryTracing()

const navigateToScreen = () => {
  tracing.measureNavigation('HomeScreen', 'DetailsScreen', () => {
    navigation.navigate('Details')
  })
}
```

#### Component Rendering
```typescript
const tracing = useSentryTracing()

const MyComponent = () => {
  useEffect(() => {
    tracing.measureComponentRender('MyComponent', () => {
      // Lógica de renderizado
    })
  }, [tracing])
  
  return <View />
}
```

#### Chart Rendering
```typescript
const tracing = useSentryTracing()

const PriceChart = () => {
  useEffect(() => {
    tracing.measureChartRender('PriceChart', () => {
      // Renderizado del gráfico
    })
  }, [tracing])
  
  return <VictoryChart />
}
```

### Gestión de Transacciones
```typescript
const tracing = useSentryTracing()

// Ver transacciones activas
const showActive = () => {
  const active = tracing.getActiveTransactions()
  console.log('Transacciones activas:', active)
}

// Limpiar transacciones
const clearAll = () => {
  tracing.clearActiveTransactions()
}

// Agregar contexto
const addContext = () => {
  tracing.addTransactionContext('my_transaction', {
    userId: '123',
    region: 'Madrid',
  })
}

// Agregar tags
const addTags = () => {
  tracing.addTransactionTags('my_transaction', {
    environment: 'production',
    version: '1.0.0',
  })
}
```

### Componente de Ejemplo
```typescript
import TracingExample from '../components/TracingExample'

// Usar en tu app
<TracingExample />
```

## 🍞 Breadcrumbs

### Breadcrumbs Automáticos
```typescript
// Navegación
sentry.addNavigationBreadcrumb('HomeScreen', { userId: '123' })

// API calls
sentry.addApiBreadcrumb('/api/electricity', 'GET', 200)

// User actions
sentry.addUserActionBreadcrumb('refresh_data', { region: 'Madrid' })

// Manual breadcrumbs
sentry.addBreadcrumb('Data loaded successfully', 'data', {
  dataPoints: 24,
  region: 'Madrid',
})
```

### Breadcrumbs Personalizados
```typescript
const addCustomBreadcrumb = (message: string, data?: any) => {
  sentry.addBreadcrumb(message, 'custom', {
    ...data,
    timestamp: new Date().toISOString(),
  })
}
```

## 🏷️ Contexto y Tags

### Establecer Usuario
```typescript
const sentry = useSentry()

// Establecer usuario
sentry.setUserContext('user123', {
  email: 'user@example.com',
  username: 'john_doe',
})

// Establecer contexto
sentry.setContext('app-settings', {
  region: 'Madrid',
  isDarkMode: true,
  refreshInterval: 30000,
})

// Establecer tags
sentry.setTags({
  environment: 'production',
  version: '1.0.0',
  platform: 'react-native',
})
```

### Contexto Dinámico
```typescript
const MyComponent = () => {
  const settings = useAppSettings()
  const sentry = useSentry()
  
  useEffect(() => {
    sentry.setContext('user-settings', {
      region: settings.region,
      isDarkMode: settings.isDarkMode,
      refreshInterval: settings.refreshInterval,
    })
  }, [settings, sentry])
  
  return <YourComponent />
}
```

## 🎯 Mejores Prácticas

### 1. Filtrado de Errores
```typescript
beforeSend(event, hint) {
  // No enviar errores de red en desarrollo
  if (__DEV__ && event.exception?.values?.[0]?.value?.includes('Network request failed')) {
    return null
  }
  
  // Filtrar errores específicos
  if (event.exception?.values?.[0]?.value?.includes('User cancelled')) {
    return null
  }
  
  return event
}
```

### 2. Breadcrumbs Inteligentes
```typescript
beforeBreadcrumb(breadcrumb, hint) {
  // Filtrar breadcrumbs innecesarios
  if (breadcrumb.category === 'console') {
    return null
  }
  
  // Agregar información adicional
  if (breadcrumb.category === 'navigation') {
    breadcrumb.data = {
      ...breadcrumb.data,
      timestamp: new Date().toISOString(),
    }
  }
  
  return breadcrumb
}
```

### 3. Captura de Errores Específicos
```typescript
// Errores de React Navigation
sentry.captureNavigationError(error, routeName, params)

// Errores de Zustand
sentry.captureZustandError(error, 'electricityStore', 'setData')

// Errores de React Native Paper
sentry.capturePaperError(error, 'Button', { mode: 'contained' })

// Errores de NativeWind
sentry.captureNativeWindError(error, 'card-glass', 'Card')

// Errores de Vector Icons
sentry.captureVectorIconsError(error, 'flash', 'MaterialIcons')
```

### 4. Monitoreo de Rendimiento
```typescript
// Medir tiempo de carga de componentes
const ComponentWithPerformance = () => {
  const sentry = useSentry()
  
  useEffect(() => {
    const start = performance.now()
    
    return () => {
      const duration = performance.now() - start
      sentry.capturePerformanceMetric('component_mount', duration)
    }
  }, [sentry])
  
  return <YourComponent />
}
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Sentry no se inicializa
```typescript
// Verificar que initSentry se llame antes de renderizar
// En App.tsx, antes de cualquier componente
initSentry()
```

#### 2. Errores no se envían
```typescript
// Verificar DSN
// Verificar conectividad de red
// Verificar configuración de entorno
```

#### 3. Breadcrumbs no aparecen
```typescript
// Verificar configuración de beforeBreadcrumb
// Verificar que se llamen las funciones correctas
```

#### 4. Performance monitoring no funciona
```typescript
// Verificar tracesSampleRate
// Verificar que las transacciones se inicien y terminen correctamente
```

### Debugging
```typescript
// Habilitar debug en desarrollo
Sentry.init({
  debug: __DEV__,
  // ... otras configuraciones
})

// Logs de Sentry
if (__DEV__) {
  console.log('Sentry initialized')
}
```

## 📚 Recursos Adicionales

### Documentación Oficial
- [Sentry React Native Docs](https://docs.sentry.io/platforms/react-native/)
- [Sentry JavaScript SDK](https://docs.sentry.io/platforms/javascript/)
- [Sentry Performance Monitoring](https://docs.sentry.io/product/performance/)

### Ejemplos de Uso
- Ver `src/config/sentry.ts`
- Ver `src/hooks/useSentry.ts`
- Ver `src/components/SentryErrorBoundary.tsx`
- Ver `src/services/api.ts`

### Configuración
- Ver `App.tsx` para inicialización
- Ver `src/config/sentry.ts` para configuración completa

## 🎨 Personalización Avanzada

### Integración con React Navigation
```typescript
import { setupSentryWithNavigation } from '../config/sentry'

const navigationRef = useRef()

useEffect(() => {
  setupSentryWithNavigation(navigationRef.current)
}, [])

<NavigationContainer ref={navigationRef}>
  {/* Tu navegación */}
</NavigationContainer>
```

### Integración con React Query
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      onError: (error) => {
        sentry.captureApiError(error, 'react-query', { queryKey: 'electricity' })
      },
    },
  },
})
```

### Integración con Zustand
```typescript
const useElectricityStore = create<ElectricityState>()(
  devtools(
    (set, get) => ({
      // ... state
      setData: (data) => {
        try {
          set({ data })
        } catch (error) {
          sentry.captureZustandError(error, 'electricityStore', 'setData')
        }
      },
    }),
    { name: 'electricity-store' }
  )
)
```

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración de Sentry.
