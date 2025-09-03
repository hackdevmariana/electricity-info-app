import React, { useState, useEffect } from 'react'
import { View, ScrollView, Alert, StyleSheet } from 'react-native'
import { Text, Card, Button, useTheme, Divider, Switch } from 'react-native-paper'
import { 
  useNotifications, 
  useElectricityNotifications, 
  usePricesNotifications,
  useConsumptionNotifications,
  useAlertsNotifications,
  useMaintenanceNotifications,
  useRenewableNotifications,
  useStatisticsNotifications,
  useNewsNotifications,
  useNotificationsDebug 
} from '../hooks/useNotifications'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const NotificationsExample: React.FC = () => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  
  // Hooks de Notifications
  const notifications = useNotifications()
  const electricityNotifications = useElectricityNotifications()
  const pricesNotifications = usePricesNotifications()
  const consumptionNotifications = useConsumptionNotifications()
  const alertsNotifications = useAlertsNotifications()
  const maintenanceNotifications = useMaintenanceNotifications()
  const renewableNotifications = useRenewableNotifications()
  const statisticsNotifications = useStatisticsNotifications()
  const newsNotifications = useNewsNotifications()
  const notificationsDebug = useNotificationsDebug()
  
  // Estados locales
  const [selectedNotificationType, setSelectedNotificationType] = useState<'electricity' | 'prices' | 'consumption' | 'alerts' | 'maintenance' | 'renewable' | 'statistics' | 'news'>('electricity')
  const [enableNotifications, setEnableNotifications] = useState(true)
  const [showDebugInfoState, setShowDebugInfoState] = useState(false)
  const [notificationLog, setNotificationLog] = useState<string[]>([])

  // Función para agregar log de notificaciones
  const addNotificationLog = (message: string) => {
    setNotificationLog(prev => [...prev.slice(-9), `${new Date().toLocaleTimeString()}: ${message}`])
  }

  // Función para probar notificación de electricidad
  const testElectricityNotification = async () => {
    try {
      await electricityNotifications.sendElectricityNotification(
        'Nueva Información Eléctrica',
        'Se ha actualizado la información sobre energía eléctrica en tu zona',
        { timestamp: Date.now(), source: 'test' }
      )
      
      addNotificationLog('Notificación de electricidad enviada')
      notifications.showSuccess('Notificación de Electricidad enviada')
    } catch (error) {
      notifications.showError(`Error al enviar notificación de electricidad: ${error}`)
    }
  }

  // Función para probar notificación de precios
  const testPricesNotification = async () => {
    try {
      await pricesNotifications.sendPricesNotification(
        'Cambio en Precios de Electricidad',
        'Los precios de la electricidad han cambiado. Revisa los nuevos tarifarios.',
        { timestamp: Date.now(), priceChange: true }
      )
      
      addNotificationLog('Notificación de precios enviada')
      notifications.showSuccess('Notificación de Precios enviada')
    } catch (error) {
      notifications.showError(`Error al enviar notificación de precios: ${error}`)
    }
  }

  // Función para probar notificación de consumo
  const testConsumptionNotification = async () => {
    try {
      await consumptionNotifications.sendConsumptionNotification(
        'Actualización de Consumo',
        'Tu consumo de electricidad ha sido actualizado. Revisa las estadísticas.',
        { timestamp: Date.now(), consumption: 'updated' }
      )
      
      addNotificationLog('Notificación de consumo enviada')
      notifications.showSuccess('Notificación de Consumo enviada')
    } catch (error) {
      notifications.showError(`Error al enviar notificación de consumo: ${error}`)
    }
  }

  // Función para probar notificación de alertas
  const testAlertsNotification = async () => {
    try {
      await alertsNotifications.sendAlertNotification(
        'Alerta Eléctrica Importante',
        'Se ha detectado una alerta en el sistema eléctrico. Revisa los detalles.',
        { timestamp: Date.now(), alertLevel: 'high' }
      )
      
      addNotificationLog('Notificación de alerta enviada')
      notifications.showSuccess('Notificación de Alerta enviada')
    } catch (error) {
      notifications.showError(`Error al enviar notificación de alerta: ${error}`)
    }
  }

  // Función para probar notificación de mantenimiento
  const testMaintenanceNotification = async () => {
    try {
      await maintenanceNotifications.sendMaintenanceNotification(
        'Mantenimiento Programado',
        'Se realizará mantenimiento en el sistema eléctrico mañana de 2:00 a 4:00 AM.',
        { timestamp: Date.now(), maintenanceDate: 'tomorrow' }
      )
      
      addNotificationLog('Notificación de mantenimiento enviada')
      notifications.showSuccess('Notificación de Mantenimiento enviada')
    } catch (error) {
      notifications.showError(`Error al enviar notificación de mantenimiento: ${error}`)
    }
  }

  // Función para probar notificación de energía renovable
  const testRenewableNotification = async () => {
    try {
      await renewableNotifications.sendRenewableNotification(
        'Energía Renovable Disponible',
        'La energía solar y eólica está disponible al 100% en tu zona.',
        { timestamp: Date.now(), renewablePercentage: 100 }
      )
      
      addNotificationLog('Notificación de energía renovable enviada')
      notifications.showSuccess('Notificación de Energía Renovable enviada')
    } catch (error) {
      notifications.showError(`Error al enviar notificación de energía renovable: ${error}`)
    }
  }

  // Función para probar notificación de estadísticas
  const testStatisticsNotification = async () => {
    try {
      await statisticsNotifications.sendStatisticsNotification(
        'Nuevas Estadísticas Disponibles',
        'Se han actualizado las estadísticas eléctricas del mes.',
        { timestamp: Date.now(), statistics: 'updated' }
      )
      
      addNotificationLog('Notificación de estadísticas enviada')
      notifications.showSuccess('Notificación de Estadísticas enviada')
    } catch (error) {
      notifications.showError(`Error al enviar notificación de estadísticas: ${error}`)
    }
  }

  // Función para probar notificación de noticias
  const testNewsNotification = async () => {
    try {
      await newsNotifications.sendNewsNotification(
        'Noticias del Sector Eléctrico',
        'Nuevas noticias sobre el sector eléctrico español.',
        { timestamp: Date.now(), news: 'available' }
      )
      
      addNotificationLog('Notificación de noticias enviada')
      notifications.showSuccess('Notificación de Noticias enviada')
    } catch (error) {
      notifications.showError(`Error al enviar notificación de noticias: ${error}`)
    }
  }

  // Función para programar notificación
  const scheduleNotification = async () => {
    try {
      const trigger = new Date(Date.now() + 5000) // 5 segundos desde ahora
      
      await notifications.scheduleNotification(
        selectedNotificationType,
        { type: Notifications.SchedulableTriggerInputTypes.DATE, date: trigger },
        `Notificación Programada - ${selectedNotificationType}`,
        `Esta notificación fue programada para ${trigger.toLocaleTimeString()}`,
        { timestamp: Date.now(), scheduled: true }
      )
      
      addNotificationLog(`Notificación programada para ${trigger.toLocaleTimeString()}`)
      notifications.showSuccess('Notificación programada correctamente')
    } catch (error) {
      notifications.showError(`Error al programar notificación: ${error}`)
    }
  }

  // Función para cancelar todas las notificaciones
  const cancelAllNotifications = async () => {
    try {
      await notifications.cancelAllNotifications()
      addNotificationLog('Todas las notificaciones canceladas')
      notifications.showSuccess('Todas las notificaciones canceladas')
    } catch (error) {
      notifications.showError(`Error al cancelar notificaciones: ${error}`)
    }
  }

  // Función para obtener token de push
  const getPushToken = async () => {
    try {
      const token = await notifications.getPushToken()
      if (token) {
        addNotificationLog('Token de push obtenido')
        notifications.showSuccess('Token de push obtenido correctamente')
      }
    } catch (error) {
      notifications.showError(`Error al obtener token: ${error}`)
    }
  }

  // Función para mostrar información de debug
  const showDebugInfo = () => {
    notificationsDebug.logDebugInfo()
    notificationsDebug.logScheduledNotifications()
    notificationsDebug.logPushToken()
    notificationsDebug.logPermissions()
    
    addNotificationLog('Información de debug mostrada')
    notifications.showSuccess('Información de Debug mostrada en consola')
  }

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, marginBottom: 16, textAlign: 'center' }}>
            🔔 Expo Notifications
          </Text>
          
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC', marginBottom: 16 }}>
            Demostración de notificaciones push y locales con Expo Notifications
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Notificaciones push y locales
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Programación de notificaciones
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Canales y categorías personalizadas
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Permisos y tokens de push
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Estado de Notificaciones
          </Text>

          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Permisos concedidos:
              </Text>
              <Text variant="bodyMedium" style={{ color: notifications.hasPermission ? '#4CAF50' : '#F44336' }}>
                {notifications.hasPermission ? 'Sí' : 'No'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Cargando:
              </Text>
              <Text variant="bodyMedium" style={{ color: notifications.isLoading ? '#FF9800' : '#4CAF50' }}>
                {notifications.isLoading ? 'Sí' : 'No'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Token de push:
              </Text>
              <Text variant="bodyMedium" style={{ color: notifications.expoPushToken ? '#4CAF50' : '#F44336' }}>
                {notifications.expoPushToken ? 'Disponible' : 'No disponible'}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Tipo seleccionado:
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.primary }}>
                {selectedNotificationType}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Notificaciones habilitadas:
              </Text>
              <Text variant="bodyMedium" style={{ color: enableNotifications ? '#4CAF50' : '#F44336' }}>
                {enableNotifications ? 'Sí' : 'No'}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Controles
          </Text>

          <View style={{ gap: 12, marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurface + 'CC' }}>
                Habilitar notificaciones
              </Text>
              <Switch
                value={enableNotifications}
                onValueChange={setEnableNotifications}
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
              onPress={testElectricityNotification}
              buttonColor={theme.colors.primary}
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Probar Electricidad
            </Button>

            <Button
              mode="contained"
              onPress={testPricesNotification}
              buttonColor={theme.colors.secondary}
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Probar Precios
            </Button>

            <Button
              mode="contained"
              onPress={testConsumptionNotification}
              buttonColor="#4CAF50"
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Probar Consumo
            </Button>

            <Button
              mode="contained"
              onPress={testAlertsNotification}
              buttonColor="#F44336"
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Probar Alertas
            </Button>

            <Button
              mode="contained"
              onPress={testMaintenanceNotification}
              buttonColor="#FF9800"
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Probar Mantenimiento
            </Button>

            <Button
              mode="contained"
              onPress={testRenewableNotification}
              buttonColor="#4CAF50"
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Probar Renovable
            </Button>

            <Button
              mode="contained"
              onPress={testStatisticsNotification}
              buttonColor="#9C27B0"
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Probar Estadísticas
            </Button>

            <Button
              mode="contained"
              onPress={testNewsNotification}
              buttonColor="#607D8B"
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Probar Noticias
            </Button>

            <Button
              mode="contained"
              onPress={scheduleNotification}
              buttonColor="#795548"
              style={{ marginBottom: 8 }}
              disabled={!enableNotifications}
            >
              Programar Notificación
            </Button>

            <Button
              mode="contained"
              onPress={cancelAllNotifications}
              buttonColor="#F44336"
              style={{ marginBottom: 8 }}
            >
              Cancelar Todas
            </Button>

            <Button
              mode="contained"
              onPress={getPushToken}
              buttonColor="#2196F3"
              style={{ marginBottom: 8 }}
            >
              Obtener Token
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

      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Log de Notificaciones
          </Text>

          <View style={{ backgroundColor: 'rgba(0,0,0,0.1)', padding: 12, borderRadius: 8, marginBottom: 12 }}>
            {notificationLog.map((log, index) => (
              <Text key={index} variant="bodySmall" style={{ color: theme.colors.onSurface + 'CC', marginBottom: 4 }}>
                {log}
              </Text>
            ))}
            {notificationLog.length === 0 && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '66' }}>
                No hay logs de notificaciones aún...
              </Text>
            )}
          </View>

          <Button
            mode="outlined"
            onPress={() => setNotificationLog([])}
            style={{ alignSelf: 'center' }}
          >
            Limpiar Logs
          </Button>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Información del Sistema
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Plataforma: {notifications.getDebugInfo().platform}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Versión Notifications: 0.31.4
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Notificaciones programadas: {notifications.getDebugInfo().scheduledNotificationsCount}
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              Listeners activos: {notifications.getDebugInfo().listenersCount}
            </Text>
            {notifications.expoPushToken && (
              <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
                Token: {notifications.expoPushToken.substring(0, 20)}...
              </Text>
            )}
            {notifications.error && (
              <Text variant="bodySmall" style={{ color: '#F44336' }}>
                Error: {notifications.error}
              </Text>
            )}
          </View>
        </Card.Content>
      </Card>

      <Divider style={{ marginVertical: 16 }} />

      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 12 }}>
            Características Principales
          </Text>

          <View style={{ gap: 8 }}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Notificaciones push y locales nativas
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Programación de notificaciones con triggers
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Canales personalizados para Android
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Categorías con acciones para iOS
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Gestión de permisos y tokens
            </Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurface + '99' }}>
              • Hooks especializados por tipo
            </Text>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    marginBottom: 20,
  },
  cardContent: {
    padding: 20,
  },
})

export default NotificationsExample
