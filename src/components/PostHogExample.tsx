import React, { useEffect } from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, Button, useTheme, Divider, Switch } from 'react-native-paper'
import { usePostHogAnalytics } from '../hooks/usePostHogAnalytics'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const PostHogExample: React.FC = () => {
  const theme = useTheme()
  const analytics = usePostHogAnalytics()
  const { data, isLoading, refetch } = useElectricityWithZustand()

  // Ejemplo de tracking automático de pantalla
  useEffect(() => {
    analytics.registerScreenWithContext('PostHogExample', {
      component: 'analytics_demo',
    })
  }, [analytics])

  // Función para probar eventos de electricidad
  const testElectricityEvent = () => {
    analytics.captureElectricityEvent('price_checked', {
      current_price: data?.currentPrice,
      unit: data?.unit,
      renewable_percentage: data?.renewablePercentage,
    })
  }

  // Función para probar eventos de navegación
  const testNavigationEvent = () => {
    analytics.captureNavigationEvent('PostHogExample', 'HomeScreen', {
      navigation_method: 'button_press',
    })
  }

  // Función para probar eventos de gráficos
  const testChartEvent = () => {
    analytics.captureChartEvent('PriceChart', 'viewed', {
      data_points: 24,
      chart_type: 'line',
    })
  }

  // Función para probar eventos de configuración
  const testSettingsEvent = () => {
    analytics.captureSettingsEvent('refresh_interval', 30000, 60000)
  }

  // Función para probar eventos de API
  const testApiEvent = () => {
    analytics.captureApiEvent('/electricity/current', 'GET', 200, 150)
  }

  // Función para probar eventos de error
  const testErrorEvent = () => {
    const error = new Error('Test error for analytics')
    analytics.captureErrorEvent(error, {
      component: 'PostHogExample',
      action: 'test_error',
    })
  }

  // Función para probar eventos de rendimiento
  const testPerformanceEvent = () => {
    analytics.capturePerformanceEvent('component_render', 45, 'ms')
  }

  // Función para probar eventos de usuario
  const testUserAction = () => {
    analytics.captureUserAction('refresh_data', {
      source: 'manual',
      region: 'Madrid',
    })
  }

  // Función para probar eventos de datos de electricidad
  const testElectricityDataEvent = () => {
    analytics.captureElectricityDataEvent('price', 0.15, 'EUR/kWh', {
      timestamp: new Date().toISOString(),
    })
  }

  // Función para probar eventos de alertas
  const testAlertEvent = () => {
    analytics.captureAlertEvent('high_price', 'Precio de electricidad alto', {
      price_threshold: 0.20,
    })
  }

  // Función para probar eventos de notificaciones
  const testNotificationEvent = () => {
    analytics.captureNotificationEvent('price_alert', 'sent', {
      notification_method: 'push',
    })
  }

  // Función para probar feature flags
  const testFeatureFlag = () => {
    const flagValue = analytics.getFeatureFlag('new_chart_feature')
    analytics.captureFeatureFlagEvent('new_chart_feature', flagValue, {
      user_segment: 'beta_tester',
    })
  }

  // Función para probar experimentos
  const testExperiment = () => {
    const variant = analytics.getExperiment('new_ui_design')
    analytics.captureExperimentEvent('new_ui_design', variant || 'control', {
      user_id: 'user123',
    })
  }

  // Función para probar cohortes
  const testCohort = () => {
    const cohortValue = analytics.getCohort('power_users')
    analytics.captureCohortEvent('power_users', {
      cohort_value: cohortValue,
    })
  }

  // Función para identificar usuario
  const testUserIdentification = () => {
    analytics.setUserAnalytics('user123', {
      email: 'user@example.com',
      name: 'John Doe',
      subscription_type: 'premium',
    })
  }

  // Función para resetear usuario
  const testUserReset = () => {
    analytics.reset()
  }

  return (
    <ScrollView className="flex-1 p-5">
      <Card className="card-glass mb-6">
        <Card.Content className="p-4">
          <Text variant="headlineSmall" className="text-white mb-4 text-center">
            PostHog Analytics - Ejemplos
          </Text>
          
          <Text variant="bodyMedium" className="text-white/80 mb-4">
            Este componente demuestra el uso de PostHog para analytics y tracking de eventos en la aplicación.
          </Text>

          <View className="space-y-2">
            <Text variant="bodySmall" className="text-white/60">
              • Tracking automático de pantallas y eventos
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Feature flags y experimentos A/B
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Análisis de comportamiento del usuario
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Métricas de rendimiento y errores
            </Text>
          </View>
        </Card.Content>
      </Card>

      <View className="space-y-4">
        {/* Sección de Eventos de Electricidad */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              ⚡ Eventos de Electricidad
            </Text>
            <Button
              mode="contained"
              onPress={testElectricityEvent}
              buttonColor={theme.colors.primary}
              className="mb-2"
            >
              Probar Evento de Electricidad
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Captura eventos relacionados con datos de electricidad
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Navegación */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🧭 Navegación
            </Text>
            <Button
              mode="contained"
              onPress={testNavigationEvent}
              buttonColor={theme.colors.secondary}
              className="mb-2"
            >
              Probar Evento de Navegación
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Tracking de navegación entre pantallas
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Gráficos */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📈 Gráficos
            </Text>
            <Button
              mode="contained"
              onPress={testChartEvent}
              buttonColor={theme.colors.tertiary}
              className="mb-2"
            >
              Probar Evento de Gráfico
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Interacciones con gráficos y visualizaciones
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Configuración */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              ⚙️ Configuración
            </Text>
            <Button
              mode="contained"
              onPress={testSettingsEvent}
              buttonColor={theme.colors.error}
              className="mb-2"
            >
              Probar Evento de Configuración
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Cambios en configuraciones del usuario
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de API */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🔌 API
            </Text>
            <Button
              mode="contained"
              onPress={testApiEvent}
              buttonColor={theme.colors.primary}
              className="mb-2"
            >
              Probar Evento de API
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Llamadas a APIs y métricas de rendimiento
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Errores */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              ❌ Errores
            </Text>
            <Button
              mode="contained"
              onPress={testErrorEvent}
              buttonColor={theme.colors.error}
              className="mb-2"
            >
              Probar Evento de Error
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Tracking de errores y excepciones
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Rendimiento */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              ⚡ Rendimiento
            </Text>
            <Button
              mode="contained"
              onPress={testPerformanceEvent}
              buttonColor={theme.colors.secondary}
              className="mb-2"
            >
              Probar Evento de Rendimiento
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Métricas de rendimiento de la aplicación
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Acciones de Usuario */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              👆 Acciones de Usuario
            </Text>
            <Button
              mode="contained"
              onPress={testUserAction}
              buttonColor={theme.colors.tertiary}
              className="mb-2"
            >
              Probar Acción de Usuario
            </Button>
            <Text variant="bodySmall" className="text-white/60">
              Interacciones específicas del usuario
            </Text>
          </Card.Content>
        </Card>

        <Divider className="my-4" />

        {/* Sección de Datos Específicos */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📊 Datos Específicos
            </Text>
            
            <View className="space-y-2 mb-3">
              <Button
                mode="outlined"
                onPress={testElectricityDataEvent}
                textColor={theme.colors.onSurface}
                style={{ borderColor: theme.colors.onSurface }}
              >
                Datos de Electricidad
              </Button>
              
              <Button
                mode="outlined"
                onPress={testAlertEvent}
                textColor={theme.colors.onSurface}
                style={{ borderColor: theme.colors.onSurface }}
              >
                Alertas
              </Button>
              
              <Button
                mode="outlined"
                onPress={testNotificationEvent}
                textColor={theme.colors.onSurface}
                style={{ borderColor: theme.colors.onSurface }}
              >
                Notificaciones
              </Button>
            </View>
            
            <Text variant="bodySmall" className="text-white/60">
              Eventos específicos de la aplicación
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Feature Flags y Experimentos */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🚩 Feature Flags & Experimentos
            </Text>
            
            <View className="space-y-2 mb-3">
              <Button
                mode="outlined"
                onPress={testFeatureFlag}
                textColor={theme.colors.onSurface}
                style={{ borderColor: theme.colors.onSurface }}
              >
                Feature Flag
              </Button>
              
              <Button
                mode="outlined"
                onPress={testExperiment}
                textColor={theme.colors.onSurface}
                style={{ borderColor: theme.colors.onSurface }}
              >
                Experimento A/B
              </Button>
              
              <Button
                mode="outlined"
                onPress={testCohort}
                textColor={theme.colors.onSurface}
                style={{ borderColor: theme.colors.onSurface }}
              >
                Cohorte
              </Button>
            </View>
            
            <Text variant="bodySmall" className="text-white/60">
              Testing de features y experimentos
            </Text>
          </Card.Content>
        </Card>

        {/* Sección de Gestión de Usuario */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              👤 Gestión de Usuario
            </Text>
            
            <View className="flex-row space-x-2 mb-3">
              <Button
                mode="outlined"
                onPress={testUserIdentification}
                textColor={theme.colors.onSurface}
                style={{ flex: 1, borderColor: theme.colors.onSurface }}
              >
                Identificar Usuario
              </Button>
              <Button
                mode="outlined"
                onPress={testUserReset}
                textColor={theme.colors.onSurface}
                style={{ flex: 1, borderColor: theme.colors.onSurface }}
              >
                Resetear Usuario
              </Button>
            </View>
            
            <Text variant="bodySmall" className="text-white/60">
              Gestión de identificación de usuarios
            </Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  )
}

export default PostHogExample
