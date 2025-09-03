import * as Notifications from 'expo-notifications'
import { Platform } from 'react-native'

// Configuración de Expo Notifications
export const notificationsConfig = {
  // Configuración específica por plataforma
  platform: {
    ios: {
      // Configuración específica para iOS
      allowsAlert: true,
      allowsBadge: true,
      allowsSound: true,
      allowsAnnouncements: true,
      allowsCriticalAlerts: false,
      allowsProvisional: false,
      allowsPreviews: 'default' as const,
      providesAppNotificationSettings: true,
      allowsBackgroundRefresh: true,
      allowsBackgroundUpdates: true,
      allowsBackgroundProcessing: true,
      allowsBackgroundAppRefresh: true,
      allowsBackgroundLocationUpdates: true,
      allowsBackgroundAudio: true,
      allowsBackgroundVoIP: true,
      allowsBackgroundNewsstandContentUpdates: true,
      allowsBackgroundExternalAccessoryCommunication: true,
      allowsBackgroundBluetoothCentralManager: true,
      allowsBackgroundBluetoothPeripheralManager: true,
      allowsBackgroundFetch: true,
      allowsBackgroundRemoteNotifications: true,
      allowsBackgroundSystemExtension: true,
    },
    android: {
      // Configuración específica para Android
      allowsAlert: true,
      allowsBadge: true,
      allowsSound: true,
      allowsAnnouncements: true,
      allowsCriticalAlerts: false,
      allowsProvisional: false,
      allowsPreviews: 'default' as const,
      providesAppNotificationSettings: true,
      allowsBackgroundRefresh: true,
      allowsBackgroundUpdates: true,
      allowsBackgroundProcessing: true,
      allowsBackgroundAppRefresh: true,
      allowsBackgroundLocationUpdates: true,
      allowsBackgroundAudio: true,
      allowsBackgroundVoIP: true,
      allowsBackgroundNewsstandContentUpdates: true,
      allowsBackgroundExternalAccessoryCommunication: true,
      allowsBackgroundBluetoothCentralManager: true,
      allowsBackgroundBluetoothPeripheralManager: true,
      allowsBackgroundFetch: true,
      allowsBackgroundRemoteNotifications: true,
      allowsBackgroundSystemExtension: true,
    },
  },

  // Configuración de tipos de notificaciones
  types: {
    // Notificaciones de energía eléctrica
    electricity: {
      title: 'Información Eléctrica',
      body: 'Nueva información disponible sobre energía eléctrica',
      data: { type: 'electricity' },
      sound: 'default',
      priority: 'default' as const,
      channelId: 'electricity',
      categoryId: 'electricity',
      autoDismiss: true,
      sticky: false,
      vibrate: [0, 250, 250, 250],
      color: '#667eea',
      icon: '⚡',
    },
    
    // Notificaciones de precios
    prices: {
      title: 'Actualización de Precios',
      body: 'Los precios de la electricidad han cambiado',
      data: { type: 'prices' },
      sound: 'default',
      priority: 'high' as const,
      channelId: 'prices',
      categoryId: 'prices',
      autoDismiss: true,
      sticky: false,
      vibrate: [0, 250, 250, 250],
      color: '#00d2d3',
      icon: '💰',
    },
    
    // Notificaciones de consumo
    consumption: {
      title: 'Consumo Eléctrico',
      body: 'Tu consumo de electricidad ha sido actualizado',
      data: { type: 'consumption' },
      sound: 'default',
      priority: 'default' as const,
      channelId: 'consumption',
      categoryId: 'consumption',
      autoDismiss: true,
      sticky: false,
      vibrate: [0, 250, 250, 250],
      color: '#4CAF50',
      icon: '📊',
    },
    
    // Notificaciones de alertas
    alerts: {
      title: 'Alerta Eléctrica',
      body: 'Se ha detectado una alerta en el sistema eléctrico',
      data: { type: 'alerts' },
      sound: 'default',
      priority: 'high' as const,
      channelId: 'alerts',
      categoryId: 'alerts',
      autoDismiss: false,
      sticky: true,
      vibrate: [0, 500, 250, 500],
      color: '#F44336',
      icon: '🚨',
    },
    
    // Notificaciones de mantenimiento
    maintenance: {
      title: 'Mantenimiento Programado',
      body: 'Se realizará mantenimiento en el sistema eléctrico',
      data: { type: 'maintenance' },
      sound: 'default',
      priority: 'default' as const,
      channelId: 'maintenance',
      categoryId: 'maintenance',
      autoDismiss: true,
      sticky: false,
      vibrate: [0, 250, 250, 250],
      color: '#FF9800',
      icon: '🔧',
    },
    
    // Notificaciones de energía renovable
    renewable: {
      title: 'Energía Renovable',
      body: 'Información sobre energía solar y eólica',
      data: { type: 'renewable' },
      sound: 'default',
      priority: 'default' as const,
      channelId: 'renewable',
      categoryId: 'renewable',
      autoDismiss: true,
      sticky: false,
      vibrate: [0, 250, 250, 250],
      color: '#4CAF50',
      icon: '☀️',
    },
    
    // Notificaciones de estadísticas
    statistics: {
      title: 'Estadísticas Eléctricas',
      body: 'Nuevas estadísticas disponibles',
      data: { type: 'statistics' },
      sound: 'default',
      priority: 'low' as const,
      channelId: 'statistics',
      categoryId: 'statistics',
      autoDismiss: true,
      sticky: false,
      vibrate: [0, 250, 250, 250],
      color: '#9C27B0',
      icon: '📈',
    },
    
    // Notificaciones de noticias
    news: {
      title: 'Noticias Eléctricas',
      body: 'Nuevas noticias sobre el sector eléctrico',
      data: { type: 'news' },
      sound: 'default',
      priority: 'default' as const,
      channelId: 'news',
      categoryId: 'news',
      autoDismiss: true,
      sticky: false,
      vibrate: [0, 250, 250, 250],
      color: '#607D8B',
      icon: '📰',
    },
  },

  // Configuración de canales (Android)
  channels: {
    electricity: {
      name: 'Electricidad',
      description: 'Notificaciones sobre energía eléctrica',
      sound: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrate: [0, 250, 250, 250],
      lightColor: '#667eea',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      bypassDnd: false,
    },
    prices: {
      name: 'Precios',
      description: 'Actualizaciones de precios de electricidad',
      sound: 'default',
      importance: Notifications.AndroidImportance.HIGH,
      vibrate: [0, 250, 250, 250],
      lightColor: '#00d2d3',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      bypassDnd: false,
    },
    consumption: {
      name: 'Consumo',
      description: 'Información sobre consumo eléctrico',
      sound: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrate: [0, 250, 250, 250],
      lightColor: '#4CAF50',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      bypassDnd: false,
    },
    alerts: {
      name: 'Alertas',
      description: 'Alertas importantes del sistema eléctrico',
      sound: 'default',
      importance: Notifications.AndroidImportance.HIGH,
      vibrate: [0, 500, 250, 500],
      lightColor: '#F44336',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      bypassDnd: true,
    },
    maintenance: {
      name: 'Mantenimiento',
      description: 'Notificaciones de mantenimiento programado',
      sound: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrate: [0, 250, 250, 250],
      lightColor: '#FF9800',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      bypassDnd: false,
    },
    renewable: {
      name: 'Energía Renovable',
      description: 'Información sobre energía solar y eólica',
      sound: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrate: [0, 250, 250, 250],
      lightColor: '#4CAF50',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      bypassDnd: false,
    },
    statistics: {
      name: 'Estadísticas',
      description: 'Estadísticas y reportes eléctricos',
      sound: 'default',
      importance: Notifications.AndroidImportance.LOW,
      vibrate: [0, 250, 250, 250],
      lightColor: '#9C27B0',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PRIVATE,
      bypassDnd: false,
    },
    news: {
      name: 'Noticias',
      description: 'Noticias del sector eléctrico',
      sound: 'default',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrate: [0, 250, 250, 250],
      lightColor: '#607D8B',
      lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
      bypassDnd: false,
    },
  },

  // Configuración de categorías (iOS)
  categories: {
    electricity: {
      identifier: 'electricity',
      actions: [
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
      ],
    },
    prices: {
      identifier: 'prices',
      actions: [
        {
          identifier: 'view',
          buttonTitle: 'Ver Precios',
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
      ],
    },
    consumption: {
      identifier: 'consumption',
      actions: [
        {
          identifier: 'view',
          buttonTitle: 'Ver Consumo',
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
      ],
    },
    alerts: {
      identifier: 'alerts',
      actions: [
        {
          identifier: 'view',
          buttonTitle: 'Ver Alerta',
          options: {
            isDestructive: false,
            isAuthenticationRequired: false,
            opensAppToForeground: true,
          },
        },
        {
          identifier: 'acknowledge',
          buttonTitle: 'Reconocer',
          options: {
            isDestructive: false,
            isAuthenticationRequired: false,
            opensAppToForeground: false,
          },
        },
      ],
    },
    maintenance: {
      identifier: 'maintenance',
      actions: [
        {
          identifier: 'view',
          buttonTitle: 'Ver Detalles',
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
      ],
    },
    renewable: {
      identifier: 'renewable',
      actions: [
        {
          identifier: 'view',
          buttonTitle: 'Ver Información',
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
      ],
    },
    statistics: {
      identifier: 'statistics',
      actions: [
        {
          identifier: 'view',
          buttonTitle: 'Ver Estadísticas',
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
      ],
    },
    news: {
      identifier: 'news',
      actions: [
        {
          identifier: 'view',
          buttonTitle: 'Leer Noticia',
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
      ],
    },
  },

  // Configuración de programación
  scheduling: {
    // Intervalos de notificación
    intervals: {
      immediate: 0,
      oneMinute: 60,
      fiveMinutes: 300,
      tenMinutes: 600,
      thirtyMinutes: 1800,
      oneHour: 3600,
      twoHours: 7200,
      sixHours: 21600,
      twelveHours: 43200,
      oneDay: 86400,
      oneWeek: 604800,
    },
    
    // Patrones de repetición
    repeat: {
      never: null,
      daily: 'day' as const,
      weekly: 'week' as const,
      monthly: 'month' as const,
      yearly: 'year' as const,
    },
  },

  // Configuración de permisos
  permissions: {
    // Permisos necesarios
    required: {
      alert: true,
      badge: true,
      sound: true,
      criticalAlert: false,
      provisional: false,
      announcement: true,
    },
    
    // Mensajes de permisos
    messages: {
      alert: 'Esta aplicación necesita mostrar alertas para notificarte sobre información importante.',
      badge: 'Esta aplicación necesita mostrar badges para indicar notificaciones pendientes.',
      sound: 'Esta aplicación necesita reproducir sonidos para las notificaciones.',
      criticalAlert: 'Esta aplicación necesita enviar alertas críticas en situaciones de emergencia.',
      provisional: 'Esta aplicación necesita enviar notificaciones provisionales.',
      announcement: 'Esta aplicación necesita hacer anuncios de notificaciones.',
    },
  },

  // Configuración de sonidos
  sounds: {
    // Sonidos predefinidos
    default: 'default',
    alert: 'alert',
    notification: 'notification',
    ringtone: 'ringtone',
    custom: 'custom',
  },

  // Configuración de vibración
  vibration: {
    // Patrones de vibración
    patterns: {
      none: [],
      light: [0, 100],
      medium: [0, 250, 250, 250],
      heavy: [0, 500, 250, 500],
      alert: [0, 1000, 500, 1000],
      morse: [0, 200, 100, 200, 100, 200, 500],
    },
  },

  // Configuración de colores
  colors: {
    // Colores de notificaciones
    electricity: '#667eea',
    prices: '#00d2d3',
    consumption: '#4CAF50',
    alerts: '#F44336',
    maintenance: '#FF9800',
    renewable: '#4CAF50',
    statistics: '#9C27B0',
    news: '#607D8B',
  },

  // Configuración de iconos
  icons: {
    // Iconos de notificaciones
    electricity: '⚡',
    prices: '💰',
    consumption: '📊',
    alerts: '🚨',
    maintenance: '🔧',
    renewable: '☀️',
    statistics: '📈',
    news: '📰',
  },
}

// Funciones utilitarias para obtener configuración
export const getPlatformNotificationsConfig = () => {
  return notificationsConfig.platform[Platform.OS as keyof typeof notificationsConfig.platform]
}

export const getNotificationTypeConfig = (type: keyof typeof notificationsConfig.types) => {
  return notificationsConfig.types[type]
}

export const getChannelConfig = (channel: keyof typeof notificationsConfig.channels) => {
  return notificationsConfig.channels[channel]
}

export const getCategoryConfig = (category: keyof typeof notificationsConfig.categories) => {
  return notificationsConfig.categories[category]
}

export const getSchedulingIntervalConfig = (interval: keyof typeof notificationsConfig.scheduling.intervals) => {
  return notificationsConfig.scheduling.intervals[interval]
}

export const getSchedulingRepeatConfig = (repeat: keyof typeof notificationsConfig.scheduling.repeat) => {
  return notificationsConfig.scheduling.repeat[repeat]
}

export const getVibrationPatternConfig = (pattern: keyof typeof notificationsConfig.vibration.patterns) => {
  return notificationsConfig.vibration.patterns[pattern]
}

export const getColorConfig = (color: keyof typeof notificationsConfig.colors) => {
  return notificationsConfig.colors[color]
}

export const getIconConfig = (icon: keyof typeof notificationsConfig.icons) => {
  return notificationsConfig.icons[icon]
}

// Funciones para crear configuraciones de notificación
export const createNotificationConfig = (
  type: keyof typeof notificationsConfig.types,
  title?: string,
  body?: string,
  data?: any
) => {
  const typeConfig = getNotificationTypeConfig(type)
  
  return {
    ...typeConfig,
    title: title || typeConfig.title,
    body: body || typeConfig.body,
    data: { ...typeConfig.data, ...data },
  }
}

export const createScheduledNotificationConfig = (
  type: keyof typeof notificationsConfig.types,
  trigger: Notifications.NotificationTriggerInput,
  title?: string,
  body?: string,
  data?: any
) => {
  const notificationConfig = createNotificationConfig(type, title, body, data)
  
  return {
    ...notificationConfig,
    trigger,
  }
}

export const createChannelConfig = (
  channel: keyof typeof notificationsConfig.channels
) => {
  return getChannelConfig(channel)
}

export const createCategoryConfig = (
  category: keyof typeof notificationsConfig.categories
) => {
  return getCategoryConfig(category)
}

// Exportar componentes de expo-notifications
export {
  Notifications,
}
