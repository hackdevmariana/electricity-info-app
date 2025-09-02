import React from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, useTheme, Chip, Button } from 'react-native-paper'
import { useElectricityIcons } from '../hooks/useVectorIcons'
import { NavigationProps } from '../types/navigation'

const AlertsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const theme = useTheme()
  const icons = useElectricityIcons()

  const alerts = [
    {
      id: '1',
      type: 'warning',
      title: 'Precio alto detectado',
      message: 'El precio de la electricidad está por encima del promedio histórico.',
      time: 'Hace 2 horas',
      severity: 'medium',
    },
    {
      id: '2',
      type: 'success',
      title: 'Energía verde disponible',
      message: 'El 60% de la energía actual proviene de fuentes renovables.',
      time: 'Hace 1 hora',
      severity: 'low',
    },
    {
      id: '3',
      type: 'error',
      title: 'Corte programado',
      message: 'Mantenimiento programado en tu área para mañana de 10:00 a 12:00.',
      time: 'Hace 30 minutos',
      severity: 'high',
    },
  ]

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return theme.colors.error
      case 'medium':
        return '#FF9800'
      case 'low':
        return theme.colors.secondary
      default:
        return theme.colors.onSurface
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return icons.warning(24, '#FF9800')
      case 'success':
        return icons.success(24, theme.colors.secondary)
      case 'error':
        return icons.error(24, theme.colors.error)
      default:
        return icons.info(24, theme.colors.primary)
    }
  }

  return (
    <ScrollView className="flex-1 p-5">
      <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
        Alertas y Notificaciones
      </Text>

      <View className="mb-6">
        {alerts.map((alert) => {
          const { IconComponent, name } = getTypeIcon(alert.type)
          
          return (
            <Card key={alert.id} className="mb-4 card-glass">
              <Card.Content className="p-4">
                <View className="flex-row items-center mb-3">
                  <IconComponent name={name} size={24} color={getSeverityColor(alert.severity)} />
                  <View className="ml-3 flex-1">
                    <Text variant="titleMedium" className="text-white">
                      {alert.title}
                    </Text>
                    <Text variant="bodySmall" className="text-white/60">
                      {alert.time}
                    </Text>
                  </View>
                  <Chip 
                    mode="outlined"
                    textStyle={{ color: getSeverityColor(alert.severity) }}
                    style={{ borderColor: getSeverityColor(alert.severity) }}
                  >
                    {alert.severity.toUpperCase()}
                  </Chip>
                </View>
                <Text variant="bodyMedium" className="text-white/80 mb-3">
                  {alert.message}
                </Text>
                <View className="flex-row gap-2">
                  <Button 
                    mode="outlined"
                    onPress={() => {}}
                    textColor={theme.colors.secondary}
                    style={{ borderColor: theme.colors.secondary }}
                  >
                    Ver detalles
                  </Button>
                  <Button 
                    mode="outlined"
                    onPress={() => {}}
                    textColor={theme.colors.error}
                    style={{ borderColor: theme.colors.error }}
                  >
                    Descartar
                  </Button>
                </View>
              </Card.Content>
            </Card>
          )
        })}
      </View>

      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-center mb-3 gradient-text">
            Configurar Alertas
          </Text>
          <View className="space-y-3">
            <Button 
              mode="contained"
              onPress={() => navigation.navigate('Settings' as never)}
              buttonColor={theme.colors.secondary}
            >
              Configurar Notificaciones
            </Button>
            <Button 
              mode="outlined"
              onPress={() => {}}
              textColor={theme.colors.onSurface}
              style={{ borderColor: theme.colors.onSurface }}
            >
              Ver Historial de Alertas
            </Button>
          </View>
        </Card.Content>
      </Card>

      <Card className="card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-center mb-3 gradient-text">
            Información de Alertas
          </Text>
          <Text variant="bodyMedium" className="text-white/80 text-center">
            Recibe notificaciones sobre cambios en el precio de la electricidad, 
            cortes programados y disponibilidad de energía verde.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default AlertsScreen
