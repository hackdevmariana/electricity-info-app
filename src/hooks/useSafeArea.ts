import { useCallback, useMemo } from 'react'
import { Platform, Dimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { 
  safeAreaConfig, 
  getPlatformSafeAreaConfig, 
  getSafeAreaStyles, 
  getResponsiveSpacing, 
  getResponsiveBorderRadius 
} from '../config/safeAreaConfig'
import { SafeAreaConfig } from '../types/safe-area'

// Hook personalizado para Safe Area Context
export const useSafeArea = () => {
  const insets = useSafeAreaInsets()
  const { width, height } = Dimensions.get('window')

  // Obtener configuración específica por plataforma
  const platformConfig = useMemo(() => {
    return getPlatformSafeAreaConfig()
  }, [])

  // Obtener estilos de Safe Area
  const getStyles = useCallback((theme: 'light' | 'dark' = 'light') => {
    return getSafeAreaStyles(theme)
  }, [])

  // Obtener espaciado responsivo
  const getSpacing = useCallback((size: keyof typeof safeAreaConfig.spacing) => {
    return getResponsiveSpacing(size)
  }, [])

  // Obtener bordes redondeados responsivos
  const getBorderRadius = useCallback((size: keyof typeof safeAreaConfig.borderRadius) => {
    return getResponsiveBorderRadius(size)
  }, [])

  // Obtener información del dispositivo
  const deviceInfo = useMemo(() => {
    return {
      platform: Platform.OS,
      width,
      height,
      isIPhoneWithNotch: Platform.OS === 'ios' && width >= 375 && height >= 812,
      isIPad: Platform.OS === 'ios' && width >= 768,
      isAndroid: Platform.OS === 'android',
      isSmallScreen: width < safeAreaConfig.breakpoints.small,
      isMediumScreen: width >= safeAreaConfig.breakpoints.small && width < safeAreaConfig.breakpoints.medium,
      isLargeScreen: width >= safeAreaConfig.breakpoints.medium && width < safeAreaConfig.breakpoints.large,
      isXLargeScreen: width >= safeAreaConfig.breakpoints.large,
    }
  }, [width, height])

  // Obtener configuración de Safe Area para diferentes tipos de pantalla
  const getScreenSafeArea = useCallback((screenType: 'main' | 'modal' | 'tabs' | 'header' = 'main'): SafeAreaConfig => {
    const baseInsets = {
      top: insets.top,
      bottom: insets.bottom,
      left: insets.left,
      right: insets.right,
    }

    switch (screenType) {
      case 'main':
        return {
          ...baseInsets,
          paddingTop: insets.top + safeAreaConfig.spacing.md,
          paddingBottom: insets.bottom + safeAreaConfig.spacing.md,
          paddingHorizontal: safeAreaConfig.spacing.md,
        }
      case 'modal':
        return {
          ...baseInsets,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingHorizontal: safeAreaConfig.spacing.lg,
        }
      case 'tabs':
        return {
          ...baseInsets,
          paddingTop: insets.top + safeAreaConfig.spacing.sm,
          paddingBottom: insets.bottom + safeAreaConfig.spacing.sm,
          paddingHorizontal: safeAreaConfig.spacing.md,
        }
      case 'header':
        return {
          ...baseInsets,
          paddingTop: insets.top,
          paddingBottom: safeAreaConfig.spacing.sm,
          paddingHorizontal: safeAreaConfig.spacing.md,
        }
      default:
        return baseInsets
    }
  }, [insets])

  // Obtener estilos de contenedor con Safe Area
  const getContainerStyles = useCallback((
    screenType: 'main' | 'modal' | 'tabs' | 'header' = 'main',
    theme: 'light' | 'dark' = 'light',
    customStyles?: any
  ) => {
    const safeArea = getScreenSafeArea(screenType)
    const themeStyles = getStyles(theme)
    
    return {
      flex: 1,
      backgroundColor: themeStyles.container.backgroundColor,
      paddingTop: safeArea.paddingTop,
      paddingBottom: safeArea.paddingBottom,
      paddingHorizontal: safeArea.paddingHorizontal,
      ...customStyles,
    }
  }, [getScreenSafeArea, getStyles])

  // Obtener estilos de contenido con Safe Area
  const getContentStyles = useCallback((
    screenType: 'main' | 'modal' | 'tabs' | 'header' = 'main',
    theme: 'light' | 'dark' = 'light',
    customStyles?: any
  ) => {
    const safeArea = getScreenSafeArea(screenType)
    const themeStyles = getStyles(theme)
    
    return {
      flex: 1,
      backgroundColor: themeStyles.content.backgroundColor,
      paddingTop: safeArea.paddingTop,
      paddingBottom: safeArea.paddingBottom,
      paddingHorizontal: safeArea.paddingHorizontal,
      ...customStyles,
    }
  }, [getScreenSafeArea, getStyles])

  // Obtener estilos de header con Safe Area
  const getHeaderStyles = useCallback((
    theme: 'light' | 'dark' = 'light',
    customStyles?: any
  ) => {
    const safeArea = getScreenSafeArea('header')
    const themeStyles = getStyles(theme)
    
    return {
      backgroundColor: themeStyles.header.backgroundColor,
      paddingTop: safeArea.paddingTop,
      paddingBottom: safeArea.paddingBottom,
      paddingHorizontal: safeArea.paddingHorizontal,
      ...customStyles,
    }
  }, [getScreenSafeArea, getStyles])

  // Obtener estilos de modal con Safe Area
  const getModalStyles = useCallback((
    theme: 'light' | 'dark' = 'light',
    customStyles?: any
  ) => {
    const safeArea = getScreenSafeArea('modal')
    const themeStyles = getStyles(theme)
    
    return {
      flex: 1,
      backgroundColor: themeStyles.modal.backgroundColor,
      paddingTop: safeArea.paddingTop,
      paddingBottom: safeArea.paddingBottom,
      paddingHorizontal: safeArea.paddingHorizontal,
      ...customStyles,
    }
  }, [getScreenSafeArea, getStyles])

  // Obtener estilos de tabs con Safe Area
  const getTabsStyles = useCallback((
    theme: 'light' | 'dark' = 'light',
    customStyles?: any
  ) => {
    const safeArea = getScreenSafeArea('tabs')
    const themeStyles = getStyles(theme)
    
    return {
      backgroundColor: themeStyles.tabs.backgroundColor,
      paddingTop: safeArea.paddingTop,
      paddingBottom: safeArea.paddingBottom,
      paddingHorizontal: safeArea.paddingHorizontal,
      ...customStyles,
    }
  }, [getScreenSafeArea, getStyles])

  // Obtener configuración de espaciado para diferentes tamaños de pantalla
  const getResponsivePadding = useCallback(() => {
    if (deviceInfo.isXLargeScreen) {
      return {
        horizontal: safeAreaConfig.spacing.xl,
        vertical: safeAreaConfig.spacing.lg,
      }
    }
    
    if (deviceInfo.isLargeScreen) {
      return {
        horizontal: safeAreaConfig.spacing.lg,
        vertical: safeAreaConfig.spacing.md,
      }
    }
    
    if (deviceInfo.isMediumScreen) {
      return {
        horizontal: safeAreaConfig.spacing.md,
        vertical: safeAreaConfig.spacing.sm,
      }
    }
    
    return {
      horizontal: safeAreaConfig.spacing.sm,
      vertical: safeAreaConfig.spacing.xs,
    }
  }, [deviceInfo])

  // Obtener configuración de márgenes para diferentes tamaños de pantalla
  const getResponsiveMargins = useCallback(() => {
    if (deviceInfo.isXLargeScreen) {
      return {
        horizontal: safeAreaConfig.spacing.xxl,
        vertical: safeAreaConfig.spacing.xl,
      }
    }
    
    if (deviceInfo.isLargeScreen) {
      return {
        horizontal: safeAreaConfig.spacing.xl,
        vertical: safeAreaConfig.spacing.lg,
      }
    }
    
    if (deviceInfo.isMediumScreen) {
      return {
        horizontal: safeAreaConfig.spacing.lg,
        vertical: safeAreaConfig.spacing.md,
      }
    }
    
    return {
      horizontal: safeAreaConfig.spacing.md,
      vertical: safeAreaConfig.spacing.sm,
    }
  }, [deviceInfo])

  // Obtener configuración de bordes redondeados para diferentes tamaños de pantalla
  const getResponsiveBorderRadiusConfig = useCallback(() => {
    if (deviceInfo.isXLargeScreen) {
      return {
        small: safeAreaConfig.borderRadius.lg,
        medium: safeAreaConfig.borderRadius.xl,
        large: safeAreaConfig.borderRadius.xxl,
      }
    }
    
    if (deviceInfo.isLargeScreen) {
      return {
        small: safeAreaConfig.borderRadius.md,
        medium: safeAreaConfig.borderRadius.lg,
        large: safeAreaConfig.borderRadius.xl,
      }
    }
    
    if (deviceInfo.isMediumScreen) {
      return {
        small: safeAreaConfig.borderRadius.sm,
        medium: safeAreaConfig.borderRadius.md,
        large: safeAreaConfig.borderRadius.lg,
      }
    }
    
    return {
      small: 2,
      medium: safeAreaConfig.borderRadius.sm,
      large: safeAreaConfig.borderRadius.md,
    }
  }, [deviceInfo])

  // Función para obtener información de debugging
  const getDebugInfo = useCallback(() => {
    return {
      insets,
      platformConfig,
      deviceInfo,
      safeAreaConfig: safeAreaConfig,
      responsivePadding: getResponsivePadding(),
      responsiveMargins: getResponsiveMargins(),
      responsiveBorderRadius: getResponsiveBorderRadiusConfig(),
    }
  }, [insets, platformConfig, deviceInfo, getResponsivePadding, getResponsiveMargins, getResponsiveBorderRadiusConfig])

  return {
    // Insets nativos
    insets,
    
    // Información del dispositivo
    deviceInfo,
    
    // Configuración de plataforma
    platformConfig,
    
    // Funciones de estilos
    getStyles,
    getSpacing,
    getBorderRadius,
    getScreenSafeArea,
    getContainerStyles,
    getContentStyles,
    getHeaderStyles,
    getModalStyles,
    getTabsStyles,
    
    // Funciones responsivas
    getResponsivePadding,
    getResponsiveMargins,
    getResponsiveBorderRadiusConfig,
    
    // Funciones de debugging
    getDebugInfo,
    
    // Configuración global
    safeAreaConfig,
  }
}

// Hook específico para pantallas principales
export const useMainScreenSafeArea = () => {
  const safeArea = useSafeArea()
  
  const getMainScreenStyles = useCallback((theme: 'light' | 'dark' = 'light', customStyles?: any) => {
    return safeArea.getContainerStyles('main', theme, customStyles)
  }, [safeArea])
  
  return {
    ...safeArea,
    getMainScreenStyles,
  }
}

// Hook específico para modales
export const useModalSafeArea = () => {
  const safeArea = useSafeArea()
  
  const getModalStyles = useCallback((theme: 'light' | 'dark' = 'light', customStyles?: any) => {
    return safeArea.getModalStyles(theme, customStyles)
  }, [safeArea])
  
  return {
    ...safeArea,
    getModalStyles,
  }
}

// Hook específico para tabs
export const useTabsSafeArea = () => {
  const safeArea = useSafeArea()
  
  const getTabsStyles = useCallback((theme: 'light' | 'dark' = 'light', customStyles?: any) => {
    return safeArea.getTabsStyles(theme, customStyles)
  }, [safeArea])
  
  return {
    ...safeArea,
    getTabsStyles,
  }
}

// Hook específico para headers
export const useHeaderSafeArea = () => {
  const safeArea = useSafeArea()
  
  const getHeaderStyles = useCallback((theme: 'light' | 'dark' = 'light', customStyles?: any) => {
    return safeArea.getHeaderStyles(theme, customStyles)
  }, [safeArea])
  
  return {
    ...safeArea,
    getHeaderStyles,
  }
}

// Hook para debugging de Safe Area
export const useSafeAreaDebug = () => {
  const safeArea = useSafeArea()
  
  const logDebugInfo = useCallback(() => {
    const debugInfo = safeArea.getDebugInfo()
    console.log('🛡️ Safe Area Debug Info:', debugInfo)
  }, [safeArea])
  
  const logInsets = useCallback(() => {
    console.log('📏 Safe Area Insets:', safeArea.insets)
  }, [safeArea])
  
  const logDeviceInfo = useCallback(() => {
    console.log('📱 Device Info:', safeArea.deviceInfo)
  }, [safeArea])
  
  return {
    logDebugInfo,
    logInsets,
    logDeviceInfo,
  }
}
