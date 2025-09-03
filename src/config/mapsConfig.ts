import { Platform } from 'react-native'
import MapView, { 
  PROVIDER_GOOGLE, 
  PROVIDER_DEFAULT,
  Region,
  Marker,
  Callout,
  Circle,
  Polygon,
  Polyline,
  Heatmap,
  Overlay,
  Geojson,
  UrlTile,
  WMSTile,
  LocalTile,
  MapViewProps,
  MapMarkerProps,
  MapCalloutProps,
  MapCircleProps,
  MapPolygonProps,
  MapPolylineProps,
  MapHeatmapProps,
  MapOverlayProps,
  GeojsonProps,
  MapUrlTileProps,
  MapWMSTileProps,
  MapLocalTileProps,
} from 'react-native-maps'

// Configuración de React Native Maps
export const mapsConfig = {
  // Configuración específica por plataforma
  platform: {
    ios: {
      // Configuración específica para iOS
      provider: PROVIDER_DEFAULT,
      mapType: 'standard' as const,
      showsUserLocation: true,
      showsMyLocationButton: true,
      showsCompass: true,
      showsScale: true,
      showsTraffic: false,
      showsBuildings: true,
      showsIndoors: true,
      showsIndoorLevelPicker: true,
      showsPointsOfInterest: true,
      
      // Configuración de estilo para iOS
      customMapStyle: [
        {
          elementType: 'geometry',
          stylers: [
            {
              color: '#f5f5f5'
            }
          ]
        },
        {
          elementType: 'labels.icon',
          stylers: [
            {
              visibility: 'off'
            }
          ]
        },
        {
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#616161'
            }
          ]
        },
        {
          elementType: 'labels.text.stroke',
          stylers: [
            {
              color: '#f5f5f5'
            }
          ]
        },
        {
          featureType: 'administrative.land_parcel',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#bdbdbd'
            }
          ]
        },
        {
          featureType: 'poi',
          elementType: 'geometry',
          stylers: [
            {
              color: '#eeeeee'
            }
          ]
        },
        {
          featureType: 'poi',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#757575'
            }
          ]
        },
        {
          featureType: 'poi.park',
          elementType: 'geometry',
          stylers: [
            {
              color: '#e5e5e5'
            }
          ]
        },
        {
          featureType: 'poi.park',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#9e9e9e'
            }
          ]
        },
        {
          featureType: 'road',
          elementType: 'geometry',
          stylers: [
            {
              color: '#ffffff'
            }
          ]
        },
        {
          featureType: 'road.arterial',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#757575'
            }
          ]
        },
        {
          featureType: 'road.highway',
          elementType: 'geometry',
          stylers: [
            {
              color: '#dadada'
            }
          ]
        },
        {
          featureType: 'road.highway',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#616161'
            }
          ]
        },
        {
          featureType: 'road.local',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#9e9e9e'
            }
          ]
        },
        {
          featureType: 'transit.line',
          elementType: 'geometry',
          stylers: [
            {
              color: '#e5e5e5'
            }
          ]
        },
        {
          featureType: 'transit.station',
          elementType: 'geometry',
          stylers: [
            {
              color: '#eeeeee'
            }
          ]
        },
        {
          featureType: 'water',
          elementType: 'geometry',
          stylers: [
            {
              color: '#c9c9c9'
            }
          ]
        },
        {
          featureType: 'water',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#9e9e9e'
            }
          ]
        }
      ],
    },
    android: {
      // Configuración específica para Android
      provider: PROVIDER_GOOGLE,
      mapType: 'standard' as const,
      showsUserLocation: true,
      showsMyLocationButton: true,
      showsCompass: true,
      showsScale: true,
      showsTraffic: false,
      showsBuildings: true,
      showsIndoors: true,
      showsIndoorLevelPicker: true,
      showsPointsOfInterest: true,
      
      // Configuración de estilo para Android
      customMapStyle: [
        {
          elementType: 'geometry',
          stylers: [
            {
              color: '#f5f5f5'
            }
          ]
        },
        {
          elementType: 'labels.icon',
          stylers: [
            {
              visibility: 'off'
            }
          ]
        },
        {
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#616161'
            }
          ]
        },
        {
          elementType: 'labels.text.stroke',
          stylers: [
            {
              color: '#f5f5f5'
            }
          ]
        },
        {
          featureType: 'administrative.land_parcel',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#bdbdbd'
            }
          ]
        },
        {
          featureType: 'poi',
          elementType: 'geometry',
          stylers: [
            {
              color: '#eeeeee'
            }
          ]
        },
        {
          featureType: 'poi',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#757575'
            }
          ]
        },
        {
          featureType: 'poi.park',
          elementType: 'geometry',
          stylers: [
            {
              color: '#e5e5e5'
            }
          ]
        },
        {
          featureType: 'poi.park',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#9e9e9e'
            }
          ]
        },
        {
          featureType: 'road',
          elementType: 'geometry',
          stylers: [
            {
              color: '#ffffff'
            }
          ]
        },
        {
          featureType: 'road.arterial',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#757575'
            }
          ]
        },
        {
          featureType: 'road.highway',
          elementType: 'geometry',
          stylers: [
            {
              color: '#dadada'
            }
          ]
        },
        {
          featureType: 'road.highway',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#616161'
            }
          ]
        },
        {
          featureType: 'road.local',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#9e9e9e'
            }
          ]
        },
        {
          featureType: 'transit.line',
          elementType: 'geometry',
          stylers: [
            {
              color: '#e5e5e5'
            }
          ]
        },
        {
          featureType: 'transit.station',
          elementType: 'geometry',
          stylers: [
            {
              color: '#eeeeee'
            }
          ]
        },
        {
          featureType: 'water',
          elementType: 'geometry',
          stylers: [
            {
              color: '#c9c9c9'
            }
          ]
        },
        {
          featureType: 'water',
          elementType: 'labels.text.fill',
          stylers: [
            {
              color: '#9e9e9e'
            }
          ]
        }
      ],
    },
  },

  // Configuración de regiones predefinidas
  regions: {
    // Regiones principales de España
    spain: {
      latitude: 40.4168,
      longitude: -3.7038,
      latitudeDelta: 10,
      longitudeDelta: 10,
    },
    madrid: {
      latitude: 40.4168,
      longitude: -3.7038,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    barcelona: {
      latitude: 41.3851,
      longitude: 2.1734,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    valencia: {
      latitude: 39.4699,
      longitude: -0.3763,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    sevilla: {
      latitude: 37.3891,
      longitude: -5.9845,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    bilbao: {
      latitude: 43.2627,
      longitude: -2.9253,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    zaragoza: {
      latitude: 41.6488,
      longitude: -0.8891,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    malaga: {
      latitude: 36.7213,
      longitude: -4.4217,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    murcia: {
      latitude: 37.9922,
      longitude: -1.1307,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    palma: {
      latitude: 39.5696,
      longitude: 2.6502,
      latitudeDelta: 0.1,
      longitudeDelta: 0.1,
    },
    
    // Regiones internacionales
    europe: {
      latitude: 54.5260,
      longitude: 15.2551,
      latitudeDelta: 20,
      longitudeDelta: 20,
    },
    northAmerica: {
      latitude: 45.0,
      longitude: -100.0,
      latitudeDelta: 30,
      longitudeDelta: 30,
    },
    southAmerica: {
      latitude: -15.0,
      longitude: -60.0,
      latitudeDelta: 30,
      longitudeDelta: 30,
    },
    asia: {
      latitude: 35.0,
      longitude: 100.0,
      latitudeDelta: 30,
      longitudeDelta: 30,
    },
    africa: {
      latitude: 0.0,
      longitude: 20.0,
      latitudeDelta: 30,
      longitudeDelta: 30,
    },
    australia: {
      latitude: -25.0,
      longitude: 135.0,
      latitudeDelta: 20,
      longitudeDelta: 20,
    },
  },

  // Configuración de tipos de mapa
  mapTypes: {
    standard: 'standard' as const,
    satellite: 'satellite' as const,
    hybrid: 'hybrid' as const,
    terrain: 'terrain' as const,
  },

  // Configuración de marcadores predefinidos
  markers: {
    // Colores de marcadores
    colors: {
      red: '#FF0000',
      green: '#00FF00',
      blue: '#0000FF',
      yellow: '#FFFF00',
      orange: '#FFA500',
      purple: '#800080',
      pink: '#FFC0CB',
      brown: '#A52A2A',
      gray: '#808080',
      black: '#000000',
      white: '#FFFFFF',
    },
    
    // Iconos de marcadores
    icons: {
      default: '📍',
      home: '🏠',
      work: '🏢',
      restaurant: '🍽️',
      hotel: '🏨',
      gas: '⛽',
      parking: '🅿️',
      hospital: '🏥',
      school: '🏫',
      bank: '🏦',
      shopping: '🛍️',
      entertainment: '🎭',
      sports: '⚽',
      nature: '🌲',
      beach: '🏖️',
      mountain: '⛰️',
      airport: '✈️',
      train: '🚆',
      bus: '🚌',
      car: '🚗',
      bike: '🚲',
      walk: '🚶',
      electric: '⚡',
      solar: '☀️',
      wind: '💨',
      water: '💧',
      nuclear: '☢️',
      coal: '🪨',
      oil: '🛢️',
      gasEnergy: '🔥',
    },
    
    // Tamaños de marcadores
    sizes: {
      small: 20,
      medium: 30,
      large: 40,
      extraLarge: 50,
    },
  },

  // Configuración de polígonos predefinidos
  polygons: {
    // Colores de polígonos
    colors: {
      red: 'rgba(255, 0, 0, 0.3)',
      green: 'rgba(0, 255, 0, 0.3)',
      blue: 'rgba(0, 0, 255, 0.3)',
      yellow: 'rgba(255, 255, 0, 0.3)',
      orange: 'rgba(255, 165, 0, 0.3)',
      purple: 'rgba(128, 0, 128, 0.3)',
      pink: 'rgba(255, 192, 203, 0.3)',
      brown: 'rgba(165, 42, 42, 0.3)',
      gray: 'rgba(128, 128, 128, 0.3)',
      black: 'rgba(0, 0, 0, 0.3)',
      white: 'rgba(255, 255, 255, 0.3)',
    },
    
    // Estilos de borde
    strokeColors: {
      red: '#FF0000',
      green: '#00FF00',
      blue: '#0000FF',
      yellow: '#FFFF00',
      orange: '#FFA500',
      purple: '#800080',
      pink: '#FFC0CB',
      brown: '#A52A2A',
      gray: '#808080',
      black: '#000000',
      white: '#FFFFFF',
    },
    
    // Anchos de borde
    strokeWidths: {
      thin: 1,
      normal: 2,
      thick: 3,
      extraThick: 5,
    },
  },

  // Configuración de círculos predefinidos
  circles: {
    // Colores de círculos
    colors: {
      red: 'rgba(255, 0, 0, 0.3)',
      green: 'rgba(0, 255, 0, 0.3)',
      blue: 'rgba(0, 0, 255, 0.3)',
      yellow: 'rgba(255, 255, 0, 0.3)',
      orange: 'rgba(255, 165, 0, 0.3)',
      purple: 'rgba(128, 0, 128, 0.3)',
      pink: 'rgba(255, 192, 203, 0.3)',
      brown: 'rgba(165, 42, 42, 0.3)',
      gray: 'rgba(128, 128, 128, 0.3)',
      black: 'rgba(0, 0, 0, 0.3)',
      white: 'rgba(255, 255, 255, 0.3)',
    },
    
    // Estilos de borde
    strokeColors: {
      red: '#FF0000',
      green: '#00FF00',
      blue: '#0000FF',
      yellow: '#FFFF00',
      orange: '#FFA500',
      purple: '#800080',
      pink: '#FFC0CB',
      brown: '#A52A2A',
      gray: '#808080',
      black: '#000000',
      white: '#FFFFFF',
    },
    
    // Anchos de borde
    strokeWidths: {
      thin: 1,
      normal: 2,
      thick: 3,
      extraThick: 5,
    },
    
    // Radios predefinidos (en metros)
    radii: {
      small: 100,
      medium: 500,
      large: 1000,
      extraLarge: 5000,
      city: 10000,
      region: 50000,
      country: 100000,
    },
  },

  // Configuración de polilíneas predefinidas
  polylines: {
    // Colores de polilíneas
    colors: {
      red: '#FF0000',
      green: '#00FF00',
      blue: '#0000FF',
      yellow: '#FFFF00',
      orange: '#FFA500',
      purple: '#800080',
      pink: '#FFC0CB',
      brown: '#A52A2A',
      gray: '#808080',
      black: '#000000',
      white: '#FFFFFF',
    },
    
    // Anchos de línea
    widths: {
      thin: 1,
      normal: 2,
      thick: 3,
      extraThick: 5,
    },
    
    // Patrones de línea
    patterns: {
      solid: [],
      dashed: [10, 5],
      dotted: [2, 2],
      dashDot: [10, 2, 2, 2],
    },
  },

  // Configuración de zoom
  zoom: {
    levels: {
      world: 1,
      continent: 3,
      country: 5,
      region: 7,
      city: 10,
      district: 12,
      street: 15,
      building: 18,
      room: 20,
    },
    
    // Límites de zoom
    limits: {
      min: 1,
      max: 20,
      default: 10,
    },
  },

  // Configuración de animaciones
  animations: {
    // Duración de animaciones (en milisegundos)
    duration: {
      fast: 300,
      normal: 500,
      slow: 1000,
    },
    
    // Tipos de animación
    types: {
      none: 'none' as const,
      ease: 'ease' as const,
      linear: 'linear' as const,
      easeIn: 'easeIn' as const,
      easeOut: 'easeOut' as const,
      easeInOut: 'easeInOut' as const,
    },
  },

  // Configuración de permisos
  permissions: {
    // Permisos necesarios
    required: {
      location: 'android.permission.ACCESS_FINE_LOCATION',
      locationCoarse: 'android.permission.ACCESS_COARSE_LOCATION',
    },
    
    // Mensajes de permisos
    messages: {
      location: 'Esta aplicación necesita acceso a tu ubicación para mostrar mapas y servicios relacionados.',
      locationCoarse: 'Esta aplicación necesita acceso aproximado a tu ubicación para mostrar mapas y servicios relacionados.',
    },
  },

  // Configuración de API Keys
  apiKeys: {
    // Nota: Las API keys deben configurarse en los archivos nativos
    googleMaps: {
      android: 'YOUR_ANDROID_API_KEY',
      ios: 'YOUR_IOS_API_KEY',
    },
  },
}

// Funciones utilitarias para obtener configuración
export const getPlatformMapsConfig = () => {
  return mapsConfig.platform[Platform.OS as keyof typeof mapsConfig.platform]
}

export const getRegionConfig = (regionName: keyof typeof mapsConfig.regions) => {
  return mapsConfig.regions[regionName]
}

export const getMapTypeConfig = (mapType: keyof typeof mapsConfig.mapTypes) => {
  return mapsConfig.mapTypes[mapType]
}

export const getMarkerColorConfig = (color: keyof typeof mapsConfig.markers.colors) => {
  return mapsConfig.markers.colors[color]
}

export const getMarkerIconConfig = (icon: keyof typeof mapsConfig.markers.icons) => {
  return mapsConfig.markers.icons[icon]
}

export const getMarkerSizeConfig = (size: keyof typeof mapsConfig.markers.sizes) => {
  return mapsConfig.markers.sizes[size]
}

export const getPolygonColorConfig = (color: keyof typeof mapsConfig.polygons.colors) => {
  return mapsConfig.polygons.colors[color]
}

export const getPolygonStrokeColorConfig = (color: keyof typeof mapsConfig.polygons.strokeColors) => {
  return mapsConfig.polygons.strokeColors[color]
}

export const getPolygonStrokeWidthConfig = (width: keyof typeof mapsConfig.polygons.strokeWidths) => {
  return mapsConfig.polygons.strokeWidths[width]
}

export const getCircleColorConfig = (color: keyof typeof mapsConfig.circles.colors) => {
  return mapsConfig.circles.colors[color]
}

export const getCircleStrokeColorConfig = (color: keyof typeof mapsConfig.circles.strokeColors) => {
  return mapsConfig.circles.strokeColors[color]
}

export const getCircleStrokeWidthConfig = (width: keyof typeof mapsConfig.circles.strokeWidths) => {
  return mapsConfig.circles.strokeWidths[width]
}

export const getCircleRadiusConfig = (radius: keyof typeof mapsConfig.circles.radii) => {
  return mapsConfig.circles.radii[radius]
}

export const getPolylineColorConfig = (color: keyof typeof mapsConfig.polylines.colors) => {
  return mapsConfig.polylines.colors[color]
}

export const getPolylineWidthConfig = (width: keyof typeof mapsConfig.polylines.widths) => {
  return mapsConfig.polylines.widths[width]
}

export const getPolylinePatternConfig = (pattern: keyof typeof mapsConfig.polylines.patterns) => {
  return mapsConfig.polylines.patterns[pattern]
}

export const getZoomLevelConfig = (level: keyof typeof mapsConfig.zoom.levels) => {
  return mapsConfig.zoom.levels[level]
}

export const getAnimationDurationConfig = (duration: keyof typeof mapsConfig.animations.duration) => {
  return mapsConfig.animations.duration[duration]
}

export const getAnimationTypeConfig = (type: keyof typeof mapsConfig.animations.types) => {
  return mapsConfig.animations.types[type]
}

// Funciones para crear configuraciones de mapa
export const createMapConfig = (
  region: Region,
  mapType: keyof typeof mapsConfig.mapTypes = 'standard',
  customStyle?: any[]
) => {
  const platformConfig = getPlatformMapsConfig()
  
  return {
    ...platformConfig,
    region,
    mapType: getMapTypeConfig(mapType),
    customMapStyle: customStyle || platformConfig.customMapStyle,
  }
}

export const createMarkerConfig = (
  coordinate: { latitude: number; longitude: number },
  title?: string,
  description?: string,
  color: keyof typeof mapsConfig.markers.colors = 'red',
  icon?: keyof typeof mapsConfig.markers.icons,
  size: keyof typeof mapsConfig.markers.sizes = 'medium'
) => {
  return {
    coordinate,
    title,
    description,
    pinColor: getMarkerColorConfig(color),
    icon: icon ? getMarkerIconConfig(icon) : undefined,
    size: getMarkerSizeConfig(size),
  }
}

export const createPolygonConfig = (
  coordinates: Array<{ latitude: number; longitude: number }>,
  color: keyof typeof mapsConfig.polygons.colors = 'blue',
  strokeColor: keyof typeof mapsConfig.polygons.strokeColors = 'blue',
  strokeWidth: keyof typeof mapsConfig.polygons.strokeWidths = 'normal'
) => {
  return {
    coordinates,
    fillColor: getPolygonColorConfig(color),
    strokeColor: getPolygonStrokeColorConfig(strokeColor),
    strokeWidth: getPolygonStrokeWidthConfig(strokeWidth),
  }
}

export const createCircleConfig = (
  center: { latitude: number; longitude: number },
  radius: number | keyof typeof mapsConfig.circles.radii = 'medium',
  color: keyof typeof mapsConfig.circles.colors = 'blue',
  strokeColor: keyof typeof mapsConfig.circles.strokeColors = 'blue',
  strokeWidth: keyof typeof mapsConfig.circles.strokeWidths = 'normal'
) => {
  const actualRadius = typeof radius === 'number' ? radius : getCircleRadiusConfig(radius)
  
  return {
    center,
    radius: actualRadius,
    fillColor: getCircleColorConfig(color),
    strokeColor: getCircleStrokeColorConfig(strokeColor),
    strokeWidth: getCircleStrokeWidthConfig(strokeWidth),
  }
}

export const createPolylineConfig = (
  coordinates: Array<{ latitude: number; longitude: number }>,
  color: keyof typeof mapsConfig.polylines.colors = 'blue',
  width: keyof typeof mapsConfig.polylines.widths = 'normal',
  pattern: keyof typeof mapsConfig.polylines.patterns = 'solid'
) => {
  return {
    coordinates,
    strokeColor: getPolylineColorConfig(color),
    strokeWidth: getPolylineWidthConfig(width),
    lineDashPattern: getPolylinePatternConfig(pattern),
  }
}

// Exportar componentes de react-native-maps
export {
  MapView,
  PROVIDER_GOOGLE,
  PROVIDER_DEFAULT,
  Region,
  Marker,
  Callout,
  Circle,
  Polygon,
  Polyline,
  Heatmap,
  Overlay,
  Geojson,
  UrlTile,
  WMSTile,
  LocalTile,
  MapViewProps,
  MapMarkerProps,
  MapCalloutProps,
  MapCircleProps,
  MapPolygonProps,
  MapPolylineProps,
  MapHeatmapProps,
  MapOverlayProps,
  GeojsonProps,
  MapUrlTileProps,
  MapWMSTileProps,
  MapLocalTileProps,
}
