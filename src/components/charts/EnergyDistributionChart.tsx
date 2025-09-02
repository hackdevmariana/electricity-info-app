import React from 'react'
import { View } from 'react-native'
import { Text, useTheme } from 'react-native-paper'
import { VictoryPie, VictoryLabel } from 'victory-native'
import { useElectricityCharts } from '../../hooks/useVictoryCharts'
import { chartColors } from '../../config/victoryTheme'

interface EnergyDistributionChartProps {
  title?: string
  showLabels?: boolean
  height?: number
  width?: number
}

const EnergyDistributionChart: React.FC<EnergyDistributionChartProps> = ({
  title = 'Distribución de Energía',
  showLabels = true,
  height = 300,
  width = 300,
}) => {
  const theme = useTheme()
  const { energyDistributionData, pieConfig } = useElectricityCharts()

  const chartConfig = {
    ...pieConfig,
    width,
    height,
  }

  const colorScale = [
    chartColors.renewable,
    chartColors.fossil,
    chartColors.nuclear,
    chartColors.hydro,
  ]

  return (
    <View className="items-center">
      {title && (
        <Text variant="titleMedium" className="text-white mb-4 text-center">
          {title}
        </Text>
      )}
      
      <VictoryPie
        data={energyDistributionData}
        width={chartConfig.width}
        height={chartConfig.height}
        padding={chartConfig.padding}
        theme={chartConfig.theme}
        colorScale={colorScale}
        animate={{
          duration: 1000,
          onLoad: { duration: 500 },
        }}
        labelRadius={chartConfig.labelRadius}
        innerRadius={chartConfig.innerRadius}
        padAngle={chartConfig.padAngle}
        labels={showLabels ? ({ datum }) => `${datum.x}: ${datum.y}%` : undefined}
        labelComponent={
          showLabels ? (
            <VictoryLabel
              style={{
                fill: 'rgba(255, 255, 255, 0.8)',
                fontSize: 12,
                fontFamily: 'System',
              }}
            />
          ) : undefined
        }
        style={{
          data: {
            stroke: '#ffffff',
            strokeWidth: 2,
          },
        }}
      />
    </View>
  )
}

export default EnergyDistributionChart
