import React, { useState } from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, Button, Chip, useTheme } from 'react-native-paper'
import PriceChart from './PriceChart'
import ConsumptionChart from './ConsumptionChart'
import RenewableChart from './RenewableChart'
import EnergyDistributionChart from './EnergyDistributionChart'

type ChartType = 'price' | 'consumption' | 'renewable' | 'distribution'

interface ChartGalleryProps {
  title?: string
  showTitle?: boolean
}

const ChartGallery: React.FC<ChartGalleryProps> = ({
  title = 'Galería de Gráficos',
  showTitle = true,
}) => {
  const theme = useTheme()
  const [selectedChart, setSelectedChart] = useState<ChartType>('price')

  const charts = [
    { id: 'price', label: 'Precios', component: PriceChart },
    { id: 'consumption', label: 'Consumo', component: ConsumptionChart },
    { id: 'renewable', label: 'Renovable', component: RenewableChart },
    { id: 'distribution', label: 'Distribución', component: EnergyDistributionChart },
  ]

  const renderChart = () => {
    const chart = charts.find(c => c.id === selectedChart)
    if (!chart) return null

    const ChartComponent = chart.component
    return <ChartComponent />
  }

  return (
    <ScrollView className="flex-1 p-5">
      {showTitle && (
        <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
          {title}
        </Text>
      )}

      {/* Selector de gráficos */}
      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-4">
            Seleccionar Gráfico
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {charts.map((chart) => (
              <Chip
                key={chart.id}
                selected={selectedChart === chart.id}
                onPress={() => setSelectedChart(chart.id as ChartType)}
                selectedColor={theme.colors.secondary}
                className="mb-2"
              >
                {chart.label}
              </Chip>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Gráfico seleccionado */}
      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-4 text-center">
            {charts.find(c => c.id === selectedChart)?.label}
          </Text>
          <View className="items-center">
            {renderChart()}
          </View>
        </Card.Content>
      </Card>

      {/* Información de los gráficos */}
      <Card className="card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-center mb-3 gradient-text">
            Información de los Gráficos
          </Text>
          <View className="space-y-3">
            <View>
              <Text variant="bodyMedium" className="text-white font-semibold">
                Gráfico de Precios
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                Muestra la evolución del precio de la electricidad a lo largo del día.
              </Text>
            </View>
            <View>
              <Text variant="bodyMedium" className="text-white font-semibold">
                Gráfico de Consumo
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                Visualiza el patrón de consumo de electricidad por hora.
              </Text>
            </View>
            <View>
              <Text variant="bodyMedium" className="text-white font-semibold">
                Gráfico de Energía Renovable
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                Representa el porcentaje de energía renovable disponible.
              </Text>
            </View>
            <View>
              <Text variant="bodyMedium" className="text-white font-semibold">
                Gráfico de Distribución
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                Muestra la distribución de diferentes fuentes de energía.
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default ChartGallery
