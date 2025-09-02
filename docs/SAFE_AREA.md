# React Native Safe Area Context - Manejo de Áreas Seguras

## 📋 Índice
1. [Instalación y Configuración](#instalación-y-configuración)
2. [Configuración Básica](#configuración-básica)
3. [Configuración Avanzada](#configuración-avanzada)
4. [Hooks Personalizados](#hooks-personalizados)
5. [Configuración por Plataforma](#configuración-por-plataforma)
6. [Estilos Responsivos](#estilos-responsivos)
7. [Tipos de Pantalla](#tipos-de-pantalla)
8. [Debugging](#debugging)
9. [Troubleshooting](#troubleshooting)

## 🚀 Instalación y Configuración

### Dependencias Instaladas
```bash
npm install react-native-safe-area-context
```

### Configuración Base
```typescript
// App.tsx
import { SafeAreaProvider } from 'react-native-safe-area-context'

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  )
}
```

## ⚙️ Configuración Básica

### Habilitar Safe Area Provider
```typescript
// App.tsx
import { SafeAreaProvider } from 'react-native-safe-area-context'

function AppContent() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <RootNavigator />
      </View>
    </SafeAreaProvider>
  )
}
```

### Usar SafeAreaView
```typescript
import { SafeAreaView } from 'react-native-safe-area-context'

const MyScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text>Contenido seguro</Text>
    </SafeAreaView>
  )
}
```

## 🔧 Configuración Avanzada

### Configuración Completa
```typescript
// src/config/safeAreaConfig.ts
export const safeAreaConfig = {
  // Configuración específica por plataforma
  platform: {
    ios: {
      safeAreaInsets: {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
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
      safeAreaInsets: {
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      },
      versionSpecific: {
        api21: {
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
    safeAreaView: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    mainContent: {
      flex: 1,
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    header: {
      paddingTop: 0,
      paddingBottom: 8,
    },
    modal: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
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
```

## 🎣 Hooks Personalizados

### useSafeArea Hook
```typescript
import { useSafeArea } from '../hooks/useSafeArea'

const MyComponent = () => {
  const safeArea = useSafeArea()
  
  const containerStyles = safeArea.getContainerStyles('main', 'light', {
    backgroundColor: '#667eea',
  })
  
  return <View style={containerStyles}>Contenido</View>
}
```

### Hooks Específicos
```typescript
// Hook para pantallas principales
export const useMainScreenSafeArea = () => {
  const safeArea = useSafeArea()
  
  const getMainScreenStyles = (theme: 'light' | 'dark' = 'light', customStyles?: any) => {
    return safeArea.getContainerStyles('main', theme, customStyles)
  }
  
  return { ...safeArea, getMainScreenStyles }
}

// Hook para modales
export const useModalSafeArea = () => {
  const safeArea = useSafeArea()
  
  const getModalStyles = (theme: 'light' | 'dark' = 'light', customStyles?: any) => {
    return safeArea.getModalStyles(theme, customStyles)
  }
  
  return { ...safeArea, getModalStyles }
}

// Hook para tabs
export const useTabsSafeArea = () => {
  const safeArea = useSafeArea()
  
  const getTabsStyles = (theme: 'light' | 'dark' = 'light', customStyles?: any) => {
    return safeArea.getTabsStyles(theme, customStyles)
  }
  
  return { ...safeArea, getTabsStyles }
}

// Hook para headers
export const useHeaderSafeArea = () => {
  const safeArea = useSafeArea()
  
  const getHeaderStyles = (theme: 'light' | 'dark' = 'light', customStyles?: any) => {
    return safeArea.getHeaderStyles(theme, customStyles)
  }
  
  return { ...safeArea, getHeaderStyles }
}
```

## 📱 Configuración por Plataforma

### iOS
```typescript
const iosConfig = {
  // iPhone con notch
  iPhoneWithNotch: {
    top: 44,
    bottom: 34,
    left: 0,
    right: 0,
  },
  
  // iPhone sin notch
  iPhoneWithoutNotch: {
    top: 20,
    bottom: 0,
    left: 0,
    right: 0,
  },
  
  // iPad
  iPad: {
    top: 20,
    bottom: 20,
    left: 0,
    right: 0,
  },
}
```

### Android
```typescript
const androidConfig = {
  // Android API 21+
  api21: {
    top: 24,
    bottom: 0,
    left: 0,
    right: 0,
  },
  
  // Android API 23+
  api23: {
    top: 24,
    bottom: 0,
    left: 0,
    right: 0,
  },
  
  // Android API 28+
  api28: {
    top: 24,
    bottom: 0,
    left: 0,
    right: 0,
  },
  
  // Android API 30+
  api30: {
    top: 24,
    bottom: 0,
    left: 0,
    right: 0,
  },
}
```

### Detección Automática
```typescript
const getPlatformSafeAreaConfig = () => {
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
    return {
      top: 24,
      bottom: 0,
      left: 0,
      right: 0,
    }
  }
  
  return {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
  }
}
```

## 📐 Estilos Responsivos

### Espaciado Responsivo
```typescript
const getResponsiveSpacing = (size: keyof typeof safeAreaConfig.spacing) => {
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
```

### Bordes Redondeados Responsivos
```typescript
const getResponsiveBorderRadius = (size: keyof typeof safeAreaConfig.borderRadius) => {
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
```

### Padding y Márgenes Responsivos
```typescript
const getResponsivePadding = () => {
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
}
```

## 📱 Tipos de Pantalla

### Pantalla Principal
```typescript
const getMainScreenStyles = (theme: 'light' | 'dark' = 'light', customStyles?: any) => {
  const safeArea = getScreenSafeArea('main')
  const themeStyles = getStyles(theme)
  
  return {
    flex: 1,
    backgroundColor: themeStyles.container.backgroundColor,
    paddingTop: safeArea.paddingTop,
    paddingBottom: safeArea.paddingBottom,
    paddingHorizontal: safeArea.paddingHorizontal,
    ...customStyles,
  }
}
```

### Modal
```typescript
const getModalStyles = (theme: 'light' | 'dark' = 'light', customStyles?: any) => {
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
}
```

### Tabs
```typescript
const getTabsStyles = (theme: 'light' | 'dark' = 'light', customStyles?: any) => {
  const safeArea = getScreenSafeArea('tabs')
  const themeStyles = getStyles(theme)
  
  return {
    backgroundColor: themeStyles.tabs.backgroundColor,
    paddingTop: safeArea.paddingTop,
    paddingBottom: safeArea.paddingBottom,
    paddingHorizontal: safeArea.paddingHorizontal,
    ...customStyles,
  }
}
```

### Header
```typescript
const getHeaderStyles = (theme: 'light' | 'dark' = 'light', customStyles?: any) => {
  const safeArea = getScreenSafeArea('header')
  const themeStyles = getStyles(theme)
  
  return {
    backgroundColor: themeStyles.header.backgroundColor,
    paddingTop: safeArea.paddingTop,
    paddingBottom: safeArea.paddingBottom,
    paddingHorizontal: safeArea.paddingHorizontal,
    ...customStyles,
  }
}
```

## 🐛 Debugging

### Información de Debugging
```typescript
const useSafeAreaDebug = () => {
  const safeArea = useSafeArea()
  
  const logDebugInfo = () => {
    const debugInfo = safeArea.getDebugInfo()
    console.log('🛡️ Safe Area Debug Info:', debugInfo)
  }
  
  const logInsets = () => {
    console.log('📏 Safe Area Insets:', safeArea.insets)
  }
  
  const logDeviceInfo = () => {
    console.log('📱 Device Info:', safeArea.deviceInfo)
  }
  
  return { logDebugInfo, logInsets, logDeviceInfo }
}
```

### Información del Dispositivo
```typescript
const deviceInfo = {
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
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Safe Area no funciona
```typescript
// Verificar que SafeAreaProvider envuelve la aplicación
import { SafeAreaProvider } from 'react-native-safe-area-context'

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  )
}
```

#### 2. Insets no se actualizan
```typescript
// Usar useSafeAreaInsets para obtener insets actualizados
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const MyComponent = () => {
  const insets = useSafeAreaInsets()
  
  return (
    <View style={{
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    }}>
      <Text>Contenido</Text>
    </View>
  )
}
```

#### 3. Estilos no se aplican correctamente
```typescript
// Verificar configuración de estilos
const styles = safeArea.getContainerStyles('main', 'light', {
  backgroundColor: '#667eea',
  paddingHorizontal: 16,
})

console.log('Estilos aplicados:', styles)
```

#### 4. Problemas en diferentes dispositivos
```typescript
// Usar detección automática de dispositivos
const deviceInfo = safeArea.deviceInfo

if (deviceInfo.isIPhoneWithNotch) {
  // Configuración específica para iPhone con notch
} else if (deviceInfo.isIPad) {
  // Configuración específica para iPad
} else if (deviceInfo.isAndroid) {
  // Configuración específica para Android
}
```

### Debugging Avanzado
```typescript
// Función para debugging completo
const debugSafeArea = () => {
  const safeArea = useSafeArea()
  
  // Información del dispositivo
  const deviceInfo = safeArea.deviceInfo
  console.log('📱 Dispositivo:', deviceInfo)
  
  // Insets actuales
  const insets = safeArea.insets
  console.log('📏 Insets:', insets)
  
  // Configuración de plataforma
  const platformConfig = safeArea.platformConfig
  console.log('⚙️ Configuración de plataforma:', platformConfig)
  
  // Estilos aplicados
  const styles = safeArea.getContainerStyles('main', 'light')
  console.log('🎨 Estilos:', styles)
}
```

## 📚 Recursos Adicionales

### Documentación Oficial
- [React Native Safe Area Context Docs](https://github.com/th3rdwave/react-native-safe-area-context)
- [iOS Safe Area](https://developer.apple.com/design/human-interface-guidelines/ios/visual-design/adaptivity-and-layout/)
- [Android System Bars](https://developer.android.com/training/system-ui)

### Ejemplos de Uso
- Ver `src/config/safeAreaConfig.ts`
- Ver `src/hooks/useSafeArea.ts`
- Ver `src/components/SafeAreaExample.tsx`

### Configuración
- Ver `App.tsx` para inicialización
- Ver `src/config/safeAreaConfig.ts` para configuración completa

## 🎨 Personalización Avanzada

### Integración con React Navigation
```typescript
import { SafeAreaView } from 'react-native-safe-area-context'
import { useSafeArea } from '../hooks/useSafeArea'

const ScreenWithSafeArea = () => {
  const safeArea = useSafeArea()
  
  return (
    <SafeAreaView style={safeArea.getContainerStyles('main', 'light')}>
      <View style={safeArea.getContentStyles('main', 'light')}>
        <Text>Contenido de la pantalla</Text>
      </View>
    </SafeAreaView>
  )
}
```

### Integración con React Native Paper
```typescript
import { useSafeArea } from '../hooks/useSafeArea'
import { useTheme } from 'react-native-paper'

const ScreenWithPaper = () => {
  const safeArea = useSafeArea()
  const theme = useTheme()
  
  const containerStyles = safeArea.getContainerStyles('main', theme.dark ? 'dark' : 'light', {
    backgroundColor: theme.colors.background,
  })
  
  return <View style={containerStyles}>Contenido</View>
}
```

### Integración con NativeWind
```typescript
import { useSafeArea } from '../hooks/useSafeArea'

const ScreenWithNativeWind = () => {
  const safeArea = useSafeArea()
  
  return (
    <View 
      style={safeArea.getContainerStyles('main', 'light')}
      className="flex-1 p-4"
    >
      <Text className="text-white text-lg">Contenido con NativeWind</Text>
    </View>
  )
}
```

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración de Safe Area Context.
