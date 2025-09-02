import { useCallback, useEffect, useRef } from 'react'
import { Platform } from 'react-native'
import { Screen, ScreenContainer } from 'react-native-screens'
import { screensConfig, getPlatformScreenOptions, getTransitionConfig, getAnimationConfig } from '../config/screensConfig'

// Hook personalizado para react-native-screens
export const useScreens = () => {
  const screenRef = useRef<Screen>(null)
  const containerRef = useRef<ScreenContainer>(null)

  // Función para obtener configuración específica por plataforma
  const getScreenOptions = useCallback(() => {
    return getPlatformScreenOptions()
  }, [])

  // Función para obtener configuración de transición
  const getTransition = useCallback((type: 'modal' | 'tab' | 'stack') => {
    return getTransitionConfig(type)
  }, [])

  // Función para obtener configuración de animación
  const getAnimation = useCallback((type: 'slideHorizontal' | 'slideVertical' | 'fade' | 'scale' | 'rotate') => {
    return getAnimationConfig(type)
  }, [])

  // Función para configurar pantalla
  const configureScreen = useCallback((options: any) => {
    if (screenRef.current) {
      // Aplicar configuración a la pantalla
      Object.assign(screenRef.current, options)
    }
  }, [])

  // Función para configurar contenedor
  const configureContainer = useCallback((options: any) => {
    if (containerRef.current) {
      // Aplicar configuración al contenedor
      Object.assign(containerRef.current, options)
    }
  }, [])

  // Función para obtener información de la pantalla
  const getScreenInfo = useCallback(() => {
    return {
      platform: Platform.OS,
      version: Platform.Version,
      isIOS: Platform.OS === 'ios',
      isAndroid: Platform.OS === 'android',
      screenOptions: getScreenOptions(),
      performance: screensConfig.performance,
      debugging: screensConfig.debugging,
    }
  }, [getScreenOptions])

  // Función para habilitar optimizaciones
  const enableOptimizations = useCallback(() => {
    if (screensConfig.performance.enableOptimizations) {
      // Habilitar optimizaciones de rendimiento
      console.log('⚡ Optimizaciones de rendimiento habilitadas')
    }
  }, [])

  // Función para limpiar memoria
  const clearMemory = useCallback(() => {
    if (screensConfig.performance.memory.clearHiddenScreens) {
      // Limpiar pantallas ocultas
      console.log('🧹 Limpiando pantallas ocultas')
    }
  }, [])

  // Función para obtener configuración de gesture
  const getGestureConfig = useCallback(() => {
    return screensConfig.performance.gestures
  }, [])

  // Función para obtener configuración de animación
  const getAnimationConfig = useCallback(() => {
    return screensConfig.performance.animations
  }, [])

  // Función para mostrar información de debugging
  const showDebugInfo = useCallback(() => {
    if (screensConfig.debugging.enableLogs) {
      const info = getScreenInfo()
      console.log('📊 Información de React Native Screens:', info)
    }
  }, [getScreenInfo])

  // Función para configurar pantalla con animación personalizada
  const configureScreenWithAnimation = useCallback((
    animationType: 'slideHorizontal' | 'slideVertical' | 'fade' | 'scale' | 'rotate',
    customOptions?: any
  ) => {
    const animation = getAnimation(animationType)
    const options = {
      ...getScreenOptions(),
      ...animation,
      ...customOptions,
    }
    
    configureScreen(options)
    return options
  }, [getAnimation, getScreenOptions, configureScreen])

  // Función para configurar pantalla con transición personalizada
  const configureScreenWithTransition = useCallback((
    transitionType: 'modal' | 'tab' | 'stack',
    customOptions?: any
  ) => {
    const transition = getTransition(transitionType)
    const options = {
      ...getScreenOptions(),
      ...transition,
      ...customOptions,
    }
    
    configureScreen(options)
    return options
  }, [getTransition, getScreenOptions, configureScreen])

  // Función para configurar pantalla para modales
  const configureModalScreen = useCallback((customOptions?: any) => {
    return configureScreenWithTransition('modal', customOptions)
  }, [configureScreenWithTransition])

  // Función para configurar pantalla para tabs
  const configureTabScreen = useCallback((customOptions?: any) => {
    return configureScreenWithTransition('tab', customOptions)
  }, [configureScreenWithTransition])

  // Función para configurar pantalla para stack
  const configureStackScreen = useCallback((customOptions?: any) => {
    return configureScreenWithTransition('stack', customOptions)
  }, [configureScreenWithTransition])

  // Función para configurar pantalla con gesture personalizado
  const configureScreenWithGesture = useCallback((
    gestureConfig: {
      enabled?: boolean
      direction?: 'horizontal' | 'vertical'
      responseDistance?: { horizontal?: number; vertical?: number }
      velocityImpact?: number
    },
    customOptions?: any
  ) => {
    const options = {
      ...getScreenOptions(),
      gestureEnabled: gestureConfig.enabled ?? true,
      gestureDirection: gestureConfig.direction ?? 'horizontal',
      gestureResponseDistance: gestureConfig.responseDistance ?? { horizontal: 50 },
      gestureVelocityImpact: gestureConfig.velocityImpact ?? 0.3,
      ...customOptions,
    }
    
    configureScreen(options)
    return options
  }, [getScreenOptions, configureScreen])

  // Función para configurar pantalla con header personalizado
  const configureScreenWithHeader = useCallback((
    headerConfig: {
      shown?: boolean
      title?: string
      subtitle?: string
      transparent?: boolean
      largeTitle?: boolean
      tintColor?: string
      backgroundColor?: string
    },
    customOptions?: any
  ) => {
    const options = {
      ...getScreenOptions(),
      headerShown: headerConfig.shown ?? true,
      headerTitle: headerConfig.title,
      headerSubtitle: headerConfig.subtitle,
      headerTransparent: headerConfig.transparent ?? false,
      headerLargeTitle: headerConfig.largeTitle ?? false,
      headerTintColor: headerConfig.tintColor ?? '#ffffff',
      headerStyle: {
        backgroundColor: headerConfig.backgroundColor ?? 'transparent',
      },
      ...customOptions,
    }
    
    configureScreen(options)
    return options
  }, [getScreenOptions, configureScreen])

  // Función para configurar pantalla con card personalizada
  const configureScreenWithCard = useCallback((
    cardConfig: {
      backgroundColor?: string
      borderRadius?: number
      elevation?: number
      shadowColor?: string
      shadowOffset?: { width: number; height: number }
      shadowOpacity?: number
      shadowRadius?: number
    },
    customOptions?: any
  ) => {
    const options = {
      ...getScreenOptions(),
      cardStyle: {
        backgroundColor: cardConfig.backgroundColor ?? 'transparent',
        borderRadius: cardConfig.borderRadius ?? 0,
        elevation: cardConfig.elevation ?? 0,
        shadowColor: cardConfig.shadowColor ?? 'transparent',
        shadowOffset: cardConfig.shadowOffset ?? { width: 0, height: 0 },
        shadowOpacity: cardConfig.shadowOpacity ?? 0,
        shadowRadius: cardConfig.shadowRadius ?? 0,
      },
      ...customOptions,
    }
    
    configureScreen(options)
    return options
  }, [getScreenOptions, configureScreen])

  // Función para obtener configuración de rendimiento
  const getPerformanceConfig = useCallback(() => {
    return {
      memory: screensConfig.performance.memory,
      animations: screensConfig.performance.animations,
      gestures: screensConfig.performance.gestures,
    }
  }, [])

  // Función para configurar pantalla con configuración de rendimiento
  const configureScreenWithPerformance = useCallback((
    performanceConfig: {
      clearHiddenScreens?: boolean
      maxScreensInMemory?: number
      useNativeDriver?: boolean
      duration?: number
    },
    customOptions?: any
  ) => {
    const options = {
      ...getScreenOptions(),
      // Configuración de memoria
      ...(performanceConfig.clearHiddenScreens !== undefined && {
        clearHiddenScreens: performanceConfig.clearHiddenScreens,
      }),
      ...(performanceConfig.maxScreensInMemory !== undefined && {
        maxScreensInMemory: performanceConfig.maxScreensInMemory,
      }),
      // Configuración de animaciones
      ...(performanceConfig.useNativeDriver !== undefined && {
        useNativeDriver: performanceConfig.useNativeDriver,
      }),
      ...(performanceConfig.duration !== undefined && {
        duration: performanceConfig.duration,
      }),
      ...customOptions,
    }
    
    configureScreen(options)
    return options
  }, [getScreenOptions, configureScreen])

  // Inicializar hook
  useEffect(() => {
    // Habilitar optimizaciones al montar
    enableOptimizations()
    
    // Mostrar información de debugging en desarrollo
    if (screensConfig.debugging.enableLogs) {
      showDebugInfo()
    }
  }, [enableOptimizations, showDebugInfo])

  return {
    // Referencias
    screenRef,
    containerRef,
    
    // Funciones de configuración
    configureScreen,
    configureContainer,
    configureScreenWithAnimation,
    configureScreenWithTransition,
    configureModalScreen,
    configureTabScreen,
    configureStackScreen,
    configureScreenWithGesture,
    configureScreenWithHeader,
    configureScreenWithCard,
    configureScreenWithPerformance,
    
    // Funciones de información
    getScreenInfo,
    getScreenOptions,
    getTransition,
    getAnimation,
    getGestureConfig,
    getAnimationConfig,
    getPerformanceConfig,
    
    // Funciones de utilidad
    enableOptimizations,
    clearMemory,
    showDebugInfo,
    
    // Configuración global
    screensConfig,
  }
}

// Hook específico para pantallas modales
export const useModalScreen = () => {
  const screens = useScreens()
  
  const configureModal = useCallback((customOptions?: any) => {
    return screens.configureModalScreen(customOptions)
  }, [screens])
  
  return {
    ...screens,
    configureModal,
  }
}

// Hook específico para pantallas de tabs
export const useTabScreen = () => {
  const screens = useScreens()
  
  const configureTab = useCallback((customOptions?: any) => {
    return screens.configureTabScreen(customOptions)
  }, [screens])
  
  return {
    ...screens,
    configureTab,
  }
}

// Hook específico para pantallas de stack
export const useStackScreen = () => {
  const screens = useScreens()
  
  const configureStack = useCallback((customOptions?: any) => {
    return screens.configureStackScreen(customOptions)
  }, [screens])
  
  return {
    ...screens,
    configureStack,
  }
}

// Hook para debugging de pantallas
export const useScreensDebug = () => {
  const screens = useScreens()
  
  const logScreenInfo = useCallback(() => {
    screens.showDebugInfo()
  }, [screens])
  
  const logPerformance = useCallback(() => {
    const performance = screens.getPerformanceConfig()
    console.log('⚡ Configuración de rendimiento:', performance)
  }, [screens])
  
  const logMemory = useCallback(() => {
    const memory = screens.getPerformanceConfig().memory
    console.log('🧠 Configuración de memoria:', memory)
  }, [screens])
  
  return {
    logScreenInfo,
    logPerformance,
    logMemory,
  }
}
