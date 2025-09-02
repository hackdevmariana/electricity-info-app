# React Native Screens - Optimización de Rendimiento

## 📋 Índice
1. [Instalación y Configuración](#instalación-y-configuración)
2. [Configuración Básica](#configuración-básica)
3. [Configuración Avanzada](#configuración-avanzada)
4. [Hooks Personalizados](#hooks-personalizados)
5. [Animaciones y Transiciones](#animaciones-y-transiciones)
6. [Configuración por Plataforma](#configuración-por-plataforma)
7. [Optimización de Rendimiento](#optimización-de-rendimiento)
8. [Debugging](#debugging)
9. [Troubleshooting](#troubleshooting)

## 🚀 Instalación y Configuración

### Dependencias Instaladas
```bash
npm install react-native-screens
```

### Configuración Base
```typescript
// App.tsx
import { enableScreens } from 'react-native-screens'

// Habilitar react-native-screens para mejor rendimiento
enableScreens()
```

## ⚙️ Configuración Básica

### Habilitar React Native Screens
```typescript
// src/config/screensConfig.ts
import { enableScreens } from 'react-native-screens'

export const initializeScreens = () => {
  enableScreens()
  console.log('🚀 React Native Screens inicializado')
}
```

### Configuración por Plataforma
```typescript
import { Platform } from 'react-native'

const getPlatformScreenOptions = () => {
  return Platform.select({
    ios: {
      headerShown: true,
      headerLargeTitle: true,
      headerTransparent: true,
      gestureEnabled: true,
    },
    android: {
      headerShown: true,
      headerStyle: { backgroundColor: 'transparent' },
      gestureEnabled: true,
    },
    default: { headerShown: true },
  })
}
```

## 🔧 Configuración Avanzada

### Configuración Completa
```typescript
// src/config/screensConfig.ts
export const screensConfig = {
  // Configuración específica por plataforma
  platform: {
    ios: {
      screenOptions: {
        headerShown: true,
        headerLargeTitle: true,
        headerTransparent: true,
        gestureEnabled: true,
        gestureDirection: 'horizontal',
      },
    },
    android: {
      screenOptions: {
        headerShown: true,
        headerStyle: { backgroundColor: 'transparent' },
        gestureEnabled: true,
        gestureDirection: 'horizontal',
      },
    },
  },

  // Configuración de animaciones
  animations: {
    slideHorizontal: ({ current, layouts }) => ({
      cardStyle: {
        transform: [
          {
            translateX: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [layouts.screen.width, 0],
            }),
          },
        ],
      },
    }),
    fade: ({ current }) => ({
      cardStyle: {
        opacity: current.progress,
      },
    }),
  },

  // Configuración de rendimiento
  performance: {
    enableOptimizations: true,
    memory: {
      clearHiddenScreens: true,
      maxScreensInMemory: 3,
    },
    animations: {
      useNativeDriver: true,
      duration: 300,
    },
  },
}
```

## 🎣 Hooks Personalizados

### useScreens Hook
```typescript
import { useScreens } from '../hooks/useScreens'

const MyComponent = () => {
  const screens = useScreens()
  
  const configureScreen = () => {
    const options = screens.configureScreenWithAnimation('slideHorizontal', {
      headerTitle: 'Mi Pantalla',
    })
    console.log('Opciones configuradas:', options)
  }
  
  return <Button onPress={configureScreen}>Configurar Pantalla</Button>
}
```

### Hooks Específicos
```typescript
// Hook para pantallas modales
export const useModalScreen = () => {
  const screens = useScreens()
  
  const configureModal = (customOptions?: any) => {
    return screens.configureScreenWithTransition('modal', customOptions)
  }
  
  return { ...screens, configureModal }
}

// Hook para pantallas de tabs
export const useTabScreen = () => {
  const screens = useScreens()
  
  const configureTab = (customOptions?: any) => {
    return screens.configureScreenWithTransition('tab', customOptions)
  }
  
  return { ...screens, configureTab }
}

// Hook para pantallas de stack
export const useStackScreen = () => {
  const screens = useScreens()
  
  const configureStack = (customOptions?: any) => {
    return screens.configureScreenWithTransition('stack', customOptions)
  }
  
  return { ...screens, configureStack }
}
```

## 🎬 Animaciones y Transiciones

### Tipos de Animaciones
```typescript
// Animación de deslizamiento horizontal
const slideHorizontal = ({ current, layouts }) => ({
  cardStyle: {
    transform: [
      {
        translateX: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [layouts.screen.width, 0],
        }),
      },
    ],
  },
  overlayStyle: {
    opacity: current.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 0.5],
    }),
  },
})

// Animación de deslizamiento vertical
const slideVertical = ({ current, layouts }) => ({
  cardStyle: {
    transform: [
      {
        translateY: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [layouts.screen.height, 0],
        }),
      },
    ],
  },
})

// Animación de fade
const fade = ({ current }) => ({
  cardStyle: {
    opacity: current.progress,
  },
})

// Animación de escala
const scale = ({ current }) => ({
  cardStyle: {
    transform: [
      {
        scale: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0.8, 1],
        }),
      },
    ],
    opacity: current.progress.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    }),
  },
})
```

### Configuración de Transiciones
```typescript
// Transición para modales
const modalTransition = {
  presentation: 'modal',
  animation: 'slide_from_bottom',
  gestureEnabled: true,
  gestureDirection: 'vertical',
  cardStyleInterpolator: ({ current, layouts }) => ({
    cardStyle: {
      transform: [
        {
          translateY: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.height, 0],
          }),
        },
      ],
    },
  }),
}

// Transición para tabs
const tabTransition = {
  animation: 'fade',
  cardStyleInterpolator: ({ current }) => ({
    cardStyle: {
      opacity: current.progress,
    },
  }),
}

// Transición para stack
const stackTransition = {
  animation: 'slide_from_right',
  gestureEnabled: true,
  gestureDirection: 'horizontal',
  cardStyleInterpolator: ({ current, layouts }) => ({
    cardStyle: {
      transform: [
        {
          translateX: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.width, 0],
          }),
        },
      ],
    },
  }),
}
```

## 📱 Configuración por Plataforma

### iOS
```typescript
const iosScreenOptions = {
  headerShown: true,
  headerLargeTitle: true,
  headerLargeTitleStyle: {
    fontSize: 34,
    fontWeight: 'bold',
  },
  headerLargeTitleShadowVisible: false,
  headerStyle: {
    backgroundColor: 'transparent',
  },
  headerTransparent: true,
  headerBlurEffect: 'regular',
  headerTintColor: '#ffffff',
  headerTitleStyle: {
    fontWeight: '600',
  },
  headerBackTitleVisible: false,
  gestureEnabled: true,
  gestureDirection: 'horizontal',
  gestureResponseDistance: {
    horizontal: 50,
  },
  gestureVelocityImpact: 0.3,
}
```

### Android
```typescript
const androidScreenOptions = {
  headerShown: true,
  headerStyle: {
    backgroundColor: 'transparent',
    elevation: 0,
    shadowOpacity: 0,
  },
  headerTintColor: '#ffffff',
  headerTitleStyle: {
    fontWeight: '600',
    fontSize: 18,
  },
  headerBackTitleVisible: false,
  gestureEnabled: true,
  gestureDirection: 'horizontal',
  gestureResponseDistance: {
    horizontal: 50,
  },
  gestureVelocityImpact: 0.3,
}
```

## ⚡ Optimización de Rendimiento

### Configuración de Memoria
```typescript
const memoryConfig = {
  // Limpiar pantallas no visibles
  clearHiddenScreens: true,
  
  // Mantener solo las últimas N pantallas en memoria
  maxScreensInMemory: 3,
  
  // Tiempo antes de limpiar pantallas ocultas (ms)
  clearTimeout: 5000,
}
```

### Configuración de Animaciones
```typescript
const animationConfig = {
  // Usar animaciones nativas cuando sea posible
  useNativeDriver: true,
  
  // Configuración de timing
  timing: {
    duration: 300,
    easing: 'easeInOut',
  },
  
  // Configuración de spring
  spring: {
    tension: 100,
    friction: 8,
    useNativeDriver: true,
  },
}
```

### Configuración de Gesture Handler
```typescript
const gestureConfig = {
  // Habilitar gesture handler
  enabled: true,
  
  // Configuración de respuesta
  responseDistance: {
    horizontal: 50,
    vertical: 100,
  },
  
  // Configuración de velocidad
  velocityImpact: 0.3,
  
  // Configuración de dirección
  direction: 'horizontal',
}
```

## 🐛 Debugging

### Información de Debugging
```typescript
const useScreensDebug = () => {
  const screens = useScreens()
  
  const logScreenInfo = () => {
    const info = screens.getScreenInfo()
    console.log('📊 Información de React Native Screens:', info)
  }
  
  const logPerformance = () => {
    const performance = screens.getPerformanceConfig()
    console.log('⚡ Configuración de rendimiento:', performance)
  }
  
  const logMemory = () => {
    const memory = screens.getPerformanceConfig().memory
    console.log('🧠 Configuración de memoria:', memory)
  }
  
  return { logScreenInfo, logPerformance, logMemory }
}
```

### Configuración de Debugging
```typescript
const debuggingConfig = {
  // Habilitar logs de debugging
  enableLogs: __DEV__,
  
  // Mostrar información de rendimiento
  showPerformanceInfo: __DEV__,
  
  // Mostrar información de memoria
  showMemoryInfo: __DEV__,
  
  // Mostrar información de gesture
  showGestureInfo: __DEV__,
}
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Pantallas no se renderizan correctamente
```typescript
// Verificar que enableScreens() se llama antes de renderizar
import { enableScreens } from 'react-native-screens'

// Llamar antes de cualquier renderizado
enableScreens()
```

#### 2. Animaciones no funcionan
```typescript
// Verificar configuración de animaciones
const screenOptions = {
  cardStyleInterpolator: ({ current, layouts }) => ({
    cardStyle: {
      transform: [
        {
          translateX: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.width, 0],
          }),
        },
      ],
    },
  }),
}
```

#### 3. Gestures no responden
```typescript
// Verificar configuración de gestures
const screenOptions = {
  gestureEnabled: true,
  gestureDirection: 'horizontal',
  gestureResponseDistance: {
    horizontal: 50,
  },
  gestureVelocityImpact: 0.3,
}
```

#### 4. Problemas de rendimiento
```typescript
// Habilitar optimizaciones
const performanceOptions = {
  clearHiddenScreens: true,
  maxScreensInMemory: 3,
  useNativeDriver: true,
  duration: 300,
}
```

### Debugging Avanzado
```typescript
// Función para debugging completo
const debugScreens = () => {
  const screens = useScreens()
  
  // Información del sistema
  const systemInfo = screens.getScreenInfo()
  console.log('📱 Sistema:', systemInfo)
  
  // Configuración de rendimiento
  const performance = screens.getPerformanceConfig()
  console.log('⚡ Rendimiento:', performance)
  
  // Configuración de gesture
  const gestures = screens.getGestureConfig()
  console.log('👆 Gestures:', gestures)
  
  // Configuración de animación
  const animations = screens.getAnimationConfig()
  console.log('🎬 Animaciones:', animations)
}
```

## 📚 Recursos Adicionales

### Documentación Oficial
- [React Native Screens Docs](https://github.com/software-mansion/react-native-screens)
- [React Navigation Integration](https://reactnavigation.org/docs/react-native-screens/)
- [iOS Native Navigation](https://developer.apple.com/documentation/uikit/uinavigationcontroller)
- [Android Native Navigation](https://developer.android.com/guide/navigation)

### Ejemplos de Uso
- Ver `src/config/screensConfig.ts`
- Ver `src/hooks/useScreens.ts`
- Ver `src/components/ScreensExample.tsx`

### Configuración
- Ver `App.tsx` para inicialización
- Ver `src/config/screensConfig.ts` para configuración completa

## 🎨 Personalización Avanzada

### Integración con React Navigation
```typescript
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useScreens } from '../hooks/useScreens'

const Stack = createNativeStackNavigator()

const MyNavigator = () => {
  const screens = useScreens()
  
  return (
    <Stack.Navigator
      screenOptions={screens.getScreenOptions()}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={screens.configureStackScreen({
          headerTitle: 'Inicio',
        })}
      />
    </Stack.Navigator>
  )
}
```

### Integración con React Query
```typescript
import { useScreens } from '../hooks/useScreens'

const ScreenWithQuery = () => {
  const screens = useScreens()
  const { data, isLoading } = useQuery(['data'], fetchData)
  
  useEffect(() => {
    if (isLoading) {
      // Configurar pantalla para estado de carga
      screens.configureScreenWithAnimation('fade', {
        headerTitle: 'Cargando...',
      })
    } else {
      // Configurar pantalla para datos cargados
      screens.configureScreenWithAnimation('slideHorizontal', {
        headerTitle: 'Datos Cargados',
      })
    }
  }, [isLoading, screens])
  
  return <View />
}
```

### Integración con Sentry
```typescript
import { useScreens } from '../hooks/useScreens'
import * as Sentry from '@sentry/react-native'

const ScreenWithSentry = () => {
  const screens = useScreens()
  
  const configureScreenWithErrorHandling = (options: any) => {
    try {
      return screens.configureScreen(options)
    } catch (error) {
      Sentry.captureException(error, {
        tags: {
          component: 'screens',
          operation: 'configure',
        },
      })
      throw error
    }
  }
  
  return <View />
}
```

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración de React Native Screens.
