import React, { useState, useEffect } from 'react'
import { View, ScrollView, Alert, Animated } from 'react-native'
import { Text, Card, Button, useTheme, Divider, Switch } from 'react-native-paper'
import AnimatedView from 'react-native-reanimated'
import { 
  useReanimated, 
  useEntranceAnimation, 
  useInteractionAnimation,
  useSensorAnimation,
  useReanimatedDebug 
} from '../hooks/useReanimated'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const ReanimatedExample: React.FC = () => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  
  // Hooks de Reanimated
  const reanimated = useReanimated()
  const entranceAnimation = useEntranceAnimation()
  const interactionAnimation = useInteractionAnimation()
  const sensorAnimation = useSensorAnimation()
  const reanimatedDebug = useReanimatedDebug()
  
  // Estados locales
  const [selectedAnimation, setSelectedAnimation] = useState<'timing' | 'spring' | 'entrance' | 'interaction' | 'sensor'>('timing')
  const [enableAnimations, setEnableAnimations] = useState(true)
  const [showDebugInfoState, setShowDebugInfoState] = useState(false)
  const [animationLog, setAnimationLog] = useState<string[]>([])

  // Valores compartidos para animaciones
  const opacityValue = reanimated.createSharedValue(0, 'opacity')
  const scaleValue = reanimated.createSharedValue(0.8, 'scale')
  const translateYValue = reanimated.createSharedValue(50, 'translateY')
  const translateXValue = reanimated.createSharedValue(50, 'translateX')
  const rotateValue = reanimated.createSharedValue(0, 'rotate')
  const backgroundColorValue = reanimated.createSharedValue(0, 'backgroundColor')

  // Estilos animados
  const opacityStyle = reanimated.createAnimatedStyle(opacityValue, { opacity: true })
  const scaleStyle = reanimated.createAnimatedStyle(scaleValue, { scale: true })
  const translateYStyle = reanimated.createAnimatedStyle(translateYValue, { translateY: true })
  const translateXStyle = reanimated.createAnimatedStyle(translateXValue, { translateX: true })
  const rotateStyle = reanimated.createAnimatedStyle(rotateValue, { rotate: true })
  const backgroundColorStyle = reanimated.createAnimatedStyle(backgroundColorValue, { backgroundColor: true })

  // Función para mostrar alerta de éxito
  const showSuccess = (message: string) => {
    Alert.alert('✅ Éxito', message)
  }

  // Función para mostrar alerta de error
  const showError = (message: string) => {
    Alert.alert('❌ Error', message)
  }

  // Función para agregar log de animaciones
  const addAnimationLog = (message: string) => {
    setAnimationLog(prev => [...prev.slice(-9), `${new Date().toLocaleTimeString()}: ${message}`])
  }

  // Función para probar animación de timing
  const testTimingAnimation = async () => {
    try {
      reanimated.createTimingAnimationValue(
        opacityValue,
        1,
        'normal',
        () => {
          addAnimationLog('Animación de timing completada')
          showSuccess('Animación de Timing completada')
        }
      )
      
      addAnimationLog('Animación de timing iniciada')
      showSuccess('Animación de Timing iniciada')
    } catch (error) {
      showError(`Error en animación de timing: ${error}`)
    }
  }

  // Función para probar animación de spring
  const testSpringAnimation = async () => {
    try {
      reanimated.createSpringAnimationValue(
        scaleValue,
        1,
        'medium',
        () => {
          addAnimationLog('Animación de spring completada')
          showSuccess('Animación de Spring completada')
        }
      )
      
      addAnimationLog('Animación de spring iniciada')
      showSuccess('Animación de Spring iniciada')
    } catch (error) {
      showError(`Error en animación de spring: ${error}`)
    }
  }

  // Función para probar animación de entrada
  const testEntranceAnimation = async () => {
    try {
      entranceAnimation.createFadeIn(
        opacityValue,
        () => {
          addAnimationLog('Animación de entrada completada')
          showSuccess('Animación de Entrada completada')
        }
      )
      
      addAnimationLog('Animación de entrada iniciada')
      showSuccess('Animación de Entrada iniciada')
    } catch (error) {
      showError(`Error en animación de entrada: ${error}`)
    }
  }

  // Función para probar animación de interacción
  const testInteractionAnimation = async () => {
    try {
      interactionAnimation.createPulse(
        scaleValue,
        () => {
          addAnimationLog('Animación de interacción completada')
          showSuccess('Animación de Interacción completada')
        }
      )
      
      addAnimationLog('Animación de interacción iniciada')
      showSuccess('Animación de Interacción iniciada')
    } catch (error) {
      showError(`Error en animación de interacción: ${error}`)
    }
  }

  // Función para probar sensor
  const testSensorAnimation = async () => {
    try {
      const gyroscope = sensorAnimation.createGyroscope((data) => {
        addAnimationLog(`Gyroscope: x=${data.x.toFixed(2)}, y=${data.y.toFixed(2)}, z=${data.z.toFixed(2)}`)
      })
      
      addAnimationLog('Sensor de giroscopio activado')
      showSuccess('Sensor de Giroscopio activado')
    } catch (error) {
      showError(`Error en sensor: ${error}`)
    }
  }

  // Función para resetear animaciones
  const resetAnimations = () => {
    opacityValue.value = 0
    scaleValue.value = 0.8
    translateYValue.value = 50
    translateXValue.value = 50
    rotateValue.value = 0
    backgroundColorValue.value = 0
    
    addAnimationLog('Animaciones reseteadas')
    showSuccess('Animaciones reseteadas')
  }

  // Función para mostrar información de debug
  const showDebugInfo = () => {
    reanimatedDebug.logDebugInfo()
    reanimatedDebug.logSharedValues()
    reanimatedDebug.logPlatformConfig()
    
    addAnimationLog('Información de debug mostrada')
    showSuccess('Información de Debug mostrada en consola')
  }

  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Card style={{ marginBottom: 20 }}>
        <Card.Content style={{ padding: 20 }}>
          <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, marginBottom: 16, textAlign: 'center' }}>
            🎬 React Native Reanimated
          </Text>
          
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC', marginBottom: 16 }}>
            Demostración de animaciones fluidas y de alto rendimiento con React Native Reanimated
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Animaciones de timing y spring
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Animaciones de entrada y salida
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Animaciones de interacción
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Sensores y eventos
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 20 }}>
        <Card.Content style={{ padding: 20 }}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Estado de Animaciones
          </Text>

          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Animaciones habilitadas:
              </Text>
              <Text variant="bodyMedium" style={{ color: enableAnimations ? '#4CAF50' : '#F44336' }}>
                {enableAnimations ? 'Activado' : 'Desactivado'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Debug habilitado:
              </Text>
              <Text variant="bodyMedium" style={{ color: showDebugInfoState ? '#4CAF50' : '#F44336' }}>
                {showDebugInfoState ? 'Activado' : 'Desactivado'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Animación seleccionada:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.primary }}>
                {selectedAnimation}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Valores compartidos:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface }}>
                {reanimated.getDebugInfo().sharedValuesCount}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 20 }}>
        <Card.Content style={{ padding: 20 }}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Controles
          </Text>

          <View style={{ gap: 12, marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Habilitar animaciones
              </Text>
              <Switch
                value={enableAnimations}
                onValueChange={setEnableAnimations}
                color={theme.colors.primary}
              />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Mostrar debug
              </Text>
              <Switch
                value={showDebugInfoState}
                onValueChange={setShowDebugInfoState}
                color={theme.colors.primary}
              />
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <Button
              mode="contained"
              onPress={testTimingAnimation}
              buttonColor={theme.colors.primary}
              style={{ marginBottom: 8 }}
              disabled={!enableAnimations}
            >
              Probar Timing
            </Button>

            <Button
              mode="contained"
              onPress={testSpringAnimation}
              buttonColor={theme.colors.secondary}
              style={{ marginBottom: 8 }}
              disabled={!enableAnimations}
            >
              Probar Spring
            </Button>

            <Button
              mode="contained"
              onPress={testEntranceAnimation}
              buttonColor="#4CAF50"
              style={{ marginBottom: 8 }}
              disabled={!enableAnimations}
            >
              Probar Entrada
            </Button>

            <Button
              mode="contained"
              onPress={testInteractionAnimation}
              buttonColor="#FF9800"
              style={{ marginBottom: 8 }}
              disabled={!enableAnimations}
            >
              Probar Interacción
            </Button>

            <Button
              mode="contained"
              onPress={testSensorAnimation}
              buttonColor="#9C27B0"
              style={{ marginBottom: 8 }}
              disabled={!enableAnimations}
            >
              Probar Sensor
            </Button>

            <Button
              mode="contained"
              onPress={resetAnimations}
              buttonColor="#F44336"
              style={{ marginBottom: 8 }}
            >
              Resetear
            </Button>

            <Button
              mode="contained"
              onPress={showDebugInfo}
              buttonColor="#607D8B"
              style={{ marginBottom: 8 }}
            >
              Debug Info
            </Button>
          </View>
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 20 }}>
        <Card.Content style={{ padding: 20 }}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Vista Animada
          </Text>

                      <View
            style={[
              {
                width: 200,
                height: 200,
                backgroundColor: theme.colors.primary,
                borderRadius: 20,
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
                marginBottom: 16,
              },
              opacityStyle,
              scaleStyle,
              translateYStyle,
              translateXStyle,
              rotateStyle,
              backgroundColorStyle,
            ]}
          >
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 24 }}>🎬</Text>
          </View>

          <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99', textAlign: 'center' }}>
            Esta vista se anima según las configuraciones seleccionadas
          </Text>
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 20 }}>
        <Card.Content style={{ padding: 20 }}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Log de Animaciones
          </Text>

          <View style={{ backgroundColor: 'rgba(0,0,0,0.1)', padding: 12, borderRadius: 8, marginBottom: 12 }}>
            {animationLog.map((log, index) => (
              <Text key={index} variant="bodySmall" style={{ color: theme.colors.onSurface + 'CC', marginBottom: 4 }}>
                {log}
              </Text>
            ))}
            {animationLog.length === 0 && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '66' }}>
                No hay logs de animaciones aún...
              </Text>
            )}
          </View>

          <Button
            mode="outlined"
            onPress={() => setAnimationLog([])}
            style={{ alignSelf: 'center' }}
          >
            Limpiar Logs
          </Button>
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 20 }}>
        <Card.Content style={{ padding: 20 }}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Información del Sistema
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Plataforma: {reanimated.getDebugInfo().platform}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Dimensiones: {reanimated.getDebugInfo().screenDimensions.width}x{reanimated.getDebugInfo().screenDimensions.height}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Valores compartidos: {reanimated.getDebugInfo().sharedValuesCount}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Versión Reanimated: 3.19.1
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Divider style={{ marginVertical: 16 }} />

      <Card>
        <Card.Content style={{ padding: 20 }}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Características Principales
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Animaciones de 60 FPS en el hilo principal
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Soporte para gestos y sensores
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Interpolación avanzada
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
    </ScrollView>
  )
}

export default ReanimatedExample
