import React, { useState, useEffect } from 'react'
import { View, ScrollView, Alert } from 'react-native'
import { Text, Card, Button, useTheme, Divider, Switch } from 'react-native-paper'
import { useScreens, useModalScreen, useTabScreen, useStackScreen, useScreensDebug } from '../hooks/useScreens'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const ScreensExample: React.FC = () => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  
  // Hooks de react-native-screens
  const screens = useScreens()
  const modalScreen = useModalScreen()
  const tabScreen = useTabScreen()
  const stackScreen = useStackScreen()
  const screensDebug = useScreensDebug()
  
  // Estado local
  const [selectedAnimation, setSelectedAnimation] = useState<'slideHorizontal' | 'slideVertical' | 'fade' | 'scale' | 'rotate'>('slideHorizontal')
  const [selectedTransition, setSelectedTransition] = useState<'modal' | 'tab' | 'stack'>('stack')
  const [enableGestures, setEnableGestures] = useState(true)
  const [enableOptimizations, setEnableOptimizations] = useState(true)
  const [showDebugInfo, setShowDebugInfo] = useState(false)

  // Función para mostrar alerta de éxito
  const showSuccess = (message: string) => {
    Alert.alert('✅ Éxito', message)
  }

  // Función para mostrar alerta de error
  const showError = (message: string) => {
    Alert.alert('❌ Error', message)
  }

  // Función para probar configuración de pantalla
  const testScreenConfiguration = async () => {
    try {
      const options = screens.configureScreenWithAnimation(selectedAnimation, {
        headerTitle: 'Pantalla de Prueba',
        headerSubtitle: 'Configurada con React Native Screens',
      })
      
      showSuccess(`Pantalla configurada con animación: ${selectedAnimation}`)
      console.log('Opciones de pantalla:', options)
    } catch (error) {
      showError(`Error configurando pantalla: ${error}`)
    }
  }

  // Función para probar configuración de transición
  const testTransitionConfiguration = async () => {
    try {
      let options
      
      switch (selectedTransition) {
        case 'modal':
          options = modalScreen.configureModal({
            headerTitle: 'Modal de Prueba',
            presentation: 'modal',
          })
          break
        case 'tab':
          options = tabScreen.configureTab({
            headerTitle: 'Tab de Prueba',
            animation: 'fade',
          })
          break
        case 'stack':
          options = stackScreen.configureStack({
            headerTitle: 'Stack de Prueba',
            animation: 'slide_from_right',
          })
          break
      }
      
      showSuccess(`Transición configurada: ${selectedTransition}`)
      console.log('Opciones de transición:', options)
    } catch (error) {
      showError(`Error configurando transición: ${error}`)
    }
  }

  // Función para probar configuración de gesture
  const testGestureConfiguration = async () => {
    try {
      const options = screens.configureScreenWithGesture({
        enabled: enableGestures,
        direction: 'horizontal',
        responseDistance: { horizontal: 50, vertical: 100 },
        velocityImpact: 0.3,
      }, {
        headerTitle: 'Gesture de Prueba',
      })
      
      showSuccess(`Gesture configurado: ${enableGestures ? 'Habilitado' : 'Deshabilitado'}`)
      console.log('Opciones de gesture:', options)
    } catch (error) {
      showError(`Error configurando gesture: ${error}`)
    }
  }

  // Función para probar configuración de header
  const testHeaderConfiguration = async () => {
    try {
      const options = screens.configureScreenWithHeader({
        shown: true,
        title: 'Header Personalizado',
        subtitle: 'Con React Native Screens',
        transparent: true,
        largeTitle: true,
        tintColor: '#ffffff',
        backgroundColor: 'transparent',
      }, {
        headerLargeTitleStyle: {
          fontSize: 34,
          fontWeight: 'bold',
        },
        headerLargeTitleShadowVisible: false,
      })
      
      showSuccess('Header configurado correctamente')
      console.log('Opciones de header:', options)
    } catch (error) {
      showError(`Error configurando header: ${error}`)
    }
  }

  // Función para probar configuración de card
  const testCardConfiguration = async () => {
    try {
      const options = screens.configureScreenWithCard({
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        elevation: 8,
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      }, {
        headerTitle: 'Card Personalizada',
      })
      
      showSuccess('Card configurada correctamente')
      console.log('Opciones de card:', options)
    } catch (error) {
      showError(`Error configurando card: ${error}`)
    }
  }

  // Función para probar configuración de rendimiento
  const testPerformanceConfiguration = async () => {
    try {
      const options = screens.configureScreenWithPerformance({
        clearHiddenScreens: true,
        maxScreensInMemory: 3,
        useNativeDriver: true,
        duration: 300,
      }, {
        headerTitle: 'Rendimiento Optimizado',
      })
      
      showSuccess('Configuración de rendimiento aplicada')
      console.log('Opciones de rendimiento:', options)
    } catch (error) {
      showError(`Error configurando rendimiento: ${error}`)
    }
  }

  // Función para mostrar información de debugging
  const showDebugInformation = () => {
    try {
      screensDebug.logScreenInfo()
      screensDebug.logPerformance()
      screensDebug.logMemory()
      
      const screenInfo = screens.getScreenInfo()
      console.log('📊 Información completa de pantalla:', screenInfo)
      
      showSuccess('Información de debugging mostrada en consola')
    } catch (error) {
      showError(`Error mostrando información de debugging: ${error}`)
    }
  }

  // Función para limpiar memoria
  const clearMemory = () => {
    try {
      screens.clearMemory()
      showSuccess('Memoria limpiada correctamente')
    } catch (error) {
      showError(`Error limpiando memoria: ${error}`)
    }
  }

  // Función para habilitar optimizaciones
  const enableOptimizations = () => {
    try {
      screens.enableOptimizations()
      showSuccess('Optimizaciones habilitadas')
    } catch (error) {
      showError(`Error habilitando optimizaciones: ${error}`)
    }
  }

  return (
    <ScrollView className="flex-1 p-5">
      <Card className="card-glass mb-6">
        <Card.Content className="p-4">
          <Text variant="headlineSmall" className="text-white mb-4 text-center">
            React Native Screens - Ejemplos
          </Text>
          
          <Text variant="bodyMedium" className="text-white/80 mb-4">
            Este componente demuestra el uso de react-native-screens para optimizar el rendimiento de la navegación.
          </Text>

          <View className="space-y-2">
            <Text variant="bodySmall" className="text-white/60">
              • Optimización de rendimiento nativo
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Animaciones y transiciones personalizadas
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Gesture handling avanzado
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Configuración específica por plataforma
            </Text>
          </View>
        </Card.Content>
      </Card>

      {/* Información del sistema */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            📱 Información del Sistema
          </Text>
          
          <View className="space-y-2">
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Plataforma:
              </Text>
              <Text variant="bodyMedium" className="text-white">
                {screens.getScreenInfo().platform}
              </Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Versión:
              </Text>
              <Text variant="bodyMedium" className="text-white">
                {screens.getScreenInfo().version}
              </Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Optimizaciones:
              </Text>
              <Text variant="bodyMedium" className="text-green-400">
                ✅ Habilitadas
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Configuración de animaciones */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            🎬 Configuración de Animaciones
          </Text>
          
          <View className="space-y-3 mb-3">
            <Text variant="bodyMedium" className="text-white/80">
              Tipo de Animación:
            </Text>
            
            <View className="flex-row flex-wrap gap-2">
              {(['slideHorizontal', 'slideVertical', 'fade', 'scale', 'rotate'] as const).map((animation) => (
                <Button
                  key={animation}
                  mode={selectedAnimation === animation ? 'contained' : 'outlined'}
                  onPress={() => setSelectedAnimation(animation)}
                  buttonColor={selectedAnimation === animation ? theme.colors.primary : undefined}
                  textColor={selectedAnimation === animation ? theme.colors.onPrimary : theme.colors.onSurface}
                  style={{ borderColor: theme.colors.onSurface }}
                  className="mb-2"
                >
                  {animation}
                </Button>
              ))}
            </View>
          </View>
          
          <Button
            mode="contained"
            onPress={testScreenConfiguration}
            buttonColor={theme.colors.primary}
            className="mb-2"
          >
            Probar Configuración de Pantalla
          </Button>
        </Card.Content>
      </Card>

      {/* Configuración de transiciones */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            🔄 Configuración de Transiciones
          </Text>
          
          <View className="space-y-3 mb-3">
            <Text variant="bodyMedium" className="text-white/80">
              Tipo de Transición:
            </Text>
            
            <View className="flex-row flex-wrap gap-2">
              {(['modal', 'tab', 'stack'] as const).map((transition) => (
                <Button
                  key={transition}
                  mode={selectedTransition === transition ? 'contained' : 'outlined'}
                  onPress={() => setSelectedTransition(transition)}
                  buttonColor={selectedTransition === transition ? theme.colors.secondary : undefined}
                  textColor={selectedTransition === transition ? theme.colors.onSecondary : theme.colors.onSurface}
                  style={{ borderColor: theme.colors.onSurface }}
                  className="mb-2"
                >
                  {transition}
                </Button>
              ))}
            </View>
          </View>
          
          <Button
            mode="contained"
            onPress={testTransitionConfiguration}
            buttonColor={theme.colors.secondary}
            className="mb-2"
          >
            Probar Configuración de Transición
          </Button>
        </Card.Content>
      </Card>

      {/* Configuración de gesture */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            👆 Configuración de Gesture
          </Text>
          
          <View className="space-y-3 mb-3">
            <View className="flex-row items-center justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Habilitar Gestures
              </Text>
              <Switch
                value={enableGestures}
                onValueChange={setEnableGestures}
                color={theme.colors.primary}
              />
            </View>
          </View>
          
          <Button
            mode="contained"
            onPress={testGestureConfiguration}
            buttonColor={theme.colors.tertiary}
            className="mb-2"
          >
            Probar Configuración de Gesture
          </Button>
        </Card.Content>
      </Card>

      {/* Configuración de header */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            📋 Configuración de Header
          </Text>
          
          <Button
            mode="contained"
            onPress={testHeaderConfiguration}
            buttonColor={theme.colors.primary}
            className="mb-2"
          >
            Probar Configuración de Header
          </Button>
          
          <Text variant="bodySmall" className="text-white/60">
            Configura header transparente con título grande
          </Text>
        </Card.Content>
      </Card>

      {/* Configuración de card */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            🃏 Configuración de Card
          </Text>
          
          <Button
            mode="contained"
            onPress={testCardConfiguration}
            buttonColor={theme.colors.secondary}
            className="mb-2"
          >
            Probar Configuración de Card
          </Button>
          
          <Text variant="bodySmall" className="text-white/60">
            Configura card con sombras y bordes redondeados
          </Text>
        </Card.Content>
      </Card>

      {/* Configuración de rendimiento */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            ⚡ Configuración de Rendimiento
          </Text>
          
          <View className="space-y-3 mb-3">
            <View className="flex-row items-center justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Habilitar Optimizaciones
              </Text>
              <Switch
                value={enableOptimizations}
                onValueChange={setEnableOptimizations}
                color={theme.colors.primary}
              />
            </View>
          </View>
          
          <View className="space-y-2">
            <Button
              mode="contained"
              onPress={testPerformanceConfiguration}
              buttonColor={theme.colors.error}
              className="mb-2"
            >
              Probar Configuración de Rendimiento
            </Button>
            
            <Button
              mode="outlined"
              onPress={enableOptimizations}
              textColor={theme.colors.onSurface}
              style={{ borderColor: theme.colors.onSurface }}
              className="mb-2"
            >
              Habilitar Optimizaciones
            </Button>
            
            <Button
              mode="outlined"
              onPress={clearMemory}
              textColor={theme.colors.onSurface}
              style={{ borderColor: theme.colors.onSurface }}
            >
              Limpiar Memoria
            </Button>
          </View>
        </Card.Content>
      </Card>

      <Divider className="my-4" />

      {/* Debugging */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            🐛 Debugging
          </Text>
          
          <View className="space-y-3 mb-3">
            <View className="flex-row items-center justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Mostrar Información de Debug
              </Text>
              <Switch
                value={showDebugInfo}
                onValueChange={setShowDebugInfo}
                color={theme.colors.primary}
              />
            </View>
          </View>
          
          <Button
            mode="contained"
            onPress={showDebugInformation}
            buttonColor={theme.colors.tertiary}
            className="mb-2"
          >
            Mostrar Información de Debug
          </Button>
          
          <Text variant="bodySmall" className="text-white/60">
            Muestra información detallada en la consola
          </Text>
        </Card.Content>
      </Card>

      {/* Información adicional */}
      <Card className="card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            📚 Información Adicional
          </Text>
          
          <View className="space-y-2">
            <Text variant="bodySmall" className="text-white/60">
              • React Native Screens optimiza el rendimiento usando componentes nativos
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Reduce el uso de memoria y mejora las animaciones
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Compatible con React Navigation y otras librerías de navegación
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Configuración específica por plataforma (iOS/Android)
            </Text>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default ScreensExample
