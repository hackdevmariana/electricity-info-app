import { useCallback, useEffect, useRef } from 'react'
import { Platform, Dimensions } from 'react-native'
import {
  useSharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useAnimatedScrollHandler,
  useAnimatedGestureHandler,
  useAnimatedReaction,
  useAnimatedProps,
  useAnimatedRef,
  useFrameCallback,
  useAnimatedKeyboard,
  useAnimatedSensor,
  SensorType,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  interpolate,
  Extrapolate,
  runOnJS,
  Easing,
} from 'react-native-reanimated'
import {
  reanimatedConfig,
  getPlatformReanimatedConfig,
  getAnimationConfig,
  getTimingConfig,
  getSpringConfig,
  getEntranceConfig,
  getExitConfig,
  getInteractionConfig,
  getInterpolationRange,
  getColorInterpolation,
  getSensorConfig,
  createTimingAnimation,
  createSpringAnimation,
  createEntranceAnimation,
  createExitAnimation,
  createInteractionAnimation,
  createRepeatingAnimation,
  createSequentialAnimation,
  createDelayedAnimation,
  createInterpolation,
  createColorInterpolation,
} from '../config/reanimatedConfig'

// Hook personalizado para React Native Reanimated
export const useReanimated = () => {
  const { width, height } = Dimensions.get('window')
  
  // Referencias para valores compartidos
  const sharedValues = useRef<Map<string, any>>(new Map())
  
  // Obtener configuración específica por plataforma
  const getPlatformConfig = useCallback(() => {
    return getPlatformReanimatedConfig()
  }, [])

  // Obtener configuración de animaciones
  const getAnimationConfigByType = useCallback((animationType: keyof typeof reanimatedConfig.animations) => {
    return getAnimationConfig(animationType)
  }, [])

  // Función para crear valores compartidos
  const createSharedValue = useCallback((
    initialValue: number | string | boolean,
    key?: string
  ) => {
    const sharedValue = useSharedValue(initialValue)
    if (key) {
      sharedValues.current.set(key, sharedValue)
    }
    return sharedValue
  }, [])

  // Función para obtener un valor compartido por clave
  const getSharedValue = useCallback((key: string) => {
    return sharedValues.current.get(key)
  }, [])

  // Función para crear animación de timing
  const createTimingAnimationValue = useCallback((
    sharedValue: any,
    toValue: number,
    timingType: keyof typeof reanimatedConfig.animations.timing = 'normal',
    callback?: () => void
  ) => {
    const config = getTimingConfig(timingType)
    const animation = withTiming(toValue, config, callback ? runOnJS(callback) : undefined)
    sharedValue.value = animation
    return animation
  }, [getTimingConfig])

  // Función para crear animación de spring
  const createSpringAnimationValue = useCallback((
    sharedValue: any,
    toValue: number,
    springType: keyof typeof reanimatedConfig.animations.spring = 'medium',
    callback?: () => void
  ) => {
    const config = getSpringConfig(springType)
    const animation = withSpring(toValue, config, callback ? runOnJS(callback) : undefined)
    sharedValue.value = animation
    return animation
  }, [getSpringConfig])

  // Función para crear animación de entrada
  const createEntranceAnimationValue = useCallback((
    sharedValue: any,
    entranceType: keyof typeof reanimatedConfig.animations.entrance = 'fadeIn',
    callback?: () => void
  ) => {
    const config = getEntranceConfig(entranceType)
    let animation: any

    switch (entranceType) {
      case 'fadeIn':
        animation = withTiming(1, config, callback ? runOnJS(callback) : undefined)
        break
      case 'slideUp':
        animation = withTiming(0, config, callback ? runOnJS(callback) : undefined)
        break
      case 'slideDown':
        animation = withTiming(0, config, callback ? runOnJS(callback) : undefined)
        break
      case 'slideLeft':
        animation = withTiming(0, config, callback ? runOnJS(callback) : undefined)
        break
      case 'slideRight':
        animation = withTiming(0, config, callback ? runOnJS(callback) : undefined)
        break
      case 'scaleIn':
        animation = withTiming(1, config, callback ? runOnJS(callback) : undefined)
        break
      case 'rotateIn':
        animation = withTiming(360, config, callback ? runOnJS(callback) : undefined)
        break
      default:
        animation = withTiming(1, config, callback ? runOnJS(callback) : undefined)
    }

    sharedValue.value = animation
    return animation
  }, [getEntranceConfig])

  // Función para crear animación de salida
  const createExitAnimationValue = useCallback((
    sharedValue: any,
    exitType: keyof typeof reanimatedConfig.animations.exit = 'fadeOut',
    callback?: () => void
  ) => {
    const config = getExitConfig(exitType)
    let animation: any

    switch (exitType) {
      case 'fadeOut':
        animation = withTiming(0, config, callback ? runOnJS(callback) : undefined)
        break
      case 'slideUp':
        animation = withTiming(-height, config, callback ? runOnJS(callback) : undefined)
        break
      case 'slideDown':
        animation = withTiming(height, config, callback ? runOnJS(callback) : undefined)
        break
      case 'slideLeft':
        animation = withTiming(-width, config, callback ? runOnJS(callback) : undefined)
        break
      case 'slideRight':
        animation = withTiming(width, config, callback ? runOnJS(callback) : undefined)
        break
      case 'scaleOut':
        animation = withTiming(0, config, callback ? runOnJS(callback) : undefined)
        break
      case 'rotateOut':
        animation = withTiming(0, config, callback ? runOnJS(callback) : undefined)
        break
      default:
        animation = withTiming(0, config, callback ? runOnJS(callback) : undefined)
    }

    sharedValue.value = animation
    return animation
  }, [getExitConfig, width, height])

  // Función para crear animación de interacción
  const createInteractionAnimationValue = useCallback((
    sharedValue: any,
    interactionType: keyof typeof reanimatedConfig.animations.interaction = 'press',
    callback?: () => void
  ) => {
    const config = getInteractionConfig(interactionType)
    let animation: any

    switch (interactionType) {
      case 'press':
        animation = withTiming(0.95, config, callback ? runOnJS(callback) : undefined)
        break
      case 'hover':
        animation = withTiming(1.05, config, callback ? runOnJS(callback) : undefined)
        break
      case 'focus':
        animation = withTiming(1.02, config, callback ? runOnJS(callback) : undefined)
        break
      case 'shake':
        animation = withRepeat(
          withSequence(
            withTiming(-10, { duration: 100 }),
            withTiming(10, { duration: 100 }),
            withTiming(-10, { duration: 100 }),
            withTiming(10, { duration: 100 }),
            withTiming(0, { duration: 100 })
          ),
          1,
          false
        )
        break
      case 'pulse':
        animation = withRepeat(
          withSequence(
            withTiming(1.1, { duration: 500 }),
            withTiming(1, { duration: 500 })
          ),
          -1,
          true
        )
        break
      case 'wobble':
        animation = withRepeat(
          withSequence(
            withTiming(-15, { duration: 200 }),
            withTiming(15, { duration: 200 }),
            withTiming(-15, { duration: 200 }),
            withTiming(15, { duration: 200 }),
            withTiming(0, { duration: 200 })
          ),
          1,
          false
        )
        break
      default:
        animation = withTiming(1, config, callback ? runOnJS(callback) : undefined)
    }

    sharedValue.value = animation
    return animation
  }, [getInteractionConfig])

  // Función para crear animación repetitiva
  const createRepeatingAnimationValue = useCallback((
    sharedValue: any,
    animation: any,
    numberOfReps: number = -1,
    reverse: boolean = false,
    callback?: () => void
  ) => {
    const repeatingAnimation = withRepeat(animation, numberOfReps, reverse)
    sharedValue.value = repeatingAnimation
    return repeatingAnimation
  }, [])

  // Función para crear animación secuencial
  const createSequentialAnimationValue = useCallback((
    sharedValue: any,
    animations: any[],
    callback?: () => void
  ) => {
    const sequentialAnimation = withSequence(...animations)
    sharedValue.value = sequentialAnimation
    return sequentialAnimation
  }, [])

  // Función para crear animación con delay
  const createDelayedAnimationValue = useCallback((
    sharedValue: any,
    animation: any,
    delay: number,
    callback?: () => void
  ) => {
    const delayedAnimation = withDelay(delay, animation)
    sharedValue.value = delayedAnimation
    return delayedAnimation
  }, [])

  // Función para crear estilo animado
  const createAnimatedStyle = useCallback((
    sharedValue: any,
    styleConfig: {
      opacity?: boolean
      scale?: boolean
      translateY?: boolean
      translateX?: boolean
      rotate?: boolean
      backgroundColor?: boolean
      custom?: (value: any) => any
    }
  ) => {
    return useAnimatedStyle(() => {
      const value = sharedValue.value
      const style: any = {}

      if (styleConfig.opacity) {
        style.opacity = createInterpolation(value, 'opacity')
      }

      if (styleConfig.scale) {
        style.transform = [{ scale: createInterpolation(value, 'scale') }]
      }

      if (styleConfig.translateY) {
        style.transform = [{ translateY: createInterpolation(value, 'translateY') }]
      }

      if (styleConfig.translateX) {
        style.transform = [{ translateX: createInterpolation(value, 'translateX') }]
      }

      if (styleConfig.rotate) {
        style.transform = [{ rotate: `${createInterpolation(value, 'rotate')}deg` }]
      }

      if (styleConfig.backgroundColor) {
        style.backgroundColor = createInterpolation(value, 'backgroundColor')
      }

      if (styleConfig.custom) {
        Object.assign(style, styleConfig.custom(value))
      }

      return style
    })
  }, [])

  // Función para crear interpolación
  const createInterpolationValue = useCallback((
    value: any,
    rangeType: keyof typeof reanimatedConfig.interpolation.ranges
  ) => {
    return createInterpolation(value, rangeType)
  }, [])

  // Función para crear interpolación de color
  const createColorInterpolationValue = useCallback((
    value: any,
    colorType: keyof typeof reanimatedConfig.interpolation.colors
  ) => {
    return createColorInterpolation(value, colorType)
  }, [])

  // Función para crear sensor animado
  const createAnimatedSensor = useCallback((
    sensorType: keyof typeof reanimatedConfig.sensors.available,
    callback?: (data: any) => void
  ) => {
    const config = getSensorConfig(sensorType)
    return useAnimatedSensor(config.type as any, { interval: 16 })
  }, [getSensorConfig])

  // Función para crear scroll handler animado
  const createAnimatedScrollHandler = useCallback((
    handlers: {
      onScroll?: (event: any) => void
      onBeginDrag?: (event: any) => void
      onEndDrag?: (event: any) => void
      onMomentumBegin?: (event: any) => void
      onMomentumEnd?: (event: any) => void
    }
  ) => {
    return useAnimatedScrollHandler(handlers)
  }, [])

  // Función para crear gesture handler animado
  const createAnimatedGestureHandler = useCallback((
    handlers: {
      onStart?: (event: any) => void
      onActive?: (event: any) => void
      onEnd?: (event: any) => void
      onFail?: (event: any) => void
      onCancel?: (event: any) => void
      onFinish?: (event: any) => void
    }
  ) => {
    return useAnimatedGestureHandler(handlers)
  }, [])

  // Función para crear keyboard animado
  const createAnimatedKeyboard = useCallback((
    callback?: (data: any) => void
  ) => {
    return useAnimatedKeyboard()
  }, [])

  // Función para crear focus animado (simplificada)
  const createAnimatedFocus = useCallback((
    callback?: (data: any) => void
  ) => {
    // Por ahora, retornamos undefined ya que useAnimatedFocus no está disponible
    return undefined
  }, [])

  // Función para crear hover animado (simplificada)
  const createAnimatedHover = useCallback((
    callback?: (data: any) => void
  ) => {
    // Por ahora, retornamos undefined ya que useAnimatedHover no está disponible
    return undefined
  }, [])

  // Función para crear frame callback
  const createFrameCallback = useCallback((
    callback: (frameInfo: any) => void,
    setActive: boolean = true
  ) => {
    return useFrameCallback(callback, setActive)
  }, [])

  // Función para crear reacción animada
  const createAnimatedReaction = useCallback((
    prepare: () => any,
    react: (prepared: any) => void
  ) => {
    return useAnimatedReaction(prepare, react)
  }, [])

  // Función para crear props animados
  const createAnimatedProps = useCallback((
    propsFactory: () => any
  ) => {
    return useAnimatedProps(propsFactory)
  }, [])

  // Función para crear ref animado
  const createAnimatedRef = useCallback(() => {
    return useAnimatedRef()
  }, [])

  // Función para crear valor derivado
  const createDerivedValue = useCallback((
    value: any,
    transform: () => any
  ) => {
    return useDerivedValue(transform, [value])
  }, [])

  // Función para limpiar valores compartidos
  const clearSharedValues = useCallback(() => {
    sharedValues.current.clear()
  }, [])

  // Función para obtener información de debugging
  const getDebugInfo = useCallback(() => {
    return {
      platform: Platform.OS,
      screenDimensions: { width, height },
      reanimatedConfig: reanimatedConfig,
      platformConfig: getPlatformConfig(),
      sharedValuesCount: sharedValues.current.size,
      sharedValuesKeys: Array.from(sharedValues.current.keys()),
    }
  }, [width, height, getPlatformConfig])

  return {
    // Configuración
    getPlatformConfig,
    getAnimationConfigByType,
    
    // Valores compartidos
    createSharedValue,
    getSharedValue,
    clearSharedValues,
    
    // Animaciones básicas
    createTimingAnimationValue,
    createSpringAnimationValue,
    
    // Animaciones de entrada/salida
    createEntranceAnimationValue,
    createExitAnimationValue,
    
    // Animaciones de interacción
    createInteractionAnimationValue,
    
    // Animaciones complejas
    createRepeatingAnimationValue,
    createSequentialAnimationValue,
    createDelayedAnimationValue,
    
    // Estilos animados
    createAnimatedStyle,
    
    // Interpolaciones
    createInterpolationValue,
    createColorInterpolationValue,
    
    // Sensores y eventos
    createAnimatedSensor,
    createAnimatedScrollHandler,
    createAnimatedGestureHandler,
    createAnimatedKeyboard,
    createAnimatedFocus,
    createAnimatedHover,
    createFrameCallback,
    
    // Utilidades avanzadas
    createAnimatedReaction,
    createAnimatedProps,
    createAnimatedRef,
    createDerivedValue,
    
    // Debugging
    getDebugInfo,
    
    // Configuración global
    reanimatedConfig,
  }
}

// Hook específico para animaciones de entrada
export const useEntranceAnimation = () => {
  const reanimated = useReanimated()
  
  const createFadeIn = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createEntranceAnimationValue(sharedValue, 'fadeIn', callback)
  }, [reanimated])
  
  const createSlideUp = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createEntranceAnimationValue(sharedValue, 'slideUp', callback)
  }, [reanimated])
  
  const createSlideDown = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createEntranceAnimationValue(sharedValue, 'slideDown', callback)
  }, [reanimated])
  
  const createSlideLeft = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createEntranceAnimationValue(sharedValue, 'slideLeft', callback)
  }, [reanimated])
  
  const createSlideRight = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createEntranceAnimationValue(sharedValue, 'slideRight', callback)
  }, [reanimated])
  
  const createScaleIn = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createEntranceAnimationValue(sharedValue, 'scaleIn', callback)
  }, [reanimated])
  
  const createRotateIn = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createEntranceAnimationValue(sharedValue, 'rotateIn', callback)
  }, [reanimated])
  
  return {
    ...reanimated,
    createFadeIn,
    createSlideUp,
    createSlideDown,
    createSlideLeft,
    createSlideRight,
    createScaleIn,
    createRotateIn,
  }
}

// Hook específico para animaciones de interacción
export const useInteractionAnimation = () => {
  const reanimated = useReanimated()
  
  const createPress = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createInteractionAnimationValue(sharedValue, 'press', callback)
  }, [reanimated])
  
  const createHover = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createInteractionAnimationValue(sharedValue, 'hover', callback)
  }, [reanimated])
  
  const createFocus = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createInteractionAnimationValue(sharedValue, 'focus', callback)
  }, [reanimated])
  
  const createShake = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createInteractionAnimationValue(sharedValue, 'shake', callback)
  }, [reanimated])
  
  const createPulse = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createInteractionAnimationValue(sharedValue, 'pulse', callback)
  }, [reanimated])
  
  const createWobble = useCallback((
    sharedValue: any,
    callback?: () => void
  ) => {
    return reanimated.createInteractionAnimationValue(sharedValue, 'wobble', callback)
  }, [reanimated])
  
  return {
    ...reanimated,
    createPress,
    createHover,
    createFocus,
    createShake,
    createPulse,
    createWobble,
  }
}

// Hook específico para sensores
export const useSensorAnimation = () => {
  const reanimated = useReanimated()
  
  const createGyroscope = useCallback((
    callback?: (data: any) => void
  ) => {
    return reanimated.createAnimatedSensor('gyroscope', callback)
  }, [reanimated])
  
  const createAccelerometer = useCallback((
    callback?: (data: any) => void
  ) => {
    return reanimated.createAnimatedSensor('accelerometer', callback)
  }, [reanimated])
  
  const createGravity = useCallback((
    callback?: (data: any) => void
  ) => {
    return reanimated.createAnimatedSensor('gravity', callback)
  }, [reanimated])
  
  const createMagnetometer = useCallback((
    callback?: (data: any) => void
  ) => {
    // Por ahora, retornamos undefined ya que magnetometer no está disponible
    return undefined
  }, [reanimated])
  
  const createBarometer = useCallback((
    callback?: (data: any) => void
  ) => {
    // Por ahora, retornamos undefined ya que barometer no está disponible
    return undefined
  }, [reanimated])
  
  return {
    ...reanimated,
    createGyroscope,
    createAccelerometer,
    createGravity,
    createMagnetometer,
    createBarometer,
  }
}

// Hook para debugging de reanimated
export const useReanimatedDebug = () => {
  const reanimated = useReanimated()
  
  const logDebugInfo = useCallback(() => {
    const debugInfo = reanimated.getDebugInfo()
    console.log('🎬 Reanimated Debug Info:', debugInfo)
  }, [reanimated])
  
  const logSharedValues = useCallback(() => {
    const sharedValuesKeys = Array.from(reanimated.getDebugInfo().sharedValuesKeys)
    console.log('📊 Shared Values:', sharedValuesKeys)
  }, [reanimated])
  
  const logPlatformConfig = useCallback(() => {
    const platformConfig = reanimated.getPlatformConfig()
    console.log('⚙️ Platform Config:', platformConfig)
  }, [reanimated])
  
  return {
    logDebugInfo,
    logSharedValues,
    logPlatformConfig,
  }
}
