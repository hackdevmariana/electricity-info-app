import { useCallback, useRef, useState } from 'react'
import { Platform, Dimensions } from 'react-native'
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
import {
  gestureConfig,
  getPlatformGestureConfig,
  getGestureConfig,
  getAnimationConfig,
  createCustomGesture,
} from '../config/gestureConfig'

// Hook personalizado para React Native Gesture Handler
export const useGestureHandler = () => {
  const { width, height } = Dimensions.get('window')
  
  // Estados para tracking de gestos
  const [gestureState, setGestureState] = useState({
    isActive: false,
    isRecognized: false,
    currentGesture: null as string | null,
    gestureData: null as any,
  })

  // Referencias para gesture handlers
  const panRef = useRef<PanGestureHandler>(null)
  const tapRef = useRef<TapGestureHandler>(null)
  const longPressRef = useRef<LongPressGestureHandler>(null)
  const pinchRef = useRef<PinchGestureHandler>(null)
  const rotationRef = useRef<RotationGestureHandler>(null)
  const flingRef = useRef<FlingGestureHandler>(null)
  const forceTouchRef = useRef<ForceTouchGestureHandler>(null)

  // Obtener configuración específica por plataforma
  const getPlatformConfig = useCallback(() => {
    return getPlatformGestureConfig()
  }, [])

  // Obtener configuración de gestos
  const getGestureConfigByType = useCallback((gestureType: keyof typeof gestureConfig.gestures) => {
    return getGestureConfig(gestureType)
  }, [])

  // Obtener configuración de animaciones
  const getAnimationConfigByType = useCallback((animationType: keyof typeof gestureConfig.animations) => {
    return getAnimationConfig(animationType)
  }, [])

  // Crear gestos personalizados
  const createCustomGestureConfig = useCallback((
    gestureType: 'pan' | 'tap' | 'longPress' | 'pinch' | 'rotation' | 'fling',
    customConfig?: any
  ) => {
    return createCustomGesture(gestureType, customConfig)
  }, [])

  // Función para crear gesto de pan
  const createPanGesture = useCallback((
    onPanStart?: (event: any) => void,
    onPanUpdate?: (event: any) => void,
    onPanEnd?: (event: any) => void,
    config?: any
  ) => {
    const panConfig = config || getGestureConfigByType('pan').horizontal

    return Gesture.Pan()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'pan',
          gestureData: event,
        }))
        if (onPanStart) runOnJS(onPanStart)(event)
      })
      .onUpdate((event) => {
        setGestureState(prev => ({
          ...prev,
          gestureData: event,
        }))
        if (onPanUpdate) runOnJS(onPanUpdate)(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onPanEnd) runOnJS(onPanEnd)(event)
      })
      .config(panConfig)
  }, [getGestureConfigByType])

  // Función para crear gesto de tap
  const createTapGesture = useCallback((
    onTap?: (event: any) => void,
    onDoubleTap?: (event: any) => void,
    onTripleTap?: (event: any) => void,
    config?: any
  ) => {
    const tapConfig = config || getGestureConfigByType('tap').single

    return Gesture.Tap()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'tap',
          gestureData: event,
        }))
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        
        if (event.numberOfTaps === 1 && onTap) {
          runOnJS(onTap)(event)
        } else if (event.numberOfTaps === 2 && onDoubleTap) {
          runOnJS(onDoubleTap)(event)
        } else if (event.numberOfTaps === 3 && onTripleTap) {
          runOnJS(onTripleTap)(event)
        }
      })
      .config(tapConfig)
  }, [getGestureConfigByType])

  // Función para crear gesto de long press
  const createLongPressGesture = useCallback((
    onLongPress?: (event: any) => void,
    onLongPressStart?: (event: any) => void,
    onLongPressEnd?: (event: any) => void,
    config?: any
  ) => {
    const longPressConfig = config || getGestureConfigByType('longPress').single

    return Gesture.LongPress()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'longPress',
          gestureData: event,
        }))
        if (onLongPressStart) runOnJS(onLongPressStart)(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onLongPress) runOnJS(onLongPress)(event)
        if (onLongPressEnd) runOnJS(onLongPressEnd)(event)
      })
      .config(longPressConfig)
  }, [getGestureConfigByType])

  // Función para crear gesto de pinch
  const createPinchGesture = useCallback((
    onPinchStart?: (event: any) => void,
    onPinchUpdate?: (event: any) => void,
    onPinchEnd?: (event: any) => void,
    config?: any
  ) => {
    const pinchConfig = config || getGestureConfigByType('pinch').basic

    return Gesture.Pinch()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'pinch',
          gestureData: event,
        }))
        if (onPinchStart) runOnJS(onPinchStart)(event)
      })
      .onUpdate((event) => {
        setGestureState(prev => ({
          ...prev,
          gestureData: event,
        }))
        if (onPinchUpdate) runOnJS(onPinchUpdate)(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onPinchEnd) runOnJS(onPinchEnd)(event)
      })
      .config(pinchConfig)
  }, [getGestureConfigByType])

  // Función para crear gesto de rotación
  const createRotationGesture = useCallback((
    onRotationStart?: (event: any) => void,
    onRotationUpdate?: (event: any) => void,
    onRotationEnd?: (event: any) => void,
    config?: any
  ) => {
    const rotationConfig = config || getGestureConfigByType('rotation').basic

    return Gesture.Rotation()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'rotation',
          gestureData: event,
        }))
        if (onRotationStart) runOnJS(onRotationStart)(event)
      })
      .onUpdate((event) => {
        setGestureState(prev => ({
          ...prev,
          gestureData: event,
        }))
        if (onRotationUpdate) runOnJS(onRotationUpdate)(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onRotationEnd) runOnJS(onRotationEnd)(event)
      })
      .config(rotationConfig)
  }, [getGestureConfigByType])

  // Función para crear gesto de fling
  const createFlingGesture = useCallback((
    onFling?: (event: any) => void,
    config?: any
  ) => {
    const flingConfig = config || getGestureConfigByType('fling').horizontal

    return Gesture.Fling()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'fling',
          gestureData: event,
        }))
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onFling) runOnJS(onFling)(event)
      })
      .config(flingConfig)
  }, [getGestureConfigByType])

  // Función para crear gesto de force touch (solo iOS)
  const createForceTouchGesture = useCallback((
    onForceTouch?: (event: any) => void,
    config?: any
  ) => {
    if (Platform.OS !== 'ios') {
      console.warn('Force Touch solo está disponible en iOS')
      return null
    }

    const forceTouchConfig = config || getGestureConfigByType('forceTouch').basic

    return Gesture.ForceTouch()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'forceTouch',
          gestureData: event,
        }))
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onForceTouch) runOnJS(onForceTouch)(event)
      })
      .config(forceTouchConfig)
  }, [getGestureConfigByType])

  // Función para crear gestos simultáneos
  const createSimultaneousGestures = useCallback((
    gestures: Gesture[],
    onGestureStart?: (event: any) => void,
    onGestureUpdate?: (event: any) => void,
    onGestureEnd?: (event: any) => void
  ) => {
    return Gesture.Simultaneous(...gestures)
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'simultaneous',
          gestureData: event,
        }))
        if (onGestureStart) runOnJS(onGestureStart)(event)
      })
      .onUpdate((event) => {
        setGestureState(prev => ({
          ...prev,
          gestureData: event,
        }))
        if (onGestureUpdate) runOnJS(onGestureUpdate)(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onGestureEnd) runOnJS(onGestureEnd)(event)
      })
  }, [])

  // Función para crear gestos secuenciales
  const createSequentialGestures = useCallback((
    gestures: Gesture[],
    onGestureStart?: (event: any) => void,
    onGestureUpdate?: (event: any) => void,
    onGestureEnd?: (event: any) => void
  ) => {
    return Gesture.Sequential(...gestures)
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'sequential',
          gestureData: event,
        }))
        if (onGestureStart) runOnJS(onGestureStart)(event)
      })
      .onUpdate((event) => {
        setGestureState(prev => ({
          ...prev,
          gestureData: event,
        }))
        if (onGestureUpdate) runOnJS(onGestureUpdate)(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onGestureEnd) runOnJS(onGestureEnd)(event)
      })
  }, [])

  // Función para limpiar estado de gestos
  const clearGestureState = useCallback(() => {
    setGestureState({
      isActive: false,
      isRecognized: false,
      currentGesture: null,
      gestureData: null,
    })
  }, [])

  // Función para obtener información de debugging
  const getDebugInfo = useCallback(() => {
    return {
      gestureState,
      platform: Platform.OS,
      screenDimensions: { width, height },
      gestureConfig: gestureConfig,
      platformConfig: getPlatformConfig(),
    }
  }, [gestureState, width, height, getPlatformConfig])

  return {
    // Estados
    gestureState,
    
    // Referencias
    panRef,
    tapRef,
    longPressRef,
    pinchRef,
    rotationRef,
    flingRef,
    forceTouchRef,
    
    // Funciones de configuración
    getPlatformConfig,
    getGestureConfigByType,
    getAnimationConfigByType,
    createCustomGestureConfig,
    
    // Funciones de creación de gestos
    createPanGesture,
    createTapGesture,
    createLongPressGesture,
    createPinchGesture,
    createRotationGesture,
    createFlingGesture,
    createForceTouchGesture,
    createSimultaneousGestures,
    createSequentialGestures,
    
    // Funciones de utilidad
    clearGestureState,
    getDebugInfo,
    
    // Configuración global
    gestureConfig,
  }
}

// Hook específico para gestos de pan
export const usePanGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createHorizontalPan = useCallback((
    onPanStart?: (event: any) => void,
    onPanUpdate?: (event: any) => void,
    onPanEnd?: (event: any) => void
  ) => {
    return gestureHandler.createPanGesture(onPanStart, onPanUpdate, onPanEnd, {
      activeOffsetX: [-20, 20],
      failOffsetY: [-80, 80],
      minVelocityX: 800,
      directions: Directions.RIGHT | Directions.LEFT,
    })
  }, [gestureHandler])
  
  const createVerticalPan = useCallback((
    onPanStart?: (event: any) => void,
    onPanUpdate?: (event: any) => void,
    onPanEnd?: (event: any) => void
  ) => {
    return gestureHandler.createPanGesture(onPanStart, onPanUpdate, onPanEnd, {
      activeOffsetY: [-20, 20],
      failOffsetX: [-80, 80],
      minVelocityY: 800,
      directions: Directions.UP | Directions.DOWN,
    })
  }, [gestureHandler])
  
  return {
    ...gestureHandler,
    createHorizontalPan,
    createVerticalPan,
  }
}

// Hook específico para gestos de tap
export const useTapGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createSingleTap = useCallback((
    onTap?: (event: any) => void
  ) => {
    return gestureHandler.createTapGesture(onTap, undefined, undefined, {
      numberOfTaps: 1,
      maxDurationMs: 500,
      maxDelayMs: 500,
      minPointers: 1,
      maxPointers: 1,
    })
  }, [gestureHandler])
  
  const createDoubleTap = useCallback((
    onDoubleTap?: (event: any) => void
  ) => {
    return gestureHandler.createTapGesture(undefined, onDoubleTap, undefined, {
      numberOfTaps: 2,
      maxDurationMs: 500,
      maxDelayMs: 500,
      minPointers: 1,
      maxPointers: 1,
    })
  }, [gestureHandler])
  
  return {
    ...gestureHandler,
    createSingleTap,
    createDoubleTap,
  }
}

// Hook específico para gestos de pinch y rotación
export const usePinchRotationGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createPinchWithRotation = useCallback((
    onPinchStart?: (event: any) => void,
    onPinchUpdate?: (event: any) => void,
    onPinchEnd?: (event: any) => void,
    onRotationStart?: (event: any) => void,
    onRotationUpdate?: (event: any) => void,
    onRotationEnd?: (event: any) => void
  ) => {
    const pinchGesture = gestureHandler.createPinchGesture(
      onPinchStart,
      onPinchUpdate,
      onPinchEnd,
      { simultaneousHandlers: ['rotation'] }
    )
    
    const rotationGesture = gestureHandler.createRotationGesture(
      onRotationStart,
      onRotationUpdate,
      onRotationEnd,
      { simultaneousHandlers: ['pinch'] }
    )
    
    return gestureHandler.createSimultaneousGestures([pinchGesture, rotationGesture])
  }, [gestureHandler])
  
  return {
    ...gestureHandler,
    createPinchWithRotation,
  }
}

// Hook para debugging de gestos
export const useGestureDebug = () => {
  const gestureHandler = useGestureHandler()
  
  const logDebugInfo = useCallback(() => {
    const debugInfo = gestureHandler.getDebugInfo()
    console.log('👆 Gesture Debug Info:', debugInfo)
  }, [gestureHandler])
  
  const logGestureState = useCallback(() => {
    console.log('📊 Gesture State:', gestureHandler.gestureState)
  }, [gestureHandler])
  
  const logPlatformConfig = useCallback(() => {
    console.log('⚙️ Platform Config:', gestureHandler.getPlatformConfig())
  }, [gestureHandler])
  
  return {
    logDebugInfo,
    logGestureState,
    logPlatformConfig,
  }
}
