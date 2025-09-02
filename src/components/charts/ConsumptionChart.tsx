import React from 'react'
import { View } from 'react-native'
import { Text, useTheme } from 'react-native-paper'
import { VictoryChart, VictoryArea, VictoryAxis, VictoryGrid, VictoryTooltip, VictoryVoronoiContainer } from 'victory-native'
import { useElectricityCharts } from '../../hooks/useVictoryCharts'

interface ConsumptionChartProps {
  title?: string
  showTooltip?: boolean
  showGrid?: boolean
  height?: number
  width?: number
}

const ConsumptionChart: React.FC<ConsumptionChartProps> = ({
  title = 'Consumo de Electricidad por Hora',
  showTooltip = true,
  showGrid = true,
  height = 200,
  width = 350,
}) => {
  const theme = useTheme()
  const { consumptionData, areaConfig, formatTooltipValue } = useElectricityCharts()

  const chartConfig = {
    ...areaConfig,
    width,
    height,
  }

  return (
    <View className="items-center">
      {title && (
        <Text variant="titleMedium" className="text-white mb-4 text-center">
          {title}
        </Text>
      )}
      
      <VictoryChart
        width={chartConfig.width}
        height={chartConfig.height}
        padding={chartConfig.padding}
        theme={chartConfig.theme}
        animate={{ duration: chartConfig.animationDuration }}
        containerComponent={
          showTooltip
            ? <VictoryVoronoiContainer
                labels={({ datum }) => formatTooltipValue(datum.y, 'kWh')}
                labelComponent={<VictoryTooltip />}
              />
            : undefined
        }
      >
        {showGrid && <VictoryGrid />}
        
        <VictoryAxis
          dependentAxis
          tickFormat={(t) => `${t.toFixed(1)} kWh`}
          style={{
            axis: { stroke: 'rgba(255, 255, 255, 0.3)' },
            grid: { stroke: 'rgba(255, 255, 255, 0.1)', strokeDasharray: '5, 5' },
            tickLabels: { fill: 'rgba(255, 255, 255, 0.6)', fontSize: 10 },
          }}
        />
        
        <VictoryAxis
          tickFormat={(t) => t}
          style={{
            axis: { stroke: 'rgba(255, 255, 255, 0.3)' },
            tickLabels: { fill: 'rgba(255, 255, 255, 0.6)', fontSize: 10 },
          }}
        />
        
        <VictoryArea
          data={consumptionData}
          style={{
            data: {
              fill: `rgba(0, 210, 211, 0.3)`,
              stroke: theme.colors.secondary,
              strokeWidth: 2,
            },
          }}
          animate={{
            duration: 1000,
            onLoad: { duration: 500 },
          }}
        />
      </VictoryChart>
    </View>
  )
}

export default ConsumptionChart
