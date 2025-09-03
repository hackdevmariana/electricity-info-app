import { useCallback, useRef, useState, useEffect } from 'react'
import { Platform, Alert, PermissionsAndroid } from 'react-native'
// import * as Location from 'expo-location'
import MapView, {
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
import {
  mapsConfig,
  getPlatformMapsConfig,
  getRegionConfig,
  getMapTypeConfig,
  getMarkerColorConfig,
  getMarkerIconConfig,
  getMarkerSizeConfig,
  getPolygonColorConfig,
  getPolygonStrokeColorConfig,
  getPolygonStrokeWidthConfig,
  getCircleColorConfig,
  getCircleStrokeColorConfig,
  getCircleStrokeWidthConfig,
  getCircleRadiusConfig,
  getPolylineColorConfig,
  getPolylineWidthConfig,
  getPolylinePatternConfig,
  getZoomLevelConfig,
  getAnimationDurationConfig,
  getAnimationTypeConfig,
  createMapConfig,
  createMarkerConfig,
  createPolygonConfig,
  createCircleConfig,
  createPolylineConfig,
} from '../config/mapsConfig'

// Hook personalizado para React Native Maps
export const useMaps = () => {
  const mapRef = useRef<MapView>(null)
  const [currentRegion, setCurrentRegion] = useState<Region>(getRegionConfig('spain'))
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null)
  const [hasLocationPermission, setHasLocationPermission] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Referencias para elementos del mapa
  const markersRef = useRef<Map<string, any>>(new Map())
  const polygonsRef = useRef<Map<string, any>>(new Map())
  const circlesRef = useRef<Map<string, any>>(new Map())
  const polylinesRef = useRef<Map<string, any>>(new Map())

  // Obtener configuración específica por plataforma
  const getPlatformConfig = useCallback(() => {
    return getPlatformMapsConfig()
  }, [])

  // Solicitar permisos de ubicación
  const requestLocationPermission = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      // Por ahora, simulamos permisos concedidos
      setHasLocationPermission(true)
      return true
    } catch (err) {
      setError(`Error al solicitar permisos: ${err}`)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Obtener ubicación actual del usuario
  const getCurrentLocation = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      if (!hasLocationPermission) {
        const permissionGranted = await requestLocationPermission()
        if (!permissionGranted) {
          return null
        }
      }

      // Por ahora, simulamos una ubicación
      const newLocation = {
        latitude: 40.4168,
        longitude: -3.7038,
      }

      setUserLocation(newLocation)
      return newLocation
    } catch (err) {
      setError(`Error al obtener ubicación: ${err}`)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [hasLocationPermission, requestLocationPermission])

  // Centrar mapa en una región específica
  const centerMapOnRegion = useCallback((
    regionName: keyof typeof mapsConfig.regions,
    animated: boolean = true
  ) => {
    const region = getRegionConfig(regionName)
    setCurrentRegion(region)
    
    if (mapRef.current && animated) {
      mapRef.current.animateToRegion(region, getAnimationDurationConfig('normal'))
    }
  }, [])

  // Centrar mapa en coordenadas específicas
  const centerMapOnCoordinates = useCallback((
    latitude: number,
    longitude: number,
    latitudeDelta: number = 0.01,
    longitudeDelta: number = 0.01,
    animated: boolean = true
  ) => {
    const newRegion: Region = {
      latitude,
      longitude,
      latitudeDelta,
      longitudeDelta,
    }
    
    setCurrentRegion(newRegion)
    
    if (mapRef.current && animated) {
      mapRef.current.animateToRegion(newRegion, getAnimationDurationConfig('normal'))
    }
  }, [])

  // Centrar mapa en la ubicación del usuario
  const centerMapOnUserLocation = useCallback(async (animated: boolean = true) => {
    const location = await getCurrentLocation()
    
    if (location) {
      centerMapOnCoordinates(location.latitude, location.longitude, 0.01, 0.01, animated)
    }
  }, [getCurrentLocation, centerMapOnCoordinates])

  // Agregar marcador al mapa
  const addMarker = useCallback((
    id: string,
    coordinate: { latitude: number; longitude: number },
    title?: string,
    description?: string,
    color: keyof typeof mapsConfig.markers.colors = 'red',
    icon?: keyof typeof mapsConfig.markers.icons,
    size: keyof typeof mapsConfig.markers.sizes = 'medium',
    onPress?: () => void
  ) => {
    const markerConfig = createMarkerConfig(coordinate, title, description, color, icon, size)
    
    const marker = {
      id,
      ...markerConfig,
      onPress,
    }
    
    markersRef.current.set(id, marker as any)
    return marker
  }, [])

  // Remover marcador del mapa
  const removeMarker = useCallback((id: string) => {
    markersRef.current.delete(id)
  }, [])

  // Obtener marcador por ID
  const getMarker = useCallback((id: string) => {
    return markersRef.current.get(id)
  }, [])

  // Agregar polígono al mapa
  const addPolygon = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    color: keyof typeof mapsConfig.polygons.colors = 'blue',
    strokeColor: keyof typeof mapsConfig.polygons.strokeColors = 'blue',
    strokeWidth: keyof typeof mapsConfig.polygons.strokeWidths = 'normal',
    onPress?: () => void
  ) => {
    const polygonConfig = createPolygonConfig(coordinates, color, strokeColor, strokeWidth)
    
    const polygon = {
      id,
      ...polygonConfig,
      onPress,
    }
    
    polygonsRef.current.set(id, polygon as any)
    return polygon
  }, [])

  // Remover polígono del mapa
  const removePolygon = useCallback((id: string) => {
    polygonsRef.current.delete(id)
  }, [])

  // Obtener polígono por ID
  const getPolygon = useCallback((id: string) => {
    return polygonsRef.current.get(id)
  }, [])

  // Agregar círculo al mapa
  const addCircle = useCallback((
    id: string,
    center: { latitude: number; longitude: number },
    radius: number | keyof typeof mapsConfig.circles.radii = 'medium',
    color: keyof typeof mapsConfig.circles.colors = 'blue',
    strokeColor: keyof typeof mapsConfig.circles.strokeColors = 'blue',
    strokeWidth: keyof typeof mapsConfig.circles.strokeWidths = 'normal',
    onPress?: () => void
  ) => {
    const circleConfig = createCircleConfig(center, radius, color, strokeColor, strokeWidth)
    
    const circle = {
      id,
      ...circleConfig,
      onPress,
    }
    
    circlesRef.current.set(id, circle as any)
    return circle
  }, [])

  // Remover círculo del mapa
  const removeCircle = useCallback((id: string) => {
    circlesRef.current.delete(id)
  }, [])

  // Obtener círculo por ID
  const getCircle = useCallback((id: string) => {
    return circlesRef.current.get(id)
  }, [])

  // Agregar polilínea al mapa
  const addPolyline = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    color: keyof typeof mapsConfig.polylines.colors = 'blue',
    width: keyof typeof mapsConfig.polylines.widths = 'normal',
    pattern: keyof typeof mapsConfig.polylines.patterns = 'solid',
    onPress?: () => void
  ) => {
    const polylineConfig = createPolylineConfig(coordinates, color, width, pattern)
    
    const polyline = {
      id,
      ...polylineConfig,
      onPress,
    }
    
    polylinesRef.current.set(id, polyline as any)
    return polyline
  }, [])

  // Remover polilínea del mapa
  const removePolyline = useCallback((id: string) => {
    polylinesRef.current.delete(id)
  }, [])

  // Obtener polilínea por ID
  const getPolyline = useCallback((id: string) => {
    return polylinesRef.current.get(id)
  }, [])

  // Limpiar todos los elementos del mapa
  const clearMap = useCallback(() => {
    markersRef.current.clear()
    polygonsRef.current.clear()
    circlesRef.current.clear()
    polylinesRef.current.clear()
  }, [])

  // Obtener información de debugging
  const getDebugInfo = useCallback(() => {
    return {
      platform: Platform.OS,
      currentRegion,
      userLocation,
      hasLocationPermission,
      isLoading,
      error,
      markersCount: markersRef.current.size,
      polygonsCount: polygonsRef.current.size,
      circlesCount: circlesRef.current.size,
      polylinesCount: polylinesRef.current.size,
      markersIds: Array.from(markersRef.current.keys()),
      polygonsIds: Array.from(polygonsRef.current.keys()),
      circlesIds: Array.from(circlesRef.current.keys()),
      polylinesIds: Array.from(polylinesRef.current.keys()),
    }
  }, [currentRegion, userLocation, hasLocationPermission, isLoading, error])

  // Función para mostrar alerta de éxito
  const showSuccess = useCallback((message: string) => {
    Alert.alert('✅ Éxito', message)
  }, [])

  // Función para mostrar alerta de error
  const showError = useCallback((message: string) => {
    Alert.alert('❌ Error', message)
  }, [])

  // Función para mostrar alerta de información
  const showInfo = useCallback((message: string) => {
    Alert.alert('ℹ️ Información', message)
  }, [])

  // Efecto para solicitar permisos al montar el componente
  useEffect(() => {
    requestLocationPermission()
  }, [requestLocationPermission])

  return {
    // Referencias
    mapRef,
    
    // Estados
    currentRegion,
    userLocation,
    hasLocationPermission,
    isLoading,
    error,
    
    // Configuración
    getPlatformConfig,
    
    // Permisos y ubicación
    requestLocationPermission,
    getCurrentLocation,
    
    // Navegación del mapa
    centerMapOnRegion,
    centerMapOnCoordinates,
    centerMapOnUserLocation,
    
    // Gestión de marcadores
    addMarker,
    removeMarker,
    getMarker,
    
    // Gestión de polígonos
    addPolygon,
    removePolygon,
    getPolygon,
    
    // Gestión de círculos
    addCircle,
    removeCircle,
    getCircle,
    
    // Gestión de polilíneas
    addPolyline,
    removePolyline,
    getPolyline,
    
    // Utilidades
    clearMap,
    getDebugInfo,
    showSuccess,
    showError,
    showInfo,
    
    // Configuración global
    mapsConfig,
  }
}

// Hook específico para marcadores
export const useMapMarkers = () => {
  const maps = useMaps()
  
  const addHomeMarker = useCallback((
    id: string,
    coordinate: { latitude: number; longitude: number },
    title?: string,
    description?: string,
    onPress?: () => void
  ) => {
    return maps.addMarker(id, coordinate, title, description, 'green', 'home', 'medium', onPress)
  }, [maps])
  
  const addWorkMarker = useCallback((
    id: string,
    coordinate: { latitude: number; longitude: number },
    title?: string,
    description?: string,
    onPress?: () => void
  ) => {
    return maps.addMarker(id, coordinate, title, description, 'blue', 'work', 'medium', onPress)
  }, [maps])
  
  const addRestaurantMarker = useCallback((
    id: string,
    coordinate: { latitude: number; longitude: number },
    title?: string,
    description?: string,
    onPress?: () => void
  ) => {
    return maps.addMarker(id, coordinate, title, description, 'orange', 'restaurant', 'medium', onPress)
  }, [maps])
  
  const addElectricMarker = useCallback((
    id: string,
    coordinate: { latitude: number; longitude: number },
    title?: string,
    description?: string,
    onPress?: () => void
  ) => {
    return maps.addMarker(id, coordinate, title, description, 'yellow', 'electric', 'medium', onPress)
  }, [maps])
  
  const addSolarMarker = useCallback((
    id: string,
    coordinate: { latitude: number; longitude: number },
    title?: string,
    description?: string,
    onPress?: () => void
  ) => {
    return maps.addMarker(id, coordinate, title, description, 'orange', 'solar', 'medium', onPress)
  }, [maps])
  
  const addWindMarker = useCallback((
    id: string,
    coordinate: { latitude: number; longitude: number },
    title?: string,
    description?: string,
    onPress?: () => void
  ) => {
    return maps.addMarker(id, coordinate, title, description, 'blue', 'wind', 'medium', onPress)
  }, [maps])
  
  return {
    ...maps,
    addHomeMarker,
    addWorkMarker,
    addRestaurantMarker,
    addElectricMarker,
    addSolarMarker,
    addWindMarker,
  }
}

// Hook específico para polígonos
export const useMapPolygons = () => {
  const maps = useMaps()
  
  const addElectricityZone = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    title?: string,
    onPress?: () => void
  ) => {
    return maps.addPolygon(id, coordinates, 'yellow', 'orange', 'normal', onPress)
  }, [maps])
  
  const addSolarZone = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    title?: string,
    onPress?: () => void
  ) => {
    return maps.addPolygon(id, coordinates, 'orange', 'red', 'normal', onPress)
  }, [maps])
  
  const addWindZone = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    title?: string,
    onPress?: () => void
  ) => {
    return maps.addPolygon(id, coordinates, 'blue', 'purple', 'normal', onPress)
  }, [maps])
  
  const addWaterZone = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    title?: string,
    onPress?: () => void
  ) => {
    return maps.addPolygon(id, coordinates, 'blue', 'blue', 'normal', onPress)
  }, [maps])
  
  return {
    ...maps,
    addElectricityZone,
    addSolarZone,
    addWindZone,
    addWaterZone,
  }
}

// Hook específico para círculos
export const useMapCircles = () => {
  const maps = useMaps()
  
  const addElectricityRadius = useCallback((
    id: string,
    center: { latitude: number; longitude: number },
    radius: number | keyof typeof mapsConfig.circles.radii = 'medium',
    onPress?: () => void
  ) => {
    return maps.addCircle(id, center, radius, 'yellow', 'orange', 'normal', onPress)
  }, [maps])
  
  const addSolarRadius = useCallback((
    id: string,
    center: { latitude: number; longitude: number },
    radius: number | keyof typeof mapsConfig.circles.radii = 'medium',
    onPress?: () => void
  ) => {
    return maps.addCircle(id, center, radius, 'orange', 'red', 'normal', onPress)
  }, [maps])
  
  const addWindRadius = useCallback((
    id: string,
    center: { latitude: number; longitude: number },
    radius: number | keyof typeof mapsConfig.circles.radii = 'medium',
    onPress?: () => void
  ) => {
    return maps.addCircle(id, center, radius, 'blue', 'purple', 'normal', onPress)
  }, [maps])
  
  return {
    ...maps,
    addElectricityRadius,
    addSolarRadius,
    addWindRadius,
  }
}

// Hook específico para polilíneas
export const useMapPolylines = () => {
  const maps = useMaps()
  
  const addElectricityLine = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    onPress?: () => void
  ) => {
    return maps.addPolyline(id, coordinates, 'yellow', 'thick', 'solid', onPress)
  }, [maps])
  
  const addSolarLine = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    onPress?: () => void
  ) => {
    return maps.addPolyline(id, coordinates, 'orange', 'thick', 'solid', onPress)
  }, [maps])
  
  const addWindLine = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    onPress?: () => void
  ) => {
    return maps.addPolyline(id, coordinates, 'blue', 'thick', 'solid', onPress)
  }, [maps])
  
  const addWaterLine = useCallback((
    id: string,
    coordinates: Array<{ latitude: number; longitude: number }>,
    onPress?: () => void
  ) => {
    return maps.addPolyline(id, coordinates, 'blue', 'thick', 'solid', onPress)
  }, [maps])
  
  return {
    ...maps,
    addElectricityLine,
    addSolarLine,
    addWindLine,
    addWaterLine,
  }
}

// Hook para debugging de mapas
export const useMapsDebug = () => {
  const maps = useMaps()
  
  const logDebugInfo = useCallback(() => {
    const debugInfo = maps.getDebugInfo()
    console.log('🗺️ Maps Debug Info:', debugInfo)
  }, [maps])
  
  const logMarkers = useCallback(() => {
    const markersIds = Array.from(maps.getDebugInfo().markersIds)
    console.log('📍 Markers:', markersIds)
  }, [maps])
  
  const logPolygons = useCallback(() => {
    const polygonsIds = Array.from(maps.getDebugInfo().polygonsIds)
    console.log('🔷 Polygons:', polygonsIds)
  }, [maps])
  
  const logCircles = useCallback(() => {
    const circlesIds = Array.from(maps.getDebugInfo().circlesIds)
    console.log('⭕ Circles:', circlesIds)
  }, [maps])
  
  const logPolylines = useCallback(() => {
    const polylinesIds = Array.from(maps.getDebugInfo().polylinesIds)
    console.log('📏 Polylines:', polylinesIds)
  }, [maps])
  
  return {
    logDebugInfo,
    logMarkers,
    logPolygons,
    logCircles,
    logPolylines,
  }
}
