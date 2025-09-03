import React, { useState, useEffect } from 'react'
import { View, ScrollView, Alert } from 'react-native'
import { Text, Card, Button, useTheme, Divider, Switch } from 'react-native-paper'
import { SafeAreaView } from 'react-native-safe-area-context'
import { 
  useSafeArea, 
  useMainScreenSafeArea, 
  useModalSafeArea, 
  useTabsSafeArea, 
  useHeaderSafeArea,
  useSafeAreaDebug 
} from '../hooks/useSafeArea'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const SafeAreaExample: React.FC = () => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  
  // Hooks de Safe Area
  const safeArea = useSafeArea()
  const mainScreenSafeArea = useMainScreenSafeArea()
  const modalSafeArea = useModalSafeArea()
  const tabsSafeArea = useTabsSafeArea()
  const headerSafeArea = useHeaderSafeArea()
  const safeAreaDebug = useSafeAreaDebug()
  
  // Estado local
  const [selectedTheme, setSelectedTheme] = useState<'light' | 'dark'>('light')
  const [selectedScreenType, setSelectedScreenType] = useState<'main' | 'modal' | 'tabs' | 'header'>('main')
  const [showDebugInfo, setShowDebugInfo] = useState(false)

  // Función para mostrar alerta de éxito
  const showSuccess = (message: string) => {
    Alert.alert('✅ Éxito', message)
  }

  // Función para mostrar alerta de error
  const showError = (message: string) => {
    Alert.alert('❌ Error', message)
  }

  // Función para probar estilos de contenedor
  const testContainerStyles = async () => {
    try {
      const styles = safeArea.getContainerStyles(selectedScreenType, selectedTheme, {
        borderWidth: 2,
        borderColor: theme.colors.primary,
      })
      
      showSuccess(`Estilos de contenedor aplicados para ${selectedScreenType}`)
      console.log('Estilos de contenedor:', styles)
    } catch (error) {
      showError(`Error aplicando estilos de contenedor: ${error}`)
    }
  }

  // Función para probar estilos de contenido
  const testContentStyles = async () => {
    try {
      const styles = safeArea.getContentStyles(selectedScreenType, selectedTheme, {
        backgroundColor: theme.colors.surface,
        borderRadius: 8,
      })
      
      showSuccess(`Estilos de contenido aplicados para ${selectedScreenType}`)
      console.log('Estilos de contenido:', styles)
    } catch (error) {
      showError(`Error aplicando estilos de contenido: ${error}`)
    }
  }

  // Función para probar estilos específicos
  const testSpecificStyles = async () => {
    try {
      let styles
      
      switch (selectedScreenType) {
        case 'main':
          styles = mainScreenSafeArea.getMainScreenStyles(selectedTheme, {
            backgroundColor: theme.colors.primary,
          })
          break
        case 'modal':
          styles = modalSafeArea.getModalStyles(selectedTheme, {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
          })
          break
        case 'tabs':
          styles = tabsSafeArea.getTabsStyles(selectedTheme, {
            backgroundColor: theme.colors.secondary,
          })
          break
        case 'header':
          styles = headerSafeArea.getHeaderStyles(selectedTheme, {
            backgroundColor: theme.colors.tertiary,
          })
          break
      }
      
      showSuccess(`Estilos específicos aplicados para ${selectedScreenType}`)
      console.log('Estilos específicos:', styles)
    } catch (error) {
      showError(`Error aplicando estilos específicos: ${error}`)
    }
  }

  // Función para probar espaciado responsivo
  const testResponsiveSpacing = async () => {
    try {
      const padding = safeArea.getResponsivePadding()
      const margins = safeArea.getResponsiveMargins()
      const borderRadius = safeArea.getResponsiveBorderRadiusConfig()
      
      showSuccess('Espaciado responsivo calculado')
      console.log('Padding responsivo:', padding)
      console.log('Márgenes responsivos:', margins)
      console.log('Bordes redondeados responsivos:', borderRadius)
    } catch (error) {
      showError(`Error calculando espaciado responsivo: ${error}`)
    }
  }

  // Función para mostrar información de debugging
  const showDebugInformation = () => {
    try {
      safeAreaDebug.logDebugInfo()
      safeAreaDebug.logInsets()
      safeAreaDebug.logDeviceInfo()
      
      const debugInfo = safeArea.getDebugInfo()
      console.log('📊 Información completa de Safe Area:', debugInfo)
      
      showSuccess('Información de debugging mostrada en consola')
    } catch (error) {
      showError(`Error mostrando información de debugging: ${error}`)
    }
  }

  // Función para probar configuración de Safe Area
  const testSafeAreaConfiguration = async () => {
    try {
      const screenSafeArea = safeArea.getScreenSafeArea(selectedScreenType)
      const platformConfig = safeArea.platformConfig
      
      showSuccess('Configuración de Safe Area obtenida')
      console.log('Safe Area para pantalla:', screenSafeArea)
      console.log('Configuración de plataforma:', platformConfig)
    } catch (error) {
      showError(`Error obteniendo configuración de Safe Area: ${error}`)
    }
  }

  return (
    <SafeAreaView style={safeArea.getContainerStyles('main', selectedTheme)}>
      <ScrollView className="flex-1 p-5">
        <Card className="card-glass mb-6">
          <Card.Content className="p-4">
            <Text variant="headlineSmall" className="text-white mb-4 text-center">
              Safe Area Context - Ejemplos
            </Text>
            
            <Text variant="bodyMedium" className="text-white/80 mb-4">
              Este componente demuestra el uso de react-native-safe-area-context para manejar áreas seguras.
            </Text>

            <View className="space-y-2">
              <Text variant="bodySmall" className="text-white/60">
                • Manejo de áreas seguras por plataforma
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Estilos responsivos y adaptativos
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Configuración específica por tipo de pantalla
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Detección automática de dispositivos
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Información del dispositivo */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📱 Información del Dispositivo
            </Text>
            
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Plataforma:
                </Text>
                <Text variant="bodyMedium" className="text-white">
                  {safeArea.deviceInfo.platform}
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Dimensiones:
                </Text>
                <Text variant="bodyMedium" className="text-white">
                  {safeArea.deviceInfo.width} x {safeArea.deviceInfo.height}
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  iPhone con Notch:
                </Text>
                <Text variant="bodyMedium" className={safeArea.deviceInfo.isIPhoneWithNotch ? 'text-green-400' : 'text-red-400'}>
                  {safeArea.deviceInfo.isIPhoneWithNotch ? '✅ Sí' : '❌ No'}
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  iPad:
                </Text>
                <Text variant="bodyMedium" className={safeArea.deviceInfo.isIPad ? 'text-green-400' : 'text-red-400'}>
                  {safeArea.deviceInfo.isIPad ? '✅ Sí' : '❌ No'}
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Tamaño de Pantalla:
                </Text>
                <Text variant="bodyMedium" className="text-white">
                  {safeArea.deviceInfo.isSmallScreen ? 'Pequeña' : 
                   safeArea.deviceInfo.isMediumScreen ? 'Mediana' :
                   safeArea.deviceInfo.isLargeScreen ? 'Grande' :
                   safeArea.deviceInfo.isXLargeScreen ? 'Extra Grande' : 'Desconocido'}
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Insets de Safe Area */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📏 Insets de Safe Area
            </Text>
            
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Top:
                </Text>
                <Text variant="bodyMedium" className="text-white">
                  {safeArea.insets.top}px
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Bottom:
                </Text>
                <Text variant="bodyMedium" className="text-white">
                  {safeArea.insets.bottom}px
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Left:
                </Text>
                <Text variant="bodyMedium" className="text-white">
                  {safeArea.insets.left}px
                </Text>
              </View>
              
              <View className="flex-row justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Right:
                </Text>
                <Text variant="bodyMedium" className="text-white">
                  {safeArea.insets.right}px
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Configuración de tema */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🎨 Configuración de Tema
            </Text>
            
            <View className="space-y-3 mb-3">
              <View className="flex-row items-center justify-between">
                <Text variant="bodyMedium" className="text-white/80">
                  Tema Seleccionado
                </Text>
                <View className="flex-row space-x-2">
                  <Button
                    mode={selectedTheme === 'light' ? 'contained' : 'outlined'}
                    onPress={() => setSelectedTheme('light')}
                    buttonColor={selectedTheme === 'light' ? theme.colors.primary : undefined}
                    textColor={selectedTheme === 'light' ? theme.colors.onPrimary : theme.colors.onSurface}
                    style={{ borderColor: theme.colors.onSurface }}
                  >
                    Claro
                  </Button>
                  <Button
                    mode={selectedTheme === 'dark' ? 'contained' : 'outlined'}
                    onPress={() => setSelectedTheme('dark')}
                    buttonColor={selectedTheme === 'dark' ? theme.colors.primary : undefined}
                    textColor={selectedTheme === 'dark' ? theme.colors.onPrimary : theme.colors.onSurface}
                    style={{ borderColor: theme.colors.onSurface }}
                  >
                    Oscuro
                  </Button>
                </View>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Configuración de tipo de pantalla */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📱 Tipo de Pantalla
            </Text>
            
            <View className="space-y-3 mb-3">
              <Text variant="bodyMedium" className="text-white/80">
                Tipo Seleccionado:
              </Text>
              
              <View className="flex-row flex-wrap gap-2">
                {(['main', 'modal', 'tabs', 'header'] as const).map((screenType) => (
                  <Button
                    key={screenType}
                    mode={selectedScreenType === screenType ? 'contained' : 'outlined'}
                    onPress={() => setSelectedScreenType(screenType)}
                    buttonColor={selectedScreenType === screenType ? theme.colors.secondary : undefined}
                    textColor={selectedScreenType === screenType ? theme.colors.onSecondary : theme.colors.onSurface}
                    style={{ borderColor: theme.colors.onSurface }}
                    className="mb-2"
                  >
                    {screenType}
                  </Button>
                ))}
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Pruebas de estilos */}
        <Card className="card-glass mb-4">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🎨 Pruebas de Estilos
            </Text>
            
            <View className="space-y-2">
              <Button
                mode="contained"
                onPress={testContainerStyles}
                buttonColor={theme.colors.primary}
                className="mb-2"
              >
                Probar Estilos de Contenedor
              </Button>
              
              <Button
                mode="contained"
                onPress={testContentStyles}
                buttonColor={theme.colors.secondary}
                className="mb-2"
              >
                Probar Estilos de Contenido
              </Button>
              
              <Button
                mode="contained"
                onPress={testSpecificStyles}
                buttonColor={theme.colors.tertiary}
                className="mb-2"
              >
                Probar Estilos Específicos
              </Button>
              
              <Button
                mode="contained"
                onPress={testResponsiveSpacing}
                buttonColor={theme.colors.error}
                className="mb-2"
              >
                Probar Espaciado Responsivo
              </Button>
              
              <Button
                mode="contained"
                onPress={testSafeAreaConfiguration}
                buttonColor={theme.colors.primary}
              >
                Probar Configuración de Safe Area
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
                • Safe Area Context maneja automáticamente las áreas seguras
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Detecta notches, home indicators y status bars
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Configuración específica por plataforma (iOS/Android)
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Estilos responsivos para diferentes tamaños de pantalla
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                • Hooks especializados para diferentes tipos de pantalla
              </Text>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SafeAreaExample
