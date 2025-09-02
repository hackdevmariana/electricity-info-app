import React from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, useTheme, Button } from 'react-native-paper'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'
import { NavigationProps } from '../types/navigation'
import PriceChart from '../components/charts/PriceChart'
import ConsumptionChart from '../components/charts/ConsumptionChart'
import RenewableChart from '../components/charts/RenewableChart'

const StatisticsScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()

  const stats = [
    {
      title: 'Precio Promedio',
      value: `${data?.currentPrice || 0} €/kWh`,
      description: 'Últimas 24 horas',
      color: theme.colors.secondary,
    },
    {
      title: 'Energía Verde',
      value: `${data?.renewablePercentage || 0}%`,
      description: 'Porcentaje renovable',
      color: '#4CAF50',
    },
    {
      title: 'Región',
      value: data?.region || 'N/A',
      description: 'Ubicación actual',
      color: theme.colors.primary,
    },
    {
      title: 'Última Actualización',
      value: data?.timestamp ? new Date(data.timestamp).toLocaleTimeString('es-ES') : 'N/A',
      description: 'Timestamp',
      color: theme.colors.onSurface,
    },
  ]

  return (
    <ScrollView className="flex-1 p-5">
      <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
        Estadísticas de Electricidad
      </Text>

      <View className="mb-6">
        {stats.map((stat, index) => (
          <Card key={index} className="mb-4 card-glass">
            <Card.Content className="p-4">
              <Text variant="titleMedium" className="text-white mb-2">
                {stat.title}
              </Text>
              <Text 
                variant="displaySmall" 
                className="font-bold mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                {stat.description}
              </Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      <View className="flex-row gap-3">
        <Button 
          mode="contained"
          onPress={() => navigation.navigate('PriceHistory' as never, { days: 7 } as never)}
          className="flex-1"
          buttonColor={theme.colors.secondary}
        >
          Historial 7 días
        </Button>
        <Button 
          mode="contained"
          onPress={() => navigation.navigate('PriceHistory' as never, { days: 30 } as never)}
          className="flex-1"
          buttonColor={theme.colors.secondary}
        >
          Historial 30 días
        </Button>
      </View>

      {/* Gráficos */}
      <Card className="mt-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4 text-center">
            Gráficos de Electricidad
          </Text>
          
          <View className="space-y-6">
            <PriceChart title="Precio por Hora" />
            <ConsumptionChart title="Consumo por Hora" />
            <RenewableChart title="Energía Renovable" />
          </View>
        </Card.Content>
      </Card>

      <Card className="mt-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-center mb-3 gradient-text">
            Información Adicional
          </Text>
          <Text variant="bodyMedium" className="text-white/80 text-center">
            Esta pantalla muestra estadísticas detalladas sobre el consumo y precio de la electricidad en tu región.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default StatisticsScreen
