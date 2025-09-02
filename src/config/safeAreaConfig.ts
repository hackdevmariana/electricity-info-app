import { Platform, Dimensions } from 'react-native'
import { SafeAreaProvider, SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

// Configuración de Safe Area Context
export const safeAreaConfig = {
  // Configuración específica por plataforma
  platform: {
    ios: {
      // Configuración específica para iOS
      safeAreaInsets: {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
      // Configuración para diferentes dispositivos iOS
      deviceSpecific: {
        iPhone: {
          notch: {
            top: 44,
            bottom: 34,
          },
          homeIndicator: {
            bottom: 34,
          },
        },
        iPad: {
          top: 20,
          bottom: 20,
        },
      },
    },
    android: {
      // Configuración específica para Android
      safeAreaInsets: {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
      // Configuración para diferentes versiones de Android
      versionSpecific: {
        api21: {
          top: 24,
          bottom: 0,
        },
        api23: {
          top: 24,
          bottom: 0,
        },
        api28: {
          top: 24,
          bottom: 0,
        },
        api30: {
          top: 24,
          bottom: 0,
        },
      },
    },
  },

  // Configuración de estilos por defecto
  defaultStyles: {
    // Estilo por defecto para SafeAreaView
    safeAreaView: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    
    // Estilo para contenido principal
    mainContent: {
      flex: 1,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    
    // Estilo para headers
    header: {
      paddingTop: 0,
      paddingBottom: 8,
    },
    
    // Estilo para contenido de pantalla
    screenContent: {
      flex: 1,
      paddingHorizontal: 16,
    },
    
    // Estilo para modales
    modal: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    
    // Estilo para tabs
    tabs: {
      paddingBottom: 0,
    },
  },

  // Configuración de colores por tema
  themeColors: {
    light: {
      background: '#667eea',
      surface: 'rgba(255, 255, 255, 0.1)',
      text: '#ffffff',
      border: 'rgba(255, 255, 255, 0.2)',
    },
    dark: {
      background: '#1a1a1a',
      surface: 'rgba(255, 255, 255, 0.05)',
      text: '#ffffff',
      border: 'rgba(255, 255, 255, 0.1)',
    },
  },

  // Configuración de breakpoints
  breakpoints: {
    small: 375,
    medium: 414,
    large: 768,
    xlarge: 1024,
  },

  // Configuración de espaciado
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Configuración de bordes redondeados
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
  },
}

// Función para obtener configuración específica por plataforma
export const getPlatformSafeAreaConfig = () => {
  const { width, height } = Dimensions.get('window')
  
  if (Platform.OS === 'ios') {
    // Detectar si es iPhone con notch
    const isIPhoneWithNotch = width >= 375 && height >= 812
    
    if (isIPhoneWithNotch) {
      return {
        top: 44,
        bottom: 34,
        left: 0,
        right: 0,
      }
    }
    
    // Detectar si es iPad
    const isIPad = width >= 768
    
    if (isIPad) {
      return {
        top: 20,
        bottom: 20,
        left: 0,
        right: 0,
      }
    }
    
    // iPhone sin notch
    return {
      top: 20,
      bottom: 0,
      left: 0,
      right: 0,
    }
  }
  
  if (Platform.OS === 'android') {
    // Configuración para Android
    return {
      top: 24,
      bottom: 0,
      left: 0,
      right: 0,
    }
  }
  
  // Configuración por defecto
  return {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  }
}

// Función para obtener estilos de SafeAreaView
export const getSafeAreaStyles = (theme: 'light' | 'dark' = 'light') => {
  const colors = safeAreaConfig.themeColors[theme]
  
  return {
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      flex: 1,
      backgroundColor: colors.background,
      paddingHorizontal: safeAreaConfig.spacing.md,
    },
    header: {
      backgroundColor: colors.background,
      paddingTop: safeAreaConfig.spacing.md,
      paddingBottom: safeAreaConfig.spacing.sm,
    },
    modal: {
      flex: 1,
      backgroundColor: colors.background,
    },
    tabs: {
      backgroundColor: colors.background,
      paddingBottom: safeAreaConfig.spacing.sm,
    },
  }
}

// Función para obtener configuración de espaciado responsivo
export const getResponsiveSpacing = (size: keyof typeof safeAreaConfig.spacing) => {
  const { width } = Dimensions.get('window')
  const baseSpacing = safeAreaConfig.spacing[size]
  
  if (width >= safeAreaConfig.breakpoints.large) {
    return baseSpacing * 1.5
  }
  
  if (width >= safeAreaConfig.breakpoints.medium) {
    return baseSpacing * 1.25
  }
  
  return baseSpacing
}

// Función para obtener configuración de bordes redondeados responsivos
export const getResponsiveBorderRadius = (size: keyof typeof safeAreaConfig.borderRadius) => {
  const { width } = Dimensions.get('window')
  const baseRadius = safeAreaConfig.borderRadius[size]
  
  if (width >= safeAreaConfig.breakpoints.large) {
    return baseRadius * 1.5
  }
  
  if (width >= safeAreaConfig.breakpoints.medium) {
    return baseRadius * 1.25
  }
  
  return baseRadius
}

// Función para inicializar Safe Area Context
export const initializeSafeArea = () => {
  console.log('🛡️ Safe Area Context inicializado')
  console.log('📱 Plataforma:', Platform.OS)
  console.log('📏 Dimensiones:', Dimensions.get('window'))
  
  const config = getPlatformSafeAreaConfig()
  console.log('⚙️ Configuración de Safe Area:', config)
}

// Exportar componentes de react-native-safe-area-context
export { SafeAreaProvider, SafeAreaView, useSafeAreaInsets }

export default safeAreaConfig
