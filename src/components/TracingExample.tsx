import React, { useEffect } from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, Button, useTheme, Divider } from 'react-native-paper'
import { useSentryTracing } from '../hooks/useSentryTracing'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'
import { electricityAPI } from '../services/api'

const TracingExample: React.FC = () => {
  const theme = useTheme()
  const tracing = useSentryTracing()
  const { data, isLoading, refetch } = useElectricityWithZustand()

  // Ejemplo de tracing de carga de datos
  useEffect(() => {
    const loadDataWithTracing = async () => {
      await tracing.measureDataLoading('electricity', async () => {
        await refetch()
      })
    }

    loadDataWithTracing()
  }, [tracing, refetch])

  // Función para probar tracing de API
  const testApiTracing = async () => {
    await tracing.measureApiCall('/electricity/current', 'GET', async () => {
      return await electricityAPI.getElectricityData()
    })
  }

  // Función para probar tracing de procesamiento
  const testDataProcessing = () => {
    tracing.measureDataProcessing('electricity', () => {
      // Simular procesamiento de datos
      const processedData = {
        ...data,
        processedAt: new Date().toISOString(),
        calculatedValue: (data?.currentPrice || 0) * 1.21, // IVA
      }
      console.log('Datos procesados:', processedData)
    })
  }

  // Función para probar tracing de interacción del usuario
  const testUserInteraction = () => {
    tracing.measureUserInteraction('refresh_data', async () => {
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simular delay
      await refetch()
    })
  }

  // Función para probar tracing de navegación
  const testNavigationTracing = () => {
    tracing.measureNavigation('TracingExample', 'HomeScreen', () => {
      console.log('Navegación simulada a HomeScreen')
    })
  }

  // Función para probar tracing de renderizado de componentes
  const testComponentRender = () => {
    tracing.measureComponentRender('TracingExample', () => {
      console.log('Componente TracingExample renderizado')
    })
  }

  // Función para probar tracing de gráficos
  const testChartRender = () => {
    tracing.measureChartRender('PriceChart', () => {
      console.log('Gráfico de precios renderizado')
    })
  }

  // Función para probar spans anidados
  const testNestedSpans = async () => {
    const transaction = tracing.startTransaction('complex_operation', 'app.operation', 'Operación compleja con múltiples pasos')
    
    try {
      // Primer span: carga de datos
      const dataSpan = tracing.createSpan('complex_operation', 'load_data', 'data.load', 'Cargando datos iniciales')
      await new Promise(resolve => setTimeout(resolve, 500))
      dataSpan?.finish()

      // Segundo span: procesamiento
      const processSpan = tracing.createSpan('complex_operation', 'process_data', 'data.process', 'Procesando datos')
      await new Promise(resolve => setTimeout(resolve, 300))
      processSpan?.finish()

      // Tercer span: validación
      const validationSpan = tracing.createSpan('complex_operation', 'validate_data', 'data.validate', 'Validando datos')
      await new Promise(resolve => setTimeout(resolve, 200))
      validationSpan?.finish()

      transaction.setStatus('ok')
    } catch (error) {
      transaction.setStatus('error')
      throw error
    } finally {
      tracing.finishTransaction('complex_operation')
    }
  }

  // Función para mostrar transacciones activas
  const showActiveTransactions = () => {
    const active = tracing.getActiveTransactions()
    console.log('Transacciones activas:', active)
    alert(`Transacciones activas: ${active.join(', ') || 'Ninguna'}`)
  }

  // Función para limpiar transacciones
  const clearTransactions = () => {
    tracing.clearActiveTransactions()
    console.log('Transacciones limpiadas')
  }

  return (
    <ScrollView className="flex-1 p-5">
      <Card className="card-glass mb-6">
        <Card.Content className="p-4">
          <Text variant="headlineSmall" className="text-white mb-4 text-center">
            Sentry Tracing - Ejemplos
          </Text>
          
          <Text variant="bodyMedium" className="text-white/80 mb-4">
            Este componente demuestra el uso avanzado de Sentry Tracing para monitorear el rendimiento de diferentes operaciones.
          </Text>

          <View className="space-y-2">
            <Text variant="bodySmall" className="text-white/60">
              • Transacciones automáticas para operaciones complejas
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Spans anidados para operaciones detalladas
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Medición de rendimiento de componentes
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Tracking de interacciones del usuario
            </Text>
          </View>
        </Card.Content>
      </Card>

      <View className="space-y-4">
        {/* Sección de API Tracing */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🔌 API Tracing
            </Text>
            <Button
              mode="contained"
              onPress={testApiTracing}
              buttonColor={theme.colors.primary}
              className="mb-2"
            >
              Probar API Tracing
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Mide el tiempo de las llamadas a la API
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Data Processing */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📊 Data Processing
            </Text>
            <Button
              mode="contained"
              onPress={testDataProcessing}
              buttonColor={theme.colors.secondary}
              className="mb-2"
            >
              Probar Data Processing
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Mide el tiempo de procesamiento de datos
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de User Interactions */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              👆 User Interactions
            </Text>
            <Button
              mode="contained"
              onPress={testUserInteraction}
              buttonColor={theme.colors.tertiary}
              className="mb-2"
            >
              Probar User Interaction
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Mide el tiempo de interacciones del usuario
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Navigation */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🧭 Navigation
            </Text>
            <Button
              mode="contained"
              onPress={testNavigationTracing}
              buttonColor={theme.colors.error}
              className="mb-2"
            >
              Probar Navigation Tracing
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Mide el tiempo de navegación entre pantallas
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Component Rendering */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🎨 Component Rendering
            </Text>
            <Button
              mode="contained"
              onPress={testComponentRender}
              buttonColor={theme.colors.primary}
              className="mb-2"
            >
              Probar Component Render
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Mide el tiempo de renderizado de componentes
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Chart Rendering */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📈 Chart Rendering
            </Text>
            <Button
              mode="contained"
              onPress={testChartRender}
              buttonColor={theme.colors.secondary}
              className="mb-2"
            >
              Probar Chart Render
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Mide el tiempo de renderizado de gráficos
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Nested Spans */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🔗 Nested Spans
            </Text>
            <Button
              mode="contained"
              onPress={testNestedSpans}
              buttonColor={theme.colors.tertiary}
              className="mb-2"
            >
              Probar Nested Spans
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Demuestra spans anidados para operaciones complejas
            </Text>
          </Card.Content>
        </Card>

        <Divider className="my-4" />

        {/* Sección de Gestión de Transacciones */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              ⚙️ Gestión de Transacciones
            </Text>
            
            <View className="flex-row space-x-2 mb-3">
              <Button
                mode="outlined"
                onPress={showActiveTransactions}
                textColor={theme.colors.onSurface}
                style={{ flex: 1 }}
              >
                Ver Activas
              </Button>
              <Button
                mode="outlined"
                onPress={clearTransactions}
                textColor={theme.colors.onSurface}
                style={{ flex: 1 }}
              >
                Limpiar
              </Button>
            </View>
            
            <Text variant="bodySmall" className="text-white/60">
              Gestiona las transacciones activas de Sentry
            </Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  )
}

export default TracingExample
