import { Platform } from 'react-native'

// Configuración de navegación para React Navigation
export const navigationConfig = {
  // Configuración general del stack
  stack: {
    screenOptions: {
      // Animaciones
      animation: Platform.OS === 'ios' ? 'default' : 'slide_from_right',
      animationDuration: 300,
      
      // Gestos
      gestureEnabled: true,
      gestureDirection: 'horizontal',
      
      // Headers
      headerShown: true,
      headerStyle: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
      },
      headerTintColor: '#ffffff',
      headerTitleStyle: {
        fontWeight: '600',
        fontSize: 18,
      },
      headerShadowVisible: false,
      headerBlurEffect: 'light',
      headerBackTitleVisible: false,
      headerLargeTitle: false,
      
      // Contenido
      contentStyle: {
        backgroundColor: 'transparent',
      },
    },
  },
  
  // Configuración de tabs
  tabs: {
    screenOptions: {
      headerShown: false,
      tabBarStyle: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderTopColor: 'rgba(255, 255, 255, 0.2)',
        borderTopWidth: 1,
        paddingBottom: 5,
        paddingTop: 5,
        height: 60,
      },
      tabBarActiveTintColor: '#00d2d3',
      tabBarInactiveTintColor: 'rgba(255, 255, 255, 0.6)',
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: '500',
      },
    },
  },
  
  // Configuración de modal
  modal: {
    screenOptions: {
      presentation: 'modal',
      animation: 'slide_from_bottom',
      gestureEnabled: true,
      gestureDirection: 'vertical',
    },
  },
  
  // Configuración de transiciones personalizadas
  transitions: {
    default: {
      duration: 300,
      easing: 'ease-in-out',
    },
    fast: {
      duration: 200,
      easing: 'ease-out',
    },
    slow: {
      duration: 500,
      easing: 'ease-in-out',
    },
  },
  
  // Configuración de rutas
  routes: {
    // Rutas principales
    main: {
      name: 'Main',
      options: {
        headerShown: false,
      },
    },
    
    // Rutas de configuración
    settings: {
      name: 'Settings',
      options: {
        title: 'Configuración',
        presentation: 'modal',
      },
    },
    
    // Rutas de información
    iconGallery: {
      name: 'IconGallery',
      options: {
        title: 'Galería de Iconos',
      },
    },
    
    // Rutas de datos
    electricityDetails: {
      name: 'ElectricityDetails',
      options: ({ route }: any) => ({
        title: `Detalles - ${route.params?.region || 'Región'}`,
      }),
    },
    
    priceHistory: {
      name: 'PriceHistory',
      options: ({ route }: any) => ({
        title: `Historial - ${route.params?.days || 7} días`,
      }),
    },
  },
}

// Configuración de navegación específica por plataforma
export const platformNavigationConfig = {
  ios: {
    stack: {
      ...navigationConfig.stack,
      screenOptions: {
        ...navigationConfig.stack.screenOptions,
        animation: 'default',
        headerBlurEffect: 'light',
      },
    },
  },
  android: {
    stack: {
      ...navigationConfig.stack,
      screenOptions: {
        ...navigationConfig.stack.screenOptions,
        animation: 'slide_from_right',
        headerBlurEffect: undefined,
      },
    },
  },
}

// Configuración de navegación para desarrollo
export const developmentNavigationConfig = {
  ...navigationConfig,
  stack: {
    ...navigationConfig.stack,
    screenOptions: {
      ...navigationConfig.stack.screenOptions,
      // Configuraciones adicionales para desarrollo
      headerShown: __DEV__ ? true : false, // Mostrar headers en desarrollo
    },
  },
}
