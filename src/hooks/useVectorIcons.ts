import { useMemo } from 'react'
import { Platform } from 'react-native'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons'
import Ionicons from 'react-native-vector-icons/Ionicons'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import Feather from 'react-native-vector-icons/Feather'
import AntDesign from 'react-native-vector-icons/AntDesign'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import Entypo from 'react-native-vector-icons/Entypo'
import Octicons from 'react-native-vector-icons/Octicons'

// Mapeo de iconos comunes para la aplicación
const ICON_MAPPING = {
  // Iconos de electricidad
  'flash': { type: 'Ionicons', name: 'flash' },
  'lightning': { type: 'MaterialIcons', name: 'flash-on' },
  'power': { type: 'MaterialIcons', name: 'power' },
  'battery': { type: 'Ionicons', name: 'battery-charging' },
  
  // Iconos de ubicación
  'location': { type: 'Ionicons', name: 'location' },
  'map-pin': { type: 'Feather', name: 'map-pin' },
  'place': { type: 'MaterialIcons', name: 'place' },
  
  // Iconos de naturaleza/energía verde
  'leaf': { type: 'Ionicons', name: 'leaf' },
  'tree': { type: 'FontAwesome5', name: 'tree' },
  'renewable': { type: 'MaterialCommunityIcons', name: 'leaf' },
  
  // Iconos de tiempo
  'time': { type: 'Ionicons', name: 'time' },
  'clock': { type: 'Feather', name: 'clock' },
  'schedule': { type: 'MaterialIcons', name: 'schedule' },
  
  // Iconos de actualización
  'refresh': { type: 'Ionicons', name: 'refresh' },
  'sync': { type: 'MaterialIcons', name: 'sync' },
  'reload': { type: 'FontAwesome', name: 'refresh' },
  
  // Iconos de configuración
  'settings': { type: 'Ionicons', name: 'settings' },
  'gear': { type: 'FontAwesome', name: 'gear' },
  'cog': { type: 'FontAwesome5', name: 'cog' },
  
  // Iconos de notificaciones
  'notifications': { type: 'Ionicons', name: 'notifications' },
  'bell': { type: 'FontAwesome', name: 'bell' },
  'alert': { type: 'MaterialIcons', name: 'notifications' },
  
  // Iconos de tema
  'moon': { type: 'Ionicons', name: 'moon' },
  'sun': { type: 'Ionicons', name: 'sunny' },
  'dark-mode': { type: 'MaterialIcons', name: 'dark-mode' },
  
  // Iconos de idioma
  'language': { type: 'Ionicons', name: 'language' },
  'translate': { type: 'MaterialIcons', name: 'translate' },
  'globe': { type: 'FontAwesome', name: 'globe' },
  
  // Iconos de información
  'info': { type: 'Ionicons', name: 'information-circle' },
  'help': { type: 'Ionicons', name: 'help-circle' },
  'warning': { type: 'Ionicons', name: 'warning' },
  
  // Iconos de navegación
  'arrow-back': { type: 'Ionicons', name: 'arrow-back' },
  'arrow-forward': { type: 'Ionicons', name: 'arrow-forward' },
  'chevron-right': { type: 'Ionicons', name: 'chevron-forward' },
  'chevron-left': { type: 'Ionicons', name: 'chevron-back' },
  
  // Iconos de acción
  'add': { type: 'Ionicons', name: 'add' },
  'remove': { type: 'Ionicons', name: 'remove' },
  'close': { type: 'Ionicons', name: 'close' },
  'check': { type: 'Ionicons', name: 'checkmark' },
  'edit': { type: 'Ionicons', name: 'create' },
  'delete': { type: 'Ionicons', name: 'trash' },
  
  // Iconos de estado
  'success': { type: 'MaterialIcons', name: 'check-circle' },
  'error': { type: 'MaterialIcons', name: 'error' },
  'loading': { type: 'MaterialIcons', name: 'hourglass-empty' },
  'arrowBack': { type: 'MaterialIcons', name: 'arrow-back' },
  'chart': { type: 'MaterialIcons', name: 'bar-chart' },
} as const

// Tipos para TypeScript
type IconType = keyof typeof ICON_MAPPING
type IconFamily = 
  | 'MaterialIcons' 
  | 'MaterialCommunityIcons' 
  | 'Ionicons' 
  | 'FontAwesome' 
  | 'FontAwesome5' 
  | 'Feather' 
  | 'AntDesign' 
  | 'EvilIcons' 
  | 'Entypo' 
  | 'Octicons'

interface IconConfig {
  type: IconFamily
  name: string
}

// Mapeo de familias de iconos a componentes
const ICON_FAMILIES = {
  MaterialIcons,
  MaterialCommunityIcons,
  Ionicons,
  FontAwesome,
  FontAwesome5,
  Feather,
  AntDesign,
  EvilIcons,
  Entypo,
  Octicons,
} as const

export const useVectorIcons = () => {
  const getIconComponent = useMemo(() => {
    return (iconName: IconType) => {
      const iconConfig = ICON_MAPPING[iconName]
      if (!iconConfig) {
        console.warn(`Icon "${iconName}" not found in mapping`)
        return Ionicons // Fallback
      }
      
      return ICON_FAMILIES[iconConfig.type]
    }
  }, [])

  const getIconName = useMemo(() => {
    return (iconName: IconType) => {
      const iconConfig = ICON_MAPPING[iconName]
      return iconConfig?.name || iconName
    }
  }, [])

  const getIconProps = useMemo(() => {
    return (iconName: IconType, size: number = 24, color: string = '#000') => {
      const IconComponent = getIconComponent(iconName)
      const name = getIconName(iconName)
      
      return {
        IconComponent,
        name,
        size,
        color,
      }
    }
  }, [getIconComponent, getIconName])

  return {
    getIconComponent,
    getIconName,
    getIconProps,
    ICON_MAPPING,
    ICON_FAMILIES,
  }
}

// Hook específico para iconos de la aplicación de electricidad
export const useElectricityIcons = () => {
  const { getIconProps } = useVectorIcons()
  
  return {
    // Iconos principales de la app
    flash: (size: number = 24, color: string = '#00d2d3') => 
      getIconProps('flash', size, color),
    location: (size: number = 24, color: string = '#00d2d3') => 
      getIconProps('location', size, color),
    leaf: (size: number = 24, color: string = '#00d2d3') => 
      getIconProps('leaf', size, color),
    time: (size: number = 24, color: string = '#00d2d3') => 
      getIconProps('time', size, color),
    refresh: (size: number = 24, color: string = '#ffffff') => 
      getIconProps('refresh', size, color),
    
    // Iconos de configuración
    settings: (size: number = 24, color: string = '#ffffff') => 
      getIconProps('settings', size, color),
    notifications: (size: number = 24, color: string = '#ffffff') => 
      getIconProps('notifications', size, color),
    moon: (size: number = 24, color: string = '#ffffff') => 
      getIconProps('moon', size, color),
    language: (size: number = 24, color: string = '#ffffff') => 
      getIconProps('language', size, color),
    
    // Iconos de estado
    success: (size: number = 24, color: string = '#00d2d3') => 
      getIconProps('success', size, color),
    error: (size: number = 24, color: string = '#ff4757') => 
      getIconProps('error', size, color),
    warning: (size: number = 24, color: string = '#ffa500') => 
      getIconProps('warning', size, color),
    
    // Iconos de navegación
    arrowBack: (size: number = 24, color: string = '#ffffff') => 
      getIconProps('arrowBack', size, color),
    chart: (size: number = 24, color: string = '#ffffff') => 
      getIconProps('chart', size, color),
  }
}
