import React from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, useTheme, Button, Chip } from 'react-native-paper'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'
import { NavigationProps, PriceHistoryParams } from '../types/navigation'

const PriceHistoryScreen: React.FC<NavigationProps> = ({ navigation, route }) => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  const { days = 7 } = route.params as PriceHistoryParams

  // Datos simulados para el historial
  const generateHistoryData = (days: number) => {
    const data = []
    const basePrice = 0.15
    const today = new Date()
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      
      const variation = (Math.random() - 0.5) * 0.1 // ±5% variation
      const price = basePrice + variation
      
      data.push({
        date: date.toLocaleDateString('es-ES', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        }),
        price: price.toFixed(3),
        change: variation > 0 ? '+' : '',
        percentage: ((variation / basePrice) * 100).toFixed(1),
        renewable: Math.floor(Math.random() * 30) + 30, // 30-60%
      })
    }
    
    return data
  }

  const historyData = generateHistoryData(days)
  const currentPrice = data?.currentPrice || 0.15
  const averagePrice = historyData.reduce((sum, item) => sum + parseFloat(item.price), 0) / historyData.length
  const maxPrice = Math.max(...historyData.map(item => parseFloat(item.price)))
  const minPrice = Math.min(...historyData.map(item => parseFloat(item.price)))

  return (
    <ScrollView className="flex-1 p-5">
      <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
        Historial de Precios
      </Text>

      {/* Resumen */}
      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4">
            Resumen ({days} días)
          </Text>
          <View className="space-y-3">
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Precio Actual
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {currentPrice.toFixed(3)} €/kWh
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Precio Promedio
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {averagePrice.toFixed(3)} €/kWh
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Precio Máximo
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {maxPrice.toFixed(3)} €/kWh
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Precio Mínimo
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                {minPrice.toFixed(3)} €/kWh
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Historial detallado */}
      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4">
            Historial Detallado
          </Text>
          <View className="space-y-3">
            {historyData.map((item, index) => (
              <View key={index} className="flex-row justify-between items-center py-2 border-b border-white/10">
                <View className="flex-1">
                  <Text variant="bodyMedium" className="text-white">
                    {item.date}
                  </Text>
                  <Text variant="bodySmall" className="text-white/60">
                    Energía verde: {item.renewable}%
                  </Text>
                </View>
                <View className="items-end">
                  <Text variant="bodyMedium" className="text-white font-semibold">
                    {item.price} €/kWh
                  </Text>
                  <Chip 
                    mode="outlined"
                    textStyle={{ 
                      color: parseFloat(item.percentage) > 0 ? theme.colors.error : theme.colors.secondary,
                      fontSize: 12
                    }}
                    style={{ 
                      borderColor: parseFloat(item.percentage) > 0 ? theme.colors.error : theme.colors.secondary,
                      height: 24
                    }}
                  >
                    {item.change}{item.percentage}%
                  </Chip>
                </View>
              </View>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Filtros */}
      <View className="flex-row gap-2 mb-6">
        <Chip 
          selected={days === 7}
          onPress={() => navigation.setParams({ days: 7 } as never)}
          selectedColor={theme.colors.secondary}
        >
          7 días
        </Chip>
        <Chip 
          selected={days === 30}
          onPress={() => navigation.setParams({ days: 30 } as never)}
          selectedColor={theme.colors.secondary}
        >
          30 días
        </Chip>
        <Chip 
          selected={days === 90}
          onPress={() => navigation.setParams({ days: 90 } as never)}
          selectedColor={theme.colors.secondary}
        >
          90 días
        </Chip>
      </View>

      <View className="flex-row gap-3 mb-6">
        <Button 
          mode="contained"
          onPress={() => {}}
          className="flex-1"
          buttonColor={theme.colors.secondary}
        >
          Exportar Datos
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
            Información del Historial
          </Text>
          <Text variant="bodyMedium" className="text-white/80 text-center">
            Los datos se actualizan cada hora. Los precios incluyen impuestos y cargos de red.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default PriceHistoryScreen
