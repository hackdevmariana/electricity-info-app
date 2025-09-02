import React from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, useTheme, Button } from 'react-native-paper'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'
import { NavigationProps, ElectricityDetailsParams } from '../types/navigation'

const ElectricityDetailsScreen: React.FC<NavigationProps> = ({ navigation, route }) => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  const { region } = route.params as ElectricityDetailsParams

  const currentRegion = region || data?.region || 'Madrid'

  const regionData = {
    name: currentRegion,
    currentPrice: data?.currentPrice || 0.15,
    renewablePercentage: data?.renewablePercentage || 45,
    population: '3.2M',
    totalConsumption: '2.1 TWh',
    greenEnergyTarget: '70%',
    lastUpdate: data?.timestamp || new Date().toISOString(),
  }

  return (
    <ScrollView className="flex-1 p-5">
      <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
        Detalles de {currentRegion}
      </Text>

      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4">
            Información General
          </Text>
          <View className="space-y-3">
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Población
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {regionData.population}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Consumo Total
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {regionData.totalConsumption}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Objetivo Energía Verde
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {regionData.greenEnergyTarget}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4">
            Precios Actuales
          </Text>
          <View className="space-y-3">
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Precio Actual
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {regionData.currentPrice} €/kWh
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Precio Promedio (24h)
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {(regionData.currentPrice * 0.95).toFixed(2)} €/kWh
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Precio Máximo (24h)
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {(regionData.currentPrice * 1.2).toFixed(2)} €/kWh
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Precio Mínimo (24h)
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {(regionData.currentPrice * 0.8).toFixed(2)} €/kWh
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4">
            Energía Renovable
          </Text>
          <View className="space-y-3">
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Porcentaje Actual
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {regionData.renewablePercentage}%
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Objetivo 2030
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {regionData.greenEnergyTarget}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Progreso
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {Math.round((regionData.renewablePercentage / 70) * 100)}%
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      <View className="flex-row gap-3 mb-6">
        <Button 
          mode="contained"
          onPress={() => navigation.navigate('PriceHistory' as never, { days: 7 } as never)}
          className="flex-1"
          buttonColor={theme.colors.secondary}
        >
          Ver Historial
        </Button>
        <Button 
          mode="outlined"
          onPress={() => navigation.goBack()}
          className="flex-1"
          textColor={theme.colors.onSurface}
          style={{ borderColor: theme.colors.onSurface }}
        >
          Volver
        </Button>
      </View>

      <Card className="card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-center mb-3 gradient-text">
            Información de la Región
          </Text>
          <Text variant="bodyMedium" className="text-white/80 text-center">
            Última actualización: {new Date(regionData.lastUpdate).toLocaleString('es-ES')}
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default ElectricityDetailsScreen
