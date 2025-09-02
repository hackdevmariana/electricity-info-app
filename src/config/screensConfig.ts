import { enableScreens, Screen, ScreenContainer } from 'react-native-screens'
import { Platform } from 'react-native'

// Configuración de react-native-screens
export const screensConfig = {
  // Habilitar react-native-screens
  enable: () => {
    enableScreens()
  },

  // Configuración específica por plataforma
  platform: {
    ios: {
      // Configuración específica para iOS
      screenOptions: {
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
        headerBackImageSource: undefined,
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        gestureResponseDistance: {
          horizontal: 50,
        },
        gestureVelocityImpact: 0.3,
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
          overlayStyle: {
            opacity: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.5],
            }),
          },
        }),
      },
    },
    android: {
      // Configuración específica para Android
      screenOptions: {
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
          overlayStyle: {
            opacity: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: [0, 0.5],
            }),
          },
        }),
      },
    },
  },

  // Configuración de animaciones
  animations: {
    // Animación de deslizamiento horizontal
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
      overlayStyle: {
        opacity: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.5],
        }),
      },
    }),

    // Animación de deslizamiento vertical
    slideVertical: ({ current, layouts }) => ({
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
      overlayStyle: {
        opacity: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.5],
        }),
      },
    }),

    // Animación de fade
    fade: ({ current }) => ({
      cardStyle: {
        opacity: current.progress,
      },
      overlayStyle: {
        opacity: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.5],
        }),
      },
    }),

    // Animación de escala
    scale: ({ current }) => ({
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
      overlayStyle: {
        opacity: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.5],
        }),
      },
    }),

    // Animación de rotación
    rotate: ({ current }) => ({
      cardStyle: {
        transform: [
          {
            rotate: current.progress.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', '360deg'],
            }),
          },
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
      overlayStyle: {
        opacity: current.progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, 0.5],
        }),
      },
    }),
  },

  // Configuración de transiciones personalizadas
  transitions: {
    // Transición para modales
    modal: {
      presentation: 'modal',
      animation: 'slide_from_bottom',
      gestureEnabled: true,
      gestureDirection: 'vertical',
      gestureResponseDistance: {
        vertical: 100,
      },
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
        overlayStyle: {
          opacity: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 0.5],
          }),
        },
      }),
    },

    // Transición para tabs
    tab: {
      animation: 'fade',
      cardStyleInterpolator: ({ current }) => ({
        cardStyle: {
          opacity: current.progress,
        },
      }),
    },

    // Transición para stack
    stack: {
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
        overlayStyle: {
          opacity: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 0.5],
          }),
        },
      }),
    },
  },

  // Configuración de rendimiento
  performance: {
    // Habilitar optimizaciones de rendimiento
    enableOptimizations: true,
    
    // Configuración de memoria
    memory: {
      // Limpiar pantallas no visibles
      clearHiddenScreens: true,
      
      // Mantener solo las últimas N pantallas en memoria
      maxScreensInMemory: 3,
      
      // Tiempo antes de limpiar pantallas ocultas (ms)
      clearTimeout: 5000,
    },

    // Configuración de animaciones
    animations: {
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
    },

    // Configuración de gesture handler
    gestures: {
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
    },
  },

  // Configuración de debugging
  debugging: {
    // Habilitar logs de debugging
    enableLogs: __DEV__,
    
    // Mostrar información de rendimiento
    showPerformanceInfo: __DEV__,
    
    // Mostrar información de memoria
    showMemoryInfo: __DEV__,
    
    // Mostrar información de gesture
    showGestureInfo: __DEV__,
  },
}

// Función para obtener configuración específica por plataforma
export const getPlatformScreenOptions = () => {
  return Platform.select({
    ios: screensConfig.platform.ios.screenOptions,
    android: screensConfig.platform.android.screenOptions,
    default: screensConfig.platform.ios.screenOptions,
  })
}

// Función para obtener configuración de transición
export const getTransitionConfig = (type: 'modal' | 'tab' | 'stack') => {
  return screensConfig.transitions[type]
}

// Función para obtener configuración de animación
export const getAnimationConfig = (type: 'slideHorizontal' | 'slideVertical' | 'fade' | 'scale' | 'rotate') => {
  return screensConfig.animations[type]
}

// Función para inicializar react-native-screens
export const initializeScreens = () => {
  // Habilitar react-native-screens
  screensConfig.enable()
  
  // Log de inicialización en desarrollo
  if (screensConfig.debugging.enableLogs) {
    console.log('🚀 React Native Screens inicializado')
    console.log('📱 Plataforma:', Platform.OS)
    console.log('⚙️ Optimizaciones habilitadas:', screensConfig.performance.enableOptimizations)
  }
}

// Exportar componentes de react-native-screens
export { Screen, ScreenContainer }

export default screensConfig
