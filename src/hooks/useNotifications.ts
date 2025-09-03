import { useCallback, useRef, useState, useEffect } from 'react'
import { Platform, Alert } from 'react-native'
import * as Notifications from 'expo-notifications'
import {
  notificationsConfig,
  getPlatformNotificationsConfig,
  getNotificationTypeConfig,
  getChannelConfig,
  getCategoryConfig,
  getSchedulingIntervalConfig,
  getSchedulingRepeatConfig,
  getVibrationPatternConfig,
  getColorConfig,
  getIconConfig,
  createNotificationConfig,
  createScheduledNotificationConfig,
  createChannelConfig,
  createCategoryConfig,
} from '../config/notificationsConfig'

// Configurar el comportamiento de las notificaciones
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
})

// Hook personalizado para Expo Notifications
export const useNotifications = () => {
  const [expoPushToken, setExpoPushToken] = useState<string | undefined>()
  const [notification, setNotification] = useState<Notifications.Notification>()
  const [response, setResponse] = useState<Notifications.NotificationResponse>()
  const [hasPermission, setHasPermission] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Referencias para notificaciones programadas
  const scheduledNotificationsRef = useRef<Map<string, string>>(new Map())
  const notificationListenersRef = useRef<Map<string, Notifications.Subscription>>(new Map())

  // Obtener configuración específica por plataforma
  const getPlatformConfig = useCallback(() => {
    return getPlatformNotificationsConfig()
  }, [])

  // Solicitar permisos de notificación
  const requestPermissions = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      const { status: existingStatus } = await Notifications.getPermissionsAsync()
      let finalStatus = existingStatus

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync()
        finalStatus = status
      }

      if (finalStatus !== 'granted') {
        setError('Se requieren permisos de notificación para usar esta función')
        setHasPermission(false)
        return false
      }

      setHasPermission(true)
      return true
    } catch (err) {
      setError(`Error al solicitar permisos: ${err}`)
      setHasPermission(false)
      return false
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Obtener token de push
  const getPushToken = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)

      if (!hasPermission) {
        const permissionGranted = await requestPermissions()
        if (!permissionGranted) {
          return null
        }
      }

      const token = await Notifications.getExpoPushTokenAsync({
        projectId: 'your-project-id', // Reemplazar con tu Project ID
      })

      setExpoPushToken(token.data)
      return token.data
    } catch (err) {
      setError(`Error al obtener token: ${err}`)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [hasPermission, requestPermissions])

  // Enviar notificación inmediata
  const sendNotification = useCallback(async (
    type: keyof typeof notificationsConfig.types,
    title?: string,
    body?: string,
    data?: any
  ) => {
    try {
      setIsLoading(true)
      setError(null)

      if (!hasPermission) {
        const permissionGranted = await requestPermissions()
        if (!permissionGranted) {
          return null
        }
      }

      const notificationConfig = createNotificationConfig(type, title, body, data)
      
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: notificationConfig.title,
          body: notificationConfig.body,
          data: notificationConfig.data,
          sound: notificationConfig.sound,
          priority: notificationConfig.priority,
          autoDismiss: notificationConfig.autoDismiss,
          sticky: notificationConfig.sticky,
          vibrate: notificationConfig.vibrate,
          color: notificationConfig.color,
        },
        trigger: null, // Inmediata
      })

      return notificationId
    } catch (err) {
      setError(`Error al enviar notificación: ${err}`)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [hasPermission, requestPermissions])

  // Programar notificación
  const scheduleNotification = useCallback(async (
    type: keyof typeof notificationsConfig.types,
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    try {
      setIsLoading(true)
      setError(null)

      if (!hasPermission) {
        const permissionGranted = await requestPermissions()
        if (!permissionGranted) {
          return null
        }
      }

      const notificationConfig = createNotificationConfig(type, title, body, data)
      
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: notificationConfig.title,
          body: notificationConfig.body,
          data: notificationConfig.data,
          sound: notificationConfig.sound,
          priority: notificationConfig.priority,
          autoDismiss: notificationConfig.autoDismiss,
          sticky: notificationConfig.sticky,
          vibrate: notificationConfig.vibrate,
          color: notificationConfig.color,
        },
        trigger,
      })

      // Guardar referencia de la notificación programada
      scheduledNotificationsRef.current.set(notificationId, type)
      return notificationId
    } catch (err) {
      setError(`Error al programar notificación: ${err}`)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [hasPermission, requestPermissions])

  // Cancelar notificación programada
  const cancelNotification = useCallback(async (notificationId: string) => {
    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId)
      scheduledNotificationsRef.current.delete(notificationId)
      return true
    } catch (err) {
      setError(`Error al cancelar notificación: ${err}`)
      return false
    }
  }, [])

  // Cancelar todas las notificaciones programadas
  const cancelAllNotifications = useCallback(async () => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync()
      scheduledNotificationsRef.current.clear()
      return true
    } catch (err) {
      setError(`Error al cancelar todas las notificaciones: ${err}`)
      return false
    }
  }, [])

  // Obtener notificaciones programadas
  const getScheduledNotifications = useCallback(async () => {
    try {
      return await Notifications.getAllScheduledNotificationsAsync()
    } catch (err) {
      setError(`Error al obtener notificaciones programadas: ${err}`)
      return []
    }
  }, [])

  // Configurar canales (Android)
  const setupChannels = useCallback(async () => {
    try {
      if (Platform.OS === 'android') {
        // Configurar canales para Android
        const channels = Object.entries(notificationsConfig.channels).map(([key, config]) => ({
          id: key,
          ...config,
        }))

        for (const channel of channels) {
          await Notifications.setNotificationChannelAsync(channel.id, {
            name: channel.name,
            description: channel.description,
            sound: channel.sound,
            importance: channel.importance,
            lightColor: channel.lightColor,
            lockscreenVisibility: channel.lockscreenVisibility,
            bypassDnd: channel.bypassDnd,
          })
        }
      }
    } catch (err) {
      setError(`Error al configurar canales: ${err}`)
    }
  }, [])

  // Configurar categorías (iOS)
  const setupCategories = useCallback(async () => {
    try {
      if (Platform.OS === 'ios') {
        // Configurar categorías para iOS
        const categories = Object.entries(notificationsConfig.categories).map(([key, config]) => ({
          identifier: key,
          ...config,
        }))

        await Notifications.setNotificationCategoryAsync('electricity', [
          {
            identifier: 'view',
            buttonTitle: 'Ver',
            options: {
              isDestructive: false,
              isAuthenticationRequired: false,
              opensAppToForeground: true,
            },
          },
          {
            identifier: 'dismiss',
            buttonTitle: 'Descartar',
            options: {
              isDestructive: true,
              isAuthenticationRequired: false,
              opensAppToForeground: false,
            },
          },
        ])
      }
    } catch (err) {
      setError(`Error al configurar categorías: ${err}`)
    }
  }, [])

  // Configurar listeners de notificación
  const setupListeners = useCallback(() => {
    try {
      // Listener para notificaciones recibidas
      const notificationListener = Notifications.addNotificationReceivedListener(notification => {
        setNotification(notification)
      })

      // Listener para respuestas a notificaciones
      const responseListener = Notifications.addNotificationResponseReceivedListener(response => {
        setResponse(response)
      })

      // Guardar referencias de los listeners
      notificationListenersRef.current.set('notification', notificationListener)
      notificationListenersRef.current.set('response', responseListener)

      return () => {
        notificationListener.remove()
        responseListener.remove()
      }
    } catch (err) {
      setError(`Error al configurar listeners: ${err}`)
    }
  }, [])

  // Limpiar listeners
  const cleanupListeners = useCallback(() => {
    try {
      notificationListenersRef.current.forEach(listener => {
        listener.remove()
      })
      notificationListenersRef.current.clear()
    } catch (err) {
      setError(`Error al limpiar listeners: ${err}`)
    }
  }, [])

  // Obtener información de debugging
  const getDebugInfo = useCallback(() => {
    return {
      platform: Platform.OS,
      expoPushToken,
      hasPermission,
      isLoading,
      error,
      scheduledNotificationsCount: scheduledNotificationsRef.current.size,
      scheduledNotificationsIds: Array.from(scheduledNotificationsRef.current.keys()),
      listenersCount: notificationListenersRef.current.size,
      listenersIds: Array.from(notificationListenersRef.current.keys()),
    }
  }, [expoPushToken, hasPermission, isLoading, error])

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

  // Efecto para inicializar notificaciones
  useEffect(() => {
    const initializeNotifications = async () => {
      await requestPermissions()
      await setupChannels()
      await setupCategories()
      setupListeners()
    }

    initializeNotifications()

    return () => {
      cleanupListeners()
    }
  }, [requestPermissions, setupChannels, setupCategories, setupListeners, cleanupListeners])

  return {
    // Estados
    expoPushToken,
    notification,
    response,
    hasPermission,
    isLoading,
    error,
    
    // Configuración
    getPlatformConfig,
    
    // Permisos y tokens
    requestPermissions,
    getPushToken,
    
    // Notificaciones
    sendNotification,
    scheduleNotification,
    cancelNotification,
    cancelAllNotifications,
    getScheduledNotifications,
    
    // Configuración de plataforma
    setupChannels,
    setupCategories,
    setupListeners,
    cleanupListeners,
    
    // Utilidades
    getDebugInfo,
    showSuccess,
    showError,
    showInfo,
    
    // Configuración global
    notificationsConfig,
  }
}

// Hook específico para notificaciones de electricidad
export const useElectricityNotifications = () => {
  const notifications = useNotifications()
  
  const sendElectricityNotification = useCallback((
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.sendNotification('electricity', title, body, data)
  }, [notifications])
  
  const scheduleElectricityNotification = useCallback((
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.scheduleNotification('electricity', trigger, title, body, data)
  }, [notifications])
  
  return {
    ...notifications,
    sendElectricityNotification,
    scheduleElectricityNotification,
  }
}

// Hook específico para notificaciones de precios
export const usePricesNotifications = () => {
  const notifications = useNotifications()
  
  const sendPricesNotification = useCallback((
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.sendNotification('prices', title, body, data)
  }, [notifications])
  
  const schedulePricesNotification = useCallback((
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.scheduleNotification('prices', trigger, title, body, data)
  }, [notifications])
  
  return {
    ...notifications,
    sendPricesNotification,
    schedulePricesNotification,
  }
}

// Hook específico para notificaciones de consumo
export const useConsumptionNotifications = () => {
  const notifications = useNotifications()
  
  const sendConsumptionNotification = useCallback((
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.sendNotification('consumption', title, body, data)
  }, [notifications])
  
  const scheduleConsumptionNotification = useCallback((
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.scheduleNotification('consumption', trigger, title, body, data)
  }, [notifications])
  
  return {
    ...notifications,
    sendConsumptionNotification,
    scheduleConsumptionNotification,
  }
}

// Hook específico para notificaciones de alertas
export const useAlertsNotifications = () => {
  const notifications = useNotifications()
  
  const sendAlertNotification = useCallback((
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.sendNotification('alerts', title, body, data)
  }, [notifications])
  
  const scheduleAlertNotification = useCallback((
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.scheduleNotification('alerts', trigger, title, body, data)
  }, [notifications])
  
  return {
    ...notifications,
    sendAlertNotification,
    scheduleAlertNotification,
  }
}

// Hook específico para notificaciones de mantenimiento
export const useMaintenanceNotifications = () => {
  const notifications = useNotifications()
  
  const sendMaintenanceNotification = useCallback((
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.sendNotification('maintenance', title, body, data)
  }, [notifications])
  
  const scheduleMaintenanceNotification = useCallback((
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.scheduleNotification('maintenance', trigger, title, body, data)
  }, [notifications])
  
  return {
    ...notifications,
    sendMaintenanceNotification,
    scheduleMaintenanceNotification,
  }
}

// Hook específico para notificaciones de energía renovable
export const useRenewableNotifications = () => {
  const notifications = useNotifications()
  
  const sendRenewableNotification = useCallback((
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.sendNotification('renewable', title, body, data)
  }, [notifications])
  
  const scheduleRenewableNotification = useCallback((
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.scheduleNotification('renewable', trigger, title, body, data)
  }, [notifications])
  
  return {
    ...notifications,
    sendRenewableNotification,
    scheduleRenewableNotification,
  }
}

// Hook específico para notificaciones de estadísticas
export const useStatisticsNotifications = () => {
  const notifications = useNotifications()
  
  const sendStatisticsNotification = useCallback((
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.sendNotification('statistics', title, body, data)
  }, [notifications])
  
  const scheduleStatisticsNotification = useCallback((
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.scheduleNotification('statistics', trigger, title, body, data)
  }, [notifications])
  
  return {
    ...notifications,
    sendStatisticsNotification,
    scheduleStatisticsNotification,
  }
}

// Hook específico para notificaciones de noticias
export const useNewsNotifications = () => {
  const notifications = useNotifications()
  
  const sendNewsNotification = useCallback((
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.sendNotification('news', title, body, data)
  }, [notifications])
  
  const scheduleNewsNotification = useCallback((
    trigger: Notifications.NotificationTriggerInput,
    title?: string,
    body?: string,
    data?: any
  ) => {
    return notifications.scheduleNotification('news', trigger, title, body, data)
  }, [notifications])
  
  return {
    ...notifications,
    sendNewsNotification,
    scheduleNewsNotification,
  }
}

// Hook para debugging de notificaciones
export const useNotificationsDebug = () => {
  const notifications = useNotifications()
  
  const logDebugInfo = useCallback(() => {
    const debugInfo = notifications.getDebugInfo()
    console.log('🔔 Notifications Debug Info:', debugInfo)
  }, [notifications])
  
  const logScheduledNotifications = useCallback(async () => {
    const scheduledNotifications = await notifications.getScheduledNotifications()
    console.log('📅 Scheduled Notifications:', scheduledNotifications)
  }, [notifications])
  
  const logPushToken = useCallback(() => {
    console.log('📱 Push Token:', notifications.expoPushToken)
  }, [notifications])
  
  const logPermissions = useCallback(() => {
    console.log('🔐 Permissions:', notifications.hasPermission)
  }, [notifications])
  
  return {
    logDebugInfo,
    logScheduledNotifications,
    logPushToken,
    logPermissions,
  }
}
