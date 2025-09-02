import React, { useState, useEffect } from 'react'
import { View, ScrollView, Alert, Animated } from 'react-native'
import { Text, Card, Button, useTheme, Divider, Switch } from 'react-native-paper'
import { GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler'
import { 
  useGestureHandler, 
  usePanGesture, 
  useTapGesture, 
  usePinchRotationGesture,
  useGestureDebug 
} from '../hooks/useGestureHandler'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const GestureHandlerExample: React.FC = () => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  
  // Hooks de Gesture Handler
  const gestureHandler = useGestureHandler()
  const panGesture = usePanGesture()
  const tapGesture = useTapGesture()
  const pinchRotationGesture = usePinchRotationGesture()
  const gestureDebug = useGestureDebug()
  
  // Estados locales
  const [selectedGesture, setSelectedGesture] = useState<'pan' | 'tap' | 'longPress' | 'pinch' | 'rotation' | 'fling'>('pan')
  const [enableGestures, setEnableGestures] = useState(true)
  const [showDebugInfo, setShowDebugInfo] = useState(false)
  const [gestureLog, setGestureLog] = useState<string[]>([])

  // Animaciones para demostrar gestos
  const translateX = new Animated.Value(0)
  const translateY = new Animated.Value(0)
  const scale = new Animated.Value(1)
  const rotate = new Animated.Value(0)

  // Función para mostrar alerta de éxito
  const showSuccess = (message: string) => {
    Alert.alert('✅ Éxito', message)
  }

  // Función para mostrar alerta de error
  const showError = (message: string) => {
    Alert.alert('❌ Error', message)
  }

  // Función para agregar log de gestos
  const addGestureLog = (message: string) => {
    setGestureLog(prev => [...prev.slice(-9), `${new Date().toLocaleTimeString()}: ${message}`])
  }

  // Función para probar gesto de pan
  const testPanGesture = async () => {
    try {
      const panGesture = gestureHandler.createPanGesture(
        (event) => {
          addGestureLog('Pan iniciado')
          showSuccess('Gesto de Pan iniciado')
        },
        (event) => {
          addGestureLog(`Pan actualizado: x=${event.translationX.toFixed(2)}, y=${event.translationY.toFixed(2)}`)
        },
        (event) => {
          addGestureLog('Pan terminado')
          showSuccess('Gesto de Pan completado')
        }
      )
      
      showSuccess('Gesto de Pan configurado')
      console.log('Gesto de Pan:', panGesture)
    } catch (error) {
      showError(`Error configurando gesto de Pan: ${error}`)
    }
  }

  // Función para probar gesto de tap
  const testTapGesture = async () => {
    try {
      const tapGesture = gestureHandler.createTapGesture(
        (event) => {
          addGestureLog('Tap detectado')
          showSuccess('Tap detectado')
        },
        (event) => {
          addGestureLog('Double tap detectado')
          showSuccess('Double Tap detectado')
        },
        (event) => {
          addGestureLog('Triple tap detectado')
          showSuccess('Triple Tap detectado')
        }
      )
      
      showSuccess('Gesto de Tap configurado')
      console.log('Gesto de Tap:', tapGesture)
    } catch (error) {
      showError(`Error configurando gesto de Tap: ${error}`)
    }
  }

  // Función para probar gesto de long press
  const testLongPressGesture = async () => {
    try {
      const longPressGesture = gestureHandler.createLongPressGesture(
        (event) => {
          addGestureLog('Long Press detectado')
          showSuccess('Long Press detectado')
        },
        (event) => {
          addGestureLog('Long Press iniciado')
        },
        (event) => {
          addGestureLog('Long Press terminado')
        }
      )
      
      showSuccess('Gesto de Long Press configurado')
      console.log('Gesto de Long Press:', longPressGesture)
    } catch (error) {
      showError(`Error configurando gesto de Long Press: ${error}`)
    }
  }

  // Función para probar gesto de pinch
  const testPinchGesture = async () => {
    try {
      const pinchGesture = gestureHandler.createPinchGesture(
        (event) => {
          addGestureLog('Pinch iniciado')
          showSuccess('Pinch iniciado')
        },
        (event) => {
          addGestureLog(`Pinch actualizado: scale=${event.scale.toFixed(2)}`)
        },
        (event) => {
          addGestureLog('Pinch terminado')
          showSuccess('Pinch completado')
        }
      )
      
      showSuccess('Gesto de Pinch configurado')
      console.log('Gesto de Pinch:', pinchGesture)
    } catch (error) {
      showError(`Error configurando gesto de Pinch: ${error}`)
    }
  }

  // Función para probar gesto de rotación
  const testRotationGesture = async () => {
    try {
      const rotationGesture = gestureHandler.createRotationGesture(
        (event) => {
          addGestureLog('Rotación iniciada')
          showSuccess('Rotación iniciada')
        },
        (event) => {
          addGestureLog(`Rotación actualizada: rotation=${event.rotation.toFixed(2)}`)
        },
        (event) => {
          addGestureLog('Rotación terminada')
          showSuccess('Rotación completada')
        }
      )
      
      showSuccess('Gesto de Rotación configurado')
      console.log('Gesto de Rotación:', rotationGesture)
    } catch (error) {
      showError(`Error configurando gesto de Rotación: ${error}`)
    }
  }

  // Función para probar gesto de fling
  const testFlingGesture = async () => {
    try {
      const flingGesture = gestureHandler.createFlingGesture(
        (event) => {
          addGestureLog(`Fling detectado: velocity=${event.velocityX.toFixed(2)}, ${event.velocityY.toFixed(2)}`)
          showSuccess('Fling detectado')
        }
      )
      
      showSuccess('Gesto de Fling configurado')
      console.log('Gesto de Fling:', flingGesture)
    } catch (error) {
      showError(`Error configurando gesto de Fling: ${error}`)
    }
  }

  // Función para probar gesto de force touch (solo iOS)
  const testForceTouchGesture = async () => {
    try {
      const forceTouchGesture = gestureHandler.createForceTouchGesture(
        (event) => {
          addGestureLog(`Force Touch detectado: force=${event.force.toFixed(2)}`)
          showSuccess('Force Touch detectado')
        }
      )
      
      if (forceTouchGesture) {
        showSuccess('Gesto de Force Touch configurado')
        console.log('Gesto de Force Touch:', forceTouchGesture)
      } else {
        showError('Force Touch no está disponible en esta plataforma')
      }
    } catch (error) {
      showError(`Error configurando gesto de Force Touch: ${error}`)
    }
  }

  // Función para probar gestos simultáneos
  const testSimultaneousGestures = async () => {
    try {
      const panGesture = gestureHandler.createPanGesture()
      const pinchGesture = gestureHandler.createPinchGesture()
      
      const simultaneousGesture = gestureHandler.createSimultaneousGestures(
        [panGesture, pinchGesture],
        (event) => {
          addGestureLog('Gestos simultáneos iniciados')
          showSuccess('Gestos simultáneos iniciados')
        },
        (event) => {
          addGestureLog('Gestos simultáneos actualizados')
        },
        (event) => {
          addGestureLog('Gestos simultáneos terminados')
          showSuccess('Gestos simultáneos completados')
        }
      )
      
      showSuccess('Gestos simultáneos configurados')
      console.log('Gestos simultáneos:', simultaneousGesture)
    } catch (error) {
      showError(`Error configurando gestos simultáneos: ${error}`)
    }
  }

  // Función para mostrar información de debugging
  const showDebugInformation = () => {
    try {
      gestureDebug.logDebugInfo()
      gestureDebug.logGestureState()
      gestureDebug.logPlatformConfig()
      
      const debugInfo = gestureHandler.getDebugInfo()
      console.log('📊 Información completa de Gesture Handler:', debugInfo)
      
      showSuccess('Información de debugging mostrada en consola')
    } catch (error) {
      showError(`Error mostrando información de debugging: ${error}`)
    }
  }

  // Función para limpiar estado de gestos
  const clearGestureState = () => {
    try {
      gestureHandler.clearGestureState()
      setGestureLog([])
      showSuccess('Estado de gestos limpiado')
    } catch (error) {
      showError(`Error limpiando estado de gestos: ${error}`)
    }
  }

  // Crear gesto de demostración
  const demoGesture = gestureHandler.createPanGesture(
    (event) => {
      addGestureLog('Demo: Pan iniciado')
    },
    (event) => {
      translateX.setValue(event.translationX)
      translateY.setValue(event.translationY)
      addGestureLog(`Demo: Pan - x=${event.translationX.toFixed(2)}, y=${event.translationY.toFixed(2)}`)
    },
    (event) => {
      addGestureLog('Demo: Pan terminado')
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
      }).start()
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start()
    }
  )

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ScrollView className="flex-1 p-5">
        <Card className="card-glass mb-6">
          <Card.Content className="p-4">
            <Text variant="headlineSmall" className="text-white mb-4 text-center">
              React Native Gesture Handler - Ejemplos
            </Text>
            
            <Text variant="bodyMedium" className="text-white/80 mb-4">
              Este componente demuestra el uso de react-native-gesture-handler para manejar gestos avanzados.
            </Text>

            <View className="space-y-2">
              <Text variant="bodySmall" className="text-white/60">
                • Gestos nativos de alta performance
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Configuración específica por plataforma
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Gestos simultáneos y secuenciales
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Integración con animaciones nativas
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Estado del gesto */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📊 Estado del Gesto
            </Text>
            
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Activo:
                </Text>
                <Text variant="bodyMedium" className={gestureHandler.gestureState.isActive ? 'text-green-400' : 'text-red-400'}>
                  {gestureHandler.gestureState.isActive ? '✅ Sí' : '❌ No'}
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Reconocido:
                </Text>
                <Text variant="bodyMedium" className={gestureHandler.gestureState.isRecognized ? 'text-green-400' : 'text-red-400'}>
                  {gestureHandler.gestureState.isRecognized ? '✅ Sí' : '❌ No'}
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Gesto Actual:
                </Text>
                <Text variant="bodyMedium" className="text-white">
                  {gestureHandler.gestureState.currentGesture || 'Ninguno'}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Configuración de gestos */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              ⚙️ Configuración de Gestos
            </Text>
            
            <View className="space-y-3 mb-3">
              <View className="flex-row items-center justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Habilitar Gestos
                </Text>
                <Switch
                  value={enableGestures}
                  onValueChange={setEnableGestures}
                  color={theme.colors.primary}
                />
              </View>
            </View>
            
            <Text variant="bodySmall" className="text-white/60">
              Controla si los gestos están habilitados globalmente
            </Text>
          </Card.Content>
        </Card>

        {/* Pruebas de gestos */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🎯 Pruebas de Gestos
            </Text>
            
            <View className="space-y-2">
              <Button
                mode="contained"
                onPress={testPanGesture}
                buttonColor={theme.colors.primary}
                className="mb-2"
              >
                Probar Gesto de Pan
              </Button>
              
              <Button
                mode="contained"
                onPress={testTapGesture}
                buttonColor={theme.colors.secondary}
                className="mb-2"
              >
                Probar Gesto de Tap
              </Button>
              
              <Button
                mode="contained"
                onPress={testLongPressGesture}
                buttonColor={theme.colors.tertiary}
                className="mb-2"
              >
                Probar Gesto de Long Press
              </Button>
              
              <Button
                mode="contained"
                onPress={testPinchGesture}
                buttonColor={theme.colors.error}
                className="mb-2"
              >
                Probar Gesto de Pinch
              </Button>
              
              <Button
                mode="contained"
                onPress={testRotationGesture}
                buttonColor={theme.colors.primary}
                className="mb-2"
              >
                Probar Gesto de Rotación
              </Button>
              
              <Button
                mode="contained"
                onPress={testFlingGesture}
                buttonColor={theme.colors.secondary}
                className="mb-2"
              >
                Probar Gesto de Fling
              </Button>
              
              <Button
                mode="contained"
                onPress={testForceTouchGesture}
                buttonColor={theme.colors.tertiary}
                className="mb-2"
              >
                Probar Gesto de Force Touch
              </Button>
              
              <Button
                mode="contained"
                onPress={testSimultaneousGestures}
                buttonColor={theme.colors.error}
              >
                Probar Gestos Simultáneos
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Demo interactivo */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🎮 Demo Interactivo
            </Text>
            
            <GestureDetector gesture={demoGesture}>
              <Animated.View
                style={{
                  width: 100,
                  height: 100,
                  backgroundColor: theme.colors.primary,
                  borderRadius: 50,
                  justifyContent: 'center',
                  alignItems: 'center',
                  transform: [
                    { translateX },
                    { translateY },
                  ],
                }}
                className="self-center mb-4"
              >
                <Text className="text-white font-bold">👆</Text>
              </Animated.View>
            </GestureDetector>
            
            <Text variant="bodySmall" className="text-white/60 text-center">
              Toca y arrastra el círculo para probar el gesto de Pan
            </Text>
          </Card.Content>
        </Card>

        {/* Log de gestos */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📝 Log de Gestos
            </Text>
            
            <View className="bg-black/20 p-3 rounded-lg mb-3">
              <ScrollView style={{ maxHeight: 150 }}>
                {gestureLog.map((log, index) => (
                  <Text key={index} variant="bodySmall" className="text-white/80 mb-1">
                    {log}
                  </Text>
                ))}
              </ScrollView>
            </View>
            
            <Button
              mode="outlined"
              onPress={clearGestureState}
              textColor={theme.colors.onSurface}
              style={{ borderColor: theme.colors.onSurface }}
            >
              Limpiar Log
            </Button>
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
                • React Native Gesture Handler proporciona gestos nativos de alta performance
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Compatible con React Navigation y otras librerías de navegación
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Soporte para gestos simultáneos y secuenciales
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Integración nativa con animaciones y transiciones
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Configuración específica por plataforma (iOS/Android)
              </Text>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </GestureHandlerRootView>
  )
}

export default GestureHandlerExample
