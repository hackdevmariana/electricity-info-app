import React, { useState, useEffect } from 'react'
import { View, ScrollView, Alert, StyleSheet, Dimensions } from 'react-native'
import { Text, Card, Button, useTheme, Divider, Switch, ActivityIndicator } from 'react-native-paper'
import { 
  useMaps, 
  useMapMarkers, 
  useMapPolygons,
  useMapCircles,
  useMapPolylines,
  useMapsDebug 
} from '../hooks/useMaps'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const { width, height } = Dimensions.get('window')

const MapsExample: React.FC = () => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  
  // Hooks de Maps
  const maps = useMaps()
  const mapMarkers = useMapMarkers()
  const mapPolygons = useMapPolygons()
  const mapCircles = useMapCircles()
  const mapPolylines = useMapPolylines()
  const mapsDebug = useMapsDebug()
  
  // Estados locales
  const [selectedRegion, setSelectedRegion] = useState<'spain' | 'madrid' | 'barcelona' | 'valencia' | 'sevilla'>('spain')
  const [selectedMapType, setSelectedMapType] = useState<'standard' | 'satellite' | 'hybrid' | 'terrain'>('standard')
  const [showUserLocation, setShowUserLocation] = useState(true)
  const [showMarkers, setShowMarkers] = useState(true)
  const [showPolygons, setShowPolygons] = useState(false)
  const [showCircles, setShowCircles] = useState(false)
  const [showPolylines, setShowPolylines] = useState(false)
  const [mapLog, setMapLog] = useState<string[]>([])

  // Función para agregar log de mapas
  const addMapLog = (message: string) => {
    setMapLog(prev => [...prev.slice(-9), `${new Date().toLocaleTimeString()}: ${message}`])
  }

  // Función para probar marcadores
  const testMarkers = async () => {
    try {
      // Agregar marcadores de ejemplo
      mapMarkers.addElectricMarker('electric-1', { latitude: 40.4168, longitude: -3.7038 }, 'Central Eléctrica Madrid', 'Central de energía eléctrica')
      mapMarkers.addSolarMarker('solar-1', { latitude: 41.3851, longitude: 2.1734 }, 'Planta Solar Barcelona', 'Planta de energía solar')
      mapMarkers.addWindMarker('wind-1', { latitude: 39.4699, longitude: -0.3763 }, 'Parque Eólico Valencia', 'Parque de energía eólica')
      mapMarkers.addHomeMarker('home-1', { latitude: 37.3891, longitude: -5.9845 }, 'Mi Casa', 'Ubicación de mi casa')
      mapMarkers.addWorkMarker('work-1', { latitude: 43.2627, longitude: -2.9253 }, 'Mi Trabajo', 'Ubicación de mi trabajo')
      
      addMapLog('Marcadores agregados')
      maps.showSuccess('Marcadores agregados correctamente')
    } catch (error) {
      maps.showError(`Error al agregar marcadores: ${error}`)
    }
  }

  // Función para probar polígonos
  const testPolygons = async () => {
    try {
      // Agregar polígonos de ejemplo
      mapPolygons.addElectricityZone('electricity-zone-1', [
        { latitude: 40.4168, longitude: -3.7038 },
        { latitude: 40.4268, longitude: -3.7038 },
        { latitude: 40.4268, longitude: -3.6938 },
        { latitude: 40.4168, longitude: -3.6938 },
      ], 'Zona Eléctrica Madrid')
      
      mapPolygons.addSolarZone('solar-zone-1', [
        { latitude: 41.3851, longitude: 2.1734 },
        { latitude: 41.3951, longitude: 2.1734 },
        { latitude: 41.3951, longitude: 2.1834 },
        { latitude: 41.3851, longitude: 2.1834 },
      ], 'Zona Solar Barcelona')
      
      mapPolygons.addWindZone('wind-zone-1', [
        { latitude: 39.4699, longitude: -0.3763 },
        { latitude: 39.4799, longitude: -0.3763 },
        { latitude: 39.4799, longitude: -0.3663 },
        { latitude: 39.4699, longitude: -0.3663 },
      ], 'Zona Eólica Valencia')
      
      addMapLog('Polígonos agregados')
      maps.showSuccess('Polígonos agregados correctamente')
    } catch (error) {
      maps.showError(`Error al agregar polígonos: ${error}`)
    }
  }

  // Función para probar círculos
  const testCircles = async () => {
    try {
      // Agregar círculos de ejemplo
      mapCircles.addElectricityRadius('electricity-radius-1', { latitude: 40.4168, longitude: -3.7038 }, 'large')
      mapCircles.addSolarRadius('solar-radius-1', { latitude: 41.3851, longitude: 2.1734 }, 'medium')
      mapCircles.addWindRadius('wind-radius-1', { latitude: 39.4699, longitude: -0.3763 }, 'small')
      
      addMapLog('Círculos agregados')
      maps.showSuccess('Círculos agregados correctamente')
    } catch (error) {
      maps.showError(`Error al agregar círculos: ${error}`)
    }
  }

  // Función para probar polilíneas
  const testPolylines = async () => {
    try {
      // Agregar polilíneas de ejemplo
      mapPolylines.addElectricityLine('electricity-line-1', [
        { latitude: 40.4168, longitude: -3.7038 },
        { latitude: 41.3851, longitude: 2.1734 },
      ])
      
      mapPolylines.addSolarLine('solar-line-1', [
        { latitude: 41.3851, longitude: 2.1734 },
        { latitude: 39.4699, longitude: -0.3763 },
      ])
      
      mapPolylines.addWindLine('wind-line-1', [
        { latitude: 39.4699, longitude: -0.3763 },
        { latitude: 37.3891, longitude: -5.9845 },
      ])
      
      addMapLog('Polilíneas agregadas')
      maps.showSuccess('Polilíneas agregadas correctamente')
    } catch (error) {
      maps.showError(`Error al agregar polilíneas: ${error}`)
    }
  }

  // Función para limpiar mapa
  const clearMap = () => {
    maps.clearMap()
    addMapLog('Mapa limpiado')
    maps.showSuccess('Mapa limpiado correctamente')
  }

  // Función para centrar en ubicación del usuario
  const centerOnUserLocation = async () => {
    await maps.centerMapOnUserLocation()
    addMapLog('Centrado en ubicación del usuario')
    maps.showSuccess('Centrado en ubicación del usuario')
  }

  // Función para mostrar información de debug
  const showDebugInfo = () => {
    mapsDebug.logDebugInfo()
    mapsDebug.logMarkers()
    mapsDebug.logPolygons()
    mapsDebug.logCircles()
    mapsDebug.logPolylines()
    
    addMapLog('Información de debug mostrada')
    maps.showSuccess('Información de Debug mostrada en consola')
  }

  return (
    <View style={styles.container}>
      <Card style={styles.mapCard}>
        <Card.Content style={styles.mapContent}>
          <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, marginBottom: 16, textAlign: 'center' }}>
            🗺️ React Native Maps
          </Text>
          
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC', marginBottom: 16 }}>
            Demostración de mapas interactivos con React Native Maps
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Mapas de Google Maps y Apple Maps
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Marcadores, polígonos, círculos y polilíneas
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Ubicación del usuario y permisos
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Configuraciones predefinidas
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.mapCard}>
        <Card.Content style={styles.mapContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Estado del Mapa
          </Text>

          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Permisos de ubicación:
              </Text>
              <Text variant="bodyMedium" style={{ color: maps.hasLocationPermission ? '#4CAF50' : '#F44336' }}>
                {maps.hasLocationPermission ? 'Concedidos' : 'Denegados'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Cargando:
              </Text>
              <Text variant="bodyMedium" style={{ color: maps.isLoading ? '#FF9800' : '#4CAF50' }}>
                {maps.isLoading ? 'Sí' : 'No'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Región seleccionada:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.primary }}>
                {selectedRegion}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Tipo de mapa:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {selectedMapType}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Marcadores:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {maps.getDebugInfo().markersCount}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Polígonos:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {maps.getDebugInfo().polygonsCount}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Círculos:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {maps.getDebugInfo().circlesCount}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Polilíneas:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {maps.getDebugInfo().polylinesCount}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.mapCard}>
        <Card.Content style={styles.mapContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Controles
          </Text>

          <View style={{ gap: 12, marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Mostrar ubicación del usuario
              </Text>
              <Switch
                value={showUserLocation}
                onValueChange={setShowUserLocation}
                color={theme.colors.primary}
              />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Mostrar marcadores
              </Text>
              <Switch
                value={showMarkers}
                onValueChange={setShowMarkers}
                color={theme.colors.primary}
              />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Mostrar polígonos
              </Text>
              <Switch
                value={showPolygons}
                onValueChange={setShowPolygons}
                color={theme.colors.primary}
              />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Mostrar círculos
              </Text>
              <Switch
                value={showCircles}
                onValueChange={setShowCircles}
                color={theme.colors.primary}
              />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Mostrar polilíneas
              </Text>
              <Switch
                value={showPolylines}
                onValueChange={setShowPolylines}
                color={theme.colors.primary}
              />
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <Button
              mode="contained"
              onPress={() => maps.centerMapOnRegion(selectedRegion)}
              buttonColor={theme.colors.primary}
              style={{ marginBottom: 8 }}
            >
              Centrar en {selectedRegion}
            </Button>

            <Button
              mode="contained"
              onPress={centerOnUserLocation}
              buttonColor={theme.colors.secondary}
              style={{ marginBottom: 8 }}
              disabled={!maps.hasLocationPermission}
            >
              Mi Ubicación
            </Button>

            <Button
              mode="contained"
              onPress={testMarkers}
              buttonColor="#4CAF50"
              style={{ marginBottom: 8 }}
            >
              Probar Marcadores
            </Button>

            <Button
              mode="contained"
              onPress={testPolygons}
              buttonColor="#FF9800"
              style={{ marginBottom: 8 }}
            >
              Probar Polígonos
            </Button>

            <Button
              mode="contained"
              onPress={testCircles}
              buttonColor="#9C27B0"
              style={{ marginBottom: 8 }}
            >
              Probar Círculos
            </Button>

            <Button
              mode="contained"
              onPress={testPolylines}
              buttonColor="#607D8B"
              style={{ marginBottom: 8 }}
            >
              Probar Polilíneas
            </Button>

            <Button
              mode="contained"
              onPress={clearMap}
              buttonColor="#F44336"
              style={{ marginBottom: 8 }}
            >
              Limpiar Mapa
            </Button>

            <Button
              mode="contained"
              onPress={showDebugInfo}
              buttonColor="#795548"
              style={{ marginBottom: 8 }}
            >
              Debug Info
            </Button>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.mapCard}>
        <Card.Content style={styles.mapContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Log del Mapa
          </Text>

          <View style={{ backgroundColor: 'rgba(0,0,0,0.1)', padding: 12, borderRadius: 8, marginBottom: 12 }}>
            {mapLog.map((log, index) => (
              <Text key={index} variant="bodySmall" style={{ color: theme.colors.onSurface + 'CC', marginBottom: 4 }}>
                {log}
              </Text>
            ))}
            {mapLog.length === 0 && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '66' }}>
                No hay logs del mapa aún...
              </Text>
            )}
          </View>

          <Button
            mode="outlined"
            onPress={() => setMapLog([])}
            style={{ alignSelf: 'center' }}
          >
            Limpiar Logs
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.mapCard}>
        <Card.Content style={styles.mapContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Información del Sistema
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Plataforma: {maps.getDebugInfo().platform}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Versión Maps: 1.20.1
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Región actual: {maps.currentRegion.latitude.toFixed(4)}, {maps.currentRegion.longitude.toFixed(4)}
            </Text>
            {maps.userLocation && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
                Ubicación del usuario: {maps.userLocation.latitude.toFixed(4)}, {maps.userLocation.longitude.toFixed(4)}
              </Text>
            )}
            {maps.error && (
              <Text variant="bodySmall" style={{ color: '#F44336' }}>
                Error: {maps.error}
              </Text>
            )}
          </View>
        </Card.Content>
      </Card>

      <Divider style={{ marginVertical: 16 }} />

      <Card style={styles.mapCard}>
        <Card.Content style={styles.mapContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Características Principales
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Mapas nativos de Google Maps y Apple Maps
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Marcadores personalizables con iconos
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Polígonos, círculos y polilíneas
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Ubicación del usuario y permisos
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Configuraciones predefinidas
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Hooks personalizados
            </Text>
          </View>
        </Card.Content>
      </Card>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  mapCard: {
    marginBottom: 20,
  },
  mapContent: {
    padding: 20,
  },
})

export default MapsExample
