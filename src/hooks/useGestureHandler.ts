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
    return Gesture.Pan()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'pan',
          gestureData: event,
        }))
        if (onPanStart) onPanStart(event)
      })
      .onUpdate((event) => {
        setGestureState(prev => ({
          ...prev,
          gestureData: event,
        }))
        if (onPanUpdate) onPanUpdate(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onPanEnd) onPanEnd(event)
      })
  }, [])

  // Función para crear gesto de tap
  const createTapGesture = useCallback((
    onTap?: (event: any) => void,
    onDoubleTap?: (event: any) => void,
    onTripleTap?: (event: any) => void,
    config?: any
  ) => {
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
        
        // Verificar el número de taps
        const numberOfTaps = (event as any).nativeEvent?.numberOfTaps || 1
        if (numberOfTaps === 1 && onTap) {
          onTap(event)
        } else if (numberOfTaps === 2 && onDoubleTap) {
          onDoubleTap(event)
        } else if (numberOfTaps === 3 && onTripleTap) {
          onTripleTap(event)
        }
      })
  }, [])

  // Función para crear gesto de long press
  const createLongPressGesture = useCallback((
    onLongPress?: (event: any) => void,
    onLongPressStart?: (event: any) => void,
    onLongPressEnd?: (event: any) => void,
    config?: any
  ) => {
    return Gesture.LongPress()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'longPress',
          gestureData: event,
        }))
        if (onLongPressStart) onLongPressStart(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onLongPress) onLongPress(event)
        if (onLongPressEnd) onLongPressEnd(event)
      })
  }, [])

  // Función para crear gesto de pinch
  const createPinchGesture = useCallback((
    onPinchStart?: (event: any) => void,
    onPinchUpdate?: (event: any) => void,
    onPinchEnd?: (event: any) => void,
    config?: any
  ) => {
    return Gesture.Pinch()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'pinch',
          gestureData: event,
        }))
        if (onPinchStart) onPinchStart(event)
      })
      .onUpdate((event) => {
        setGestureState(prev => ({
          ...prev,
          gestureData: event,
        }))
        if (onPinchUpdate) onPinchUpdate(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onPinchEnd) onPinchEnd(event)
      })
  }, [])

  // Función para crear gesto de rotación
  const createRotationGesture = useCallback((
    onRotationStart?: (event: any) => void,
    onRotationUpdate?: (event: any) => void,
    onRotationEnd?: (event: any) => void,
    config?: any
  ) => {
    return Gesture.Rotation()
      .onStart((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: true,
          currentGesture: 'rotation',
          gestureData: event,
        }))
        if (onRotationStart) onRotationStart(event)
      })
      .onUpdate((event) => {
        setGestureState(prev => ({
          ...prev,
          gestureData: event,
        }))
        if (onRotationUpdate) onRotationUpdate(event)
      })
      .onEnd((event) => {
        setGestureState(prev => ({
          ...prev,
          isActive: false,
          isRecognized: true,
          gestureData: event,
        }))
        if (onRotationEnd) onRotationEnd(event)
      })
  }, [])

  // Función para crear gesto de fling
  const createFlingGesture = useCallback((
    onFling?: (event: any) => void,
    config?: any
  ) => {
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
        if (onFling) onFling(event)
      })
  }, [])

  // Función para crear gesto de force touch
  const createForceTouchGesture = useCallback((
    onForceTouch?: (event: any) => void,
    config?: any
  ) => {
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
        if (onForceTouch) onForceTouch(event)
      })
  }, [])

  // Función para crear gestos simultáneos (simplificada)
  const createSimultaneousGestures = useCallback((
    gestures: any[],
    onGestureStart?: (event: any) => void,
    onGestureUpdate?: (event: any) => void,
    onGestureEnd?: (event: any) => void
  ) => {
    // Por ahora, retornamos el primer gesto para evitar problemas de API
    return gestures[0] || Gesture.Pan()
  }, [])

  // Función para crear gestos secuenciales (simplificada)
  const createSequentialGestures = useCallback((
    gestures: any[],
    onGestureStart?: (event: any) => void,
    onGestureUpdate?: (event: any) => void,
    onGestureEnd?: (event: any) => void
  ) => {
    // Por ahora, retornamos el primer gesto para evitar problemas de API
    return gestures[0] || Gesture.Pan()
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

// Hook específico para gesto de pan
export const usePanGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createPan = useCallback((
    onPanStart?: (event: any) => void,
    onPanUpdate?: (event: any) => void,
    onPanEnd?: (event: any) => void,
    config?: any
  ) => {
    return gestureHandler.createPanGesture(onPanStart, onPanUpdate, onPanEnd, config)
  }, [gestureHandler])
  
  return {
    ...gestureHandler,
    createPan,
  }
}

// Hook específico para gesto de tap
export const useTapGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createTap = useCallback((
    onTap?: (event: any) => void,
    onDoubleTap?: (event: any) => void,
    onTripleTap?: (event: any) => void,
    config?: any
  ) => {
    return gestureHandler.createTapGesture(onTap, onDoubleTap, onTripleTap, config)
  }, [gestureHandler])
  
  return {
    ...gestureHandler,
    createTap,
  }
}

// Hook específico para gestos de pinch y rotación
export const usePinchRotationGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createPinchRotation = useCallback((
    onPinchStart?: (event: any) => void,
    onPinchUpdate?: (event: any) => void,
    onPinchEnd?: (event: any) => void,
    onRotationStart?: (event: any) => void,
    onRotationUpdate?: (event: any) => void,
    onRotationEnd?: (event: any) => void,
    config?: any
  ) => {
    const pinchGesture = gestureHandler.createPinchGesture(onPinchStart, onPinchUpdate, onPinchEnd, config)
    const rotationGesture = gestureHandler.createRotationGesture(onRotationStart, onRotationUpdate, onRotationEnd, config)
    
    return gestureHandler.createSimultaneousGestures([pinchGesture, rotationGesture])
  }, [gestureHandler])
  
  return {
    ...gestureHandler,
    createPinchRotation,
  }
}

// Hook para debugging de gestos
export const useGestureDebug = () => {
  const gestureHandler = useGestureHandler()
  
  const logDebugInfo = useCallback(() => {
    const debugInfo = gestureHandler.getDebugInfo()
    console.log('👆 Gesture Handler Debug Info:', debugInfo)
  }, [gestureHandler])
  
  const logGestureState = useCallback(() => {
    console.log('📱 Gesture State:', gestureHandler.gestureState)
  }, [gestureHandler])
  
  const logPlatformConfig = useCallback(() => {
    const platformConfig = gestureHandler.getPlatformConfig()
    console.log('⚙️ Platform Config:', platformConfig)
  }, [gestureHandler])
  
  return {
    logDebugInfo,
    logGestureState,
    logPlatformConfig,
  }
}
