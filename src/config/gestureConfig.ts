import { Platform } from 'react-native'
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
  PanGestureHandler,
  TapGestureHandler,
  LongPressGestureHandler,
  PinchGestureHandler,
  RotationGestureHandler,
  FlingGestureHandler,
  ForceTouchGestureHandler,
  NativeViewGestureHandler,
  State,
  Directions,
  runOnJS,
} from 'react-native-gesture-handler'

// Configuración de React Native Gesture Handler
export const gestureConfig = {
  // Configuración específica por plataforma
  platform: {
    ios: {
      // Configuración específica para iOS
      gestureSettings: {
        // Configuración de gesture handler para iOS
        shouldCancelWhenOutside: true,
        activeOffsetX: [-20, 20],
        activeOffsetY: [-20, 20],
        failOffsetX: [-80, 80],
        failOffsetY: [-80, 80],
        minDist: 10,
        minVelocity: 800,
        minVelocityX: 800,
        minVelocityY: 800,
        maxPointers: 1,
        avgTouches: true,
        waitFor: null,
        simultaneousHandlers: null,
        onGestureEvent: null,
        onHandlerStateChange: null,
        onBegan: null,
        onFailed: null,
        onCancelled: null,
        onActivated: null,
        onEnded: null,
        onTouchesDown: null,
        onTouchesMove: null,
        onTouchesUp: null,
        onTouchesCancelled: null,
      },
      
      // Configuración de animaciones para iOS
      animationSettings: {
        useNativeDriver: true,
        duration: 300,
        easing: 'easeInOut',
        spring: {
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        },
      },
    },
    android: {
      // Configuración específica para Android
      gestureSettings: {
        // Configuración de gesture handler para Android
        shouldCancelWhenOutside: true,
        activeOffsetX: [-20, 20],
        activeOffsetY: [-20, 20],
        failOffsetX: [-80, 80],
        failOffsetY: [-80, 80],
        minDist: 10,
        minVelocity: 800,
        minVelocityX: 800,
        minVelocityY: 800,
        maxPointers: 1,
        avgTouches: true,
        waitFor: null,
        simultaneousHandlers: null,
        onGestureEvent: null,
        onHandlerStateChange: null,
        onBegan: null,
        onFailed: null,
        onCancelled: null,
        onActivated: null,
        onEnded: null,
        onTouchesDown: null,
        onTouchesMove: null,
        onTouchesUp: null,
        onTouchesCancelled: null,
      },
      
      // Configuración de animaciones para Android
      animationSettings: {
        useNativeDriver: true,
        duration: 300,
        easing: 'easeInOut',
        spring: {
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        },
      },
    },
  },

  // Configuración de gestos predefinidos
  gestures: {
    // Gestos de pan (deslizamiento)
    pan: {
      // Pan horizontal
      horizontal: {
        activeOffsetX: [-20, 20],
        failOffsetY: [-80, 80],
        minVelocityX: 800,
        directions: Directions.RIGHT | Directions.LEFT,
      },
      
      // Pan vertical
      vertical: {
        activeOffsetY: [-20, 20],
        failOffsetX: [-80, 80],
        minVelocityY: 800,
        directions: Directions.UP | Directions.DOWN,
      },
      
      // Pan diagonal
      diagonal: {
        activeOffsetX: [-20, 20],
        activeOffsetY: [-20, 20],
        minVelocity: 800,
        directions: Directions.UP | Directions.DOWN | Directions.LEFT | Directions.RIGHT,
      },
      
      // Pan libre
      free: {
        activeOffsetX: [-20, 20],
        activeOffsetY: [-20, 20],
        minVelocity: 800,
        directions: Directions.UP | Directions.DOWN | Directions.LEFT | Directions.RIGHT,
      },
    },

    // Gestos de tap
    tap: {
      // Tap simple
      single: {
        numberOfTaps: 1,
        maxDurationMs: 500,
        maxDelayMs: 500,
        minPointers: 1,
        maxPointers: 1,
      },
      
      // Double tap
      double: {
        numberOfTaps: 2,
        maxDurationMs: 500,
        maxDelayMs: 500,
        minPointers: 1,
        maxPointers: 1,
      },
      
      // Triple tap
      triple: {
        numberOfTaps: 3,
        maxDurationMs: 500,
        maxDelayMs: 500,
        minPointers: 1,
        maxPointers: 1,
      },
    },

    // Gestos de long press
    longPress: {
      // Long press simple
      single: {
        minDurationMs: 500,
        maxDist: 10,
        maxDelayMs: 500,
        numberOfTapsRequired: 0,
        shouldCancelWhenOutside: true,
      },
      
      // Long press con múltiples dedos
      multi: {
        minDurationMs: 500,
        maxDist: 10,
        maxDelayMs: 500,
        numberOfTapsRequired: 0,
        shouldCancelWhenOutside: true,
        minPointers: 2,
        maxPointers: 5,
      },
    },

    // Gestos de pinch
    pinch: {
      // Pinch básico
      basic: {
        minPointers: 2,
        maxPointers: 2,
        minDist: 10,
        minVelocity: 800,
        shouldCancelWhenOutside: true,
      },
      
      // Pinch con rotación
      withRotation: {
        minPointers: 2,
        maxPointers: 2,
        minDist: 10,
        minVelocity: 800,
        shouldCancelWhenOutside: true,
        simultaneousHandlers: ['rotation'],
      },
    },

    // Gestos de rotación
    rotation: {
      // Rotación básica
      basic: {
        minPointers: 2,
        maxPointers: 2,
        minVelocity: 800,
        shouldCancelWhenOutside: true,
      },
      
      // Rotación con pinch
      withPinch: {
        minPointers: 2,
        maxPointers: 2,
        minVelocity: 800,
        shouldCancelWhenOutside: true,
        simultaneousHandlers: ['pinch'],
      },
    },

    // Gestos de fling
    fling: {
      // Fling horizontal
      horizontal: {
        numberOfTouches: 1,
        direction: Directions.RIGHT | Directions.LEFT,
        minVelocity: 800,
        maxVelocity: 2000,
      },
      
      // Fling vertical
      vertical: {
        numberOfTouches: 1,
        direction: Directions.UP | Directions.DOWN,
        minVelocity: 800,
        maxVelocity: 2000,
      },
      
      // Fling diagonal
      diagonal: {
        numberOfTouches: 1,
        direction: Directions.UP | Directions.DOWN | Directions.LEFT | Directions.RIGHT,
        minVelocity: 800,
        maxVelocity: 2000,
      },
    },

    // Gestos de force touch (solo iOS)
    forceTouch: {
      // Force touch básico
      basic: {
        minForce: 0.5,
        maxForce: 1.0,
        minPointers: 1,
        maxPointers: 1,
      },
      
      // Force touch con feedback
      withFeedback: {
        minForce: 0.5,
        maxForce: 1.0,
        minPointers: 1,
        maxPointers: 1,
        feedbackOnActivation: true,
      },
    },
  },

  // Configuración de animaciones
  animations: {
    // Animaciones de timing
    timing: {
      duration: 300,
      easing: 'easeInOut',
      useNativeDriver: true,
    },
    
    // Animaciones de spring
    spring: {
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    },
    
    // Animaciones de decay
    decay: {
      velocity: 1000,
      deceleration: 0.997,
      useNativeDriver: true,
    },
  },

  // Configuración de debugging
  debugging: {
    // Habilitar logs de debugging
    enableLogs: __DEV__,
    
    // Mostrar información de gesture
    showGestureInfo: __DEV__,
    
    // Mostrar información de estado
    showStateInfo: __DEV__,
    
    // Mostrar información de eventos
    showEventInfo: __DEV__,
  },
}

// Función para obtener configuración específica por plataforma
export const getPlatformGestureConfig = () => {
  return Platform.select({
    ios: gestureConfig.platform.ios,
    android: gestureConfig.platform.android,
    default: gestureConfig.platform.ios,
  })
}

// Función para obtener configuración de gestos
export const getGestureConfig = (gestureType: keyof typeof gestureConfig.gestures) => {
  return gestureConfig.gestures[gestureType]
}

// Función para obtener configuración de animaciones
export const getAnimationConfig = (animationType: keyof typeof gestureConfig.animations) => {
  return gestureConfig.animations[animationType]
}

// Función para crear gestos personalizados
export const createCustomGesture = (
  gestureType: 'pan' | 'tap' | 'longPress' | 'pinch' | 'rotation' | 'fling',
  customConfig?: any
) => {
  const baseConfig = getGestureConfig(gestureType)
  const platformConfig = getPlatformGestureConfig()
  
  return {
    ...baseConfig,
    ...platformConfig.gestureSettings,
    ...customConfig,
  }
}

// Función para inicializar Gesture Handler
export const initializeGestureHandler = () => {
  console.log('👆 React Native Gesture Handler inicializado')
  console.log('📱 Plataforma:', Platform.OS)
  console.log('⚙️ Configuración de gestos habilitada')
}

// Exportar componentes de react-native-gesture-handler
export {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
  PanGestureHandler,
  TapGestureHandler,
  LongPressGestureHandler,
  PinchGestureHandler,
  RotationGestureHandler,
  FlingGestureHandler,
  ForceTouchGestureHandler,
  NativeViewGestureHandler,
  State,
  Directions,
  runOnJS,
}

export default gestureConfig
