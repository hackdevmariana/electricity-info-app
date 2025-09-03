import { Platform } from 'react-native'
import {
  Easing,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  interpolate,
  Extrapolate,
  runOnJS,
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
} from 'react-native-reanimated'

// Configuración de React Native Reanimated
export const reanimatedConfig = {
  // Configuración específica por plataforma
  platform: {
    ios: {
      // Configuración específica para iOS
      animationSettings: {
        useNativeDriver: true,
        duration: 300,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        spring: {
          damping: 15,
          mass: 1,
          stiffness: 150,
          overshootClamping: false,
          restDisplacementThreshold: 0.01,
          restSpeedThreshold: 0.01,
        },
      },
      
      // Configuración de sensores para iOS
      sensorSettings: {
        gyroscope: {
          interval: 16,
          adjustToInterfaceOrientation: true,
        },
        accelerometer: {
          interval: 16,
          adjustToInterfaceOrientation: true,
        },
        gravity: {
          interval: 16,
          adjustToInterfaceOrientation: true,
        },
        magnetometer: {
          interval: 16,
          adjustToInterfaceOrientation: true,
        },
        barometer: {
          interval: 16,
        },
      },
    },
    android: {
      // Configuración específica para Android
      animationSettings: {
        useNativeDriver: true,
        duration: 300,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
        spring: {
          damping: 15,
          mass: 1,
          stiffness: 150,
          overshootClamping: false,
          restDisplacementThreshold: 0.01,
          restSpeedThreshold: 0.01,
        },
      },
      
      // Configuración de sensores para Android
      sensorSettings: {
        gyroscope: {
          interval: 16,
          adjustToInterfaceOrientation: true,
        },
        accelerometer: {
          interval: 16,
          adjustToInterfaceOrientation: true,
        },
        gravity: {
          interval: 16,
          adjustToInterfaceOrientation: true,
        },
        magnetometer: {
          interval: 16,
          adjustToInterfaceOrientation: true,
        },
        barometer: {
          interval: 16,
        },
      },
    },
  },

  // Configuración de animaciones predefinidas
  animations: {
    // Animaciones de timing
    timing: {
      fast: {
        duration: 150,
        easing: Easing.out(Easing.cubic),
      },
      normal: {
        duration: 300,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      slow: {
        duration: 500,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      bounce: {
        duration: 600,
        easing: Easing.bounce,
      },
      elastic: {
        duration: 800,
        easing: Easing.elastic(1),
      },
    },
    
    // Animaciones de spring
    spring: {
      light: {
        damping: 20,
        mass: 0.8,
        stiffness: 200,
        overshootClamping: false,
        restDisplacementThreshold: 0.01,
        restSpeedThreshold: 0.01,
      },
      medium: {
        damping: 15,
        mass: 1,
        stiffness: 150,
        overshootClamping: false,
        restDisplacementThreshold: 0.01,
        restSpeedThreshold: 0.01,
      },
      heavy: {
        damping: 10,
        mass: 1.2,
        stiffness: 100,
        overshootClamping: false,
        restDisplacementThreshold: 0.01,
        restSpeedThreshold: 0.01,
      },
      bouncy: {
        damping: 8,
        mass: 1,
        stiffness: 200,
        overshootClamping: false,
        restDisplacementThreshold: 0.01,
        restSpeedThreshold: 0.01,
      },
    },
    
    // Animaciones de entrada
    entrance: {
      fadeIn: {
        duration: 300,
        easing: Easing.out(Easing.cubic),
      },
      slideUp: {
        duration: 400,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      slideDown: {
        duration: 400,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      slideLeft: {
        duration: 400,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      slideRight: {
        duration: 400,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      scaleIn: {
        duration: 300,
        easing: Easing.back(1.7),
      },
      rotateIn: {
        duration: 500,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
    },
    
    // Animaciones de salida
    exit: {
      fadeOut: {
        duration: 200,
        easing: Easing.in(Easing.cubic),
      },
      slideUp: {
        duration: 300,
        easing: Easing.in(Easing.cubic),
      },
      slideDown: {
        duration: 300,
        easing: Easing.in(Easing.cubic),
      },
      slideLeft: {
        duration: 300,
        easing: Easing.in(Easing.cubic),
      },
      slideRight: {
        duration: 300,
        easing: Easing.in(Easing.cubic),
      },
      scaleOut: {
        duration: 200,
        easing: Easing.in(Easing.cubic),
      },
      rotateOut: {
        duration: 400,
        easing: Easing.in(Easing.cubic),
      },
    },
    
    // Animaciones de interacción
    interaction: {
      press: {
        duration: 100,
        easing: Easing.out(Easing.cubic),
      },
      hover: {
        duration: 200,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      focus: {
        duration: 150,
        easing: Easing.out(Easing.cubic),
      },
      shake: {
        duration: 600,
        easing: Easing.linear,
      },
      pulse: {
        duration: 1000,
        easing: Easing.inOut(Easing.cubic),
      },
      wobble: {
        duration: 800,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
    },
  },

  // Configuración de interpolación
  interpolation: {
    // Rangos de interpolación comunes
    ranges: {
      opacity: {
        input: [0, 1],
        output: [0, 1],
        extrapolate: Extrapolate.CLAMP,
      },
      scale: {
        input: [0, 1],
        output: [0.8, 1],
        extrapolate: Extrapolate.CLAMP,
      },
      translateY: {
        input: [0, 1],
        output: [50, 0],
        extrapolate: Extrapolate.CLAMP,
      },
      translateX: {
        input: [0, 1],
        output: [50, 0],
        extrapolate: Extrapolate.CLAMP,
      },
      rotate: {
        input: [0, 1],
        output: [0, 360],
        extrapolate: Extrapolate.CLAMP,
      },
      backgroundColor: {
        input: [0, 1],
        output: [0, 0.5],
        extrapolate: Extrapolate.CLAMP,
      },
    },
    
    // Configuraciones de color
    colors: {
      primary: {
        input: [0, 1],
        output: [0, 1],
        extrapolate: Extrapolate.CLAMP,
      },
      secondary: {
        input: [0, 1],
        output: [0, 1],
        extrapolate: Extrapolate.CLAMP,
      },
      success: {
        input: [0, 1],
        output: [0, 1],
        extrapolate: Extrapolate.CLAMP,
      },
      warning: {
        input: [0, 1],
        output: [0, 1],
        extrapolate: Extrapolate.CLAMP,
      },
      error: {
        input: [0, 1],
        output: [0, 1],
        extrapolate: Extrapolate.CLAMP,
      },
    },
  },

  // Configuración de sensores
  sensors: {
          // Configuración de sensores disponibles
      available: {
        gyroscope: SensorType.GYROSCOPE,
        accelerometer: SensorType.ACCELEROMETER,
        gravity: SensorType.GRAVITY,
      },
    
    // Configuración por defecto
    default: {
      interval: 16,
      adjustToInterfaceOrientation: true,
    },
  },

  // Configuración de performance
  performance: {
    // Configuración de frame callback
    frameCallback: {
      setActive: true,
    },
    
    // Configuración de keyboard
    keyboard: {
      enabled: true,
    },
    
    // Configuración de focus
    focus: {
      enabled: true,
    },
    
    // Configuración de hover
    hover: {
      enabled: Platform.OS === 'web',
    },
  },
}

// Funciones utilitarias para obtener configuración
export const getPlatformReanimatedConfig = () => {
  return reanimatedConfig.platform[Platform.OS as keyof typeof reanimatedConfig.platform]
}

export const getAnimationConfig = (animationType: keyof typeof reanimatedConfig.animations) => {
  return reanimatedConfig.animations[animationType]
}

export const getTimingConfig = (timingType: keyof typeof reanimatedConfig.animations.timing) => {
  return reanimatedConfig.animations.timing[timingType]
}

export const getSpringConfig = (springType: keyof typeof reanimatedConfig.animations.spring) => {
  return reanimatedConfig.animations.spring[springType]
}

export const getEntranceConfig = (entranceType: keyof typeof reanimatedConfig.animations.entrance) => {
  return reanimatedConfig.animations.entrance[entranceType]
}

export const getExitConfig = (exitType: keyof typeof reanimatedConfig.animations.exit) => {
  return reanimatedConfig.animations.exit[exitType]
}

export const getInteractionConfig = (interactionType: keyof typeof reanimatedConfig.animations.interaction) => {
  return reanimatedConfig.animations.interaction[interactionType]
}

export const getInterpolationRange = (rangeType: keyof typeof reanimatedConfig.interpolation.ranges) => {
  return reanimatedConfig.interpolation.ranges[rangeType]
}

export const getColorInterpolation = (colorType: keyof typeof reanimatedConfig.interpolation.colors) => {
  return reanimatedConfig.interpolation.colors[colorType]
}

export const getSensorConfig = (sensorType: keyof typeof reanimatedConfig.sensors.available) => {
  return {
    ...reanimatedConfig.sensors.default,
    type: reanimatedConfig.sensors.available[sensorType],
  }
}

// Funciones para crear animaciones predefinidas
export const createTimingAnimation = (
  toValue: number,
  timingType: keyof typeof reanimatedConfig.animations.timing = 'normal'
) => {
  const config = getTimingConfig(timingType)
  return withTiming(toValue, config)
}

export const createSpringAnimation = (
  toValue: number,
  springType: keyof typeof reanimatedConfig.animations.spring = 'medium'
) => {
  const config = getSpringConfig(springType)
  return withSpring(toValue, config)
}

export const createEntranceAnimation = (
  entranceType: keyof typeof reanimatedConfig.animations.entrance = 'fadeIn'
) => {
  const config = getEntranceConfig(entranceType)
  return config
}

export const createExitAnimation = (
  exitType: keyof typeof reanimatedConfig.animations.exit = 'fadeOut'
) => {
  const config = getExitConfig(exitType)
  return config
}

export const createInteractionAnimation = (
  interactionType: keyof typeof reanimatedConfig.animations.interaction = 'press'
) => {
  const config = getInteractionConfig(interactionType)
  return config
}

// Funciones para crear animaciones complejas
export const createRepeatingAnimation = (
  animation: any,
  numberOfReps: number = -1,
  reverse: boolean = false
) => {
  return withRepeat(animation, numberOfReps, reverse)
}

export const createSequentialAnimation = (
  animations: any[]
) => {
  return withSequence(...animations)
}

export const createDelayedAnimation = (
  animation: any,
  delay: number
) => {
  return withDelay(delay, animation)
}

// Funciones para crear interpolaciones
export const createInterpolation = (
  value: any,
  rangeType: keyof typeof reanimatedConfig.interpolation.ranges
) => {
  const range = getInterpolationRange(rangeType)
  return interpolate(value, range.input, range.output, range.extrapolate)
}

export const createColorInterpolation = (
  value: any,
  colorType: keyof typeof reanimatedConfig.interpolation.colors
) => {
  const colorRange = getColorInterpolation(colorType)
  return interpolate(value, colorRange.input, colorRange.output, colorRange.extrapolate)
}

// Exportar componentes de react-native-reanimated
export {
  Easing,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  interpolate,
  Extrapolate,
  runOnJS,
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
}
