import { useMemo } from 'react'
import { useTheme } from 'react-native-paper'
import { customVictoryTheme, darkVictoryTheme, lightVictoryTheme, chartColors } from '../config/victoryTheme'
import { ChartDataPoint, ChartData, LineChartConfig, BarChartConfig, AreaChartConfig, PieChartConfig } from '../types/victory'

// Hook principal para Victory Native
export const useVictoryCharts = () => {
  const theme = useTheme()
  
  // Seleccionar tema basado en el modo oscuro/claro
  const victoryTheme = useMemo(() => {
    return theme.dark ? darkVictoryTheme : lightVictoryTheme
  }, [theme.dark])

  // Función para generar datos de ejemplo
  const generateSampleData = (count: number = 24, baseValue: number = 0.15): ChartDataPoint[] => {
    return Array.from({ length: count }, (_, i) => {
      const hour = i
      const variation = (Math.random() - 0.5) * 0.1
      const price = baseValue + variation
      
      return {
        x: `${hour.toString().padStart(2, '0')}:00`,
        y: Math.max(0, price),
        label: `${price.toFixed(3)} €/kWh`,
      }
    })
  }

  // Función para generar datos de consumo por hora
  const generateConsumptionData = (): ChartDataPoint[] => {
    return Array.from({ length: 24 }, (_, i) => {
      const hour = i
      const baseConsumption = 2.5
      const peakMultiplier = (hour >= 8 && hour <= 12) || (hour >= 18 && hour <= 22) ? 1.5 : 0.8
      const randomVariation = 0.2 + Math.random() * 0.6
      const consumption = baseConsumption * peakMultiplier * randomVariation
      
      return {
        x: `${hour.toString().padStart(2, '0')}:00`,
        y: consumption,
        label: `${consumption.toFixed(1)} kWh`,
      }
    })
  }

  // Función para generar datos de energía renovable
  const generateRenewableData = (): ChartDataPoint[] => {
    return Array.from({ length: 24 }, (_, i) => {
      const hour = i
      const baseRenewable = 45
      const solarMultiplier = hour >= 6 && hour <= 18 ? 1.3 : 0.7
      const windMultiplier = 0.8 + Math.random() * 0.4
      const renewable = baseRenewable * solarMultiplier * windMultiplier
      
      return {
        x: `${hour.toString().padStart(2, '0')}:00`,
        y: Math.min(100, Math.max(0, renewable)),
        label: `${renewable.toFixed(0)}%`,
      }
    })
  }

  // Función para generar datos de precios históricos
  const generatePriceHistoryData = (days: number = 7): ChartDataPoint[] => {
    const today = new Date()
    return Array.from({ length: days }, (_, i) => {
      const date = new Date(today)
      date.setDate(date.getDate() - (days - 1 - i))
      
      const basePrice = 0.15
      const variation = (Math.random() - 0.5) * 0.08
      const price = basePrice + variation
      
      return {
        x: date.toLocaleDateString('es-ES', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        }),
        y: Math.max(0, price),
        label: `${price.toFixed(3)} €/kWh`,
      }
    })
  }

  // Función para generar datos de distribución de energía
  const generateEnergyDistributionData = (): ChartDataPoint[] => {
    return [
      { x: 'Renovable', y: 45, label: '45%' },
      { x: 'Fósil', y: 35, label: '35%' },
      { x: 'Nuclear', y: 15, label: '15%' },
      { x: 'Hidro', y: 5, label: '5%' },
    ]
  }

  // Función para generar datos de comparación regional
  const generateRegionalComparisonData = (): ChartDataPoint[] => {
    return [
      { x: 'Madrid', y: 0.18, label: '0.180 €/kWh' },
      { x: 'Barcelona', y: 0.16, label: '0.160 €/kWh' },
      { x: 'Valencia', y: 0.15, label: '0.150 €/kWh' },
      { x: 'Sevilla', y: 0.17, label: '0.170 €/kWh' },
      { x: 'Bilbao', y: 0.14, label: '0.140 €/kWh' },
    ]
  }

  // Configuraciones predefinidas para diferentes tipos de gráficos
  const chartConfigs = useMemo(() => ({
    line: {
      width: 350,
      height: 200,
      padding: { top: 20, bottom: 40, left: 50, right: 20 },
      animate: true,
      animationDuration: 1000,
      theme: victoryTheme,
      showPoints: true,
      showGrid: true,
      showAxis: true,
      curve: 'monotoneX' as const,
    } as LineChartConfig,
    
    area: {
      width: 350,
      height: 200,
      padding: { top: 20, bottom: 40, left: 50, right: 20 },
      animate: true,
      animationDuration: 1000,
      theme: victoryTheme,
      showPoints: false,
      showGrid: true,
      gradient: true,
      interpolation: 'monotoneX' as const,
    } as AreaChartConfig,
    
    bar: {
      width: 350,
      height: 200,
      padding: { top: 20, bottom: 40, left: 50, right: 20 },
      animate: true,
      animationDuration: 1000,
      theme: victoryTheme,
      horizontal: false,
      showLabels: true,
      barRatio: 0.8,
      cornerRadius: 4,
    } as BarChartConfig,
    
    pie: {
      width: 300,
      height: 300,
      padding: 50,
      animate: true,
      animationDuration: 1000,
      theme: victoryTheme,
      showLabels: true,
      labelRadius: 120,
      innerRadius: 60,
      padAngle: 2,
    } as PieChartConfig,
  }), [victoryTheme])

  // Función para obtener colores de gráficos
  const getChartColors = (index: number = 0): string => {
    const colors = Object.values(chartColors)
    return colors[index % colors.length]
  }

  // Función para formatear valores de tooltip
  const formatTooltipValue = (value: number, unit: string = '€/kWh'): string => {
    if (unit === '€/kWh') {
      return `${value.toFixed(3)} ${unit}`
    } else if (unit === 'kWh') {
      return `${value.toFixed(1)} ${unit}`
    } else if (unit === '%') {
      return `${value.toFixed(0)}${unit}`
    }
    return value.toString()
  }

  // Función para crear datos con colores personalizados
  const createColoredData = (data: ChartDataPoint[], color?: string): ChartData => {
    return {
      id: 'chart-data',
      data: data.map((point, index) => ({
        ...point,
        color: color || getChartColors(index),
      })),
      color: color || chartColors.primary,
    }
  }

  return {
    // Temas
    victoryTheme,
    chartColors,
    
    // Generadores de datos
    generateSampleData,
    generateConsumptionData,
    generateRenewableData,
    generatePriceHistoryData,
    generateEnergyDistributionData,
    generateRegionalComparisonData,
    
    // Configuraciones
    chartConfigs,
    
    // Utilidades
    getChartColors,
    formatTooltipValue,
    createColoredData,
  }
}

// Hook específico para gráficos de electricidad
export const useElectricityCharts = () => {
  const { 
    victoryTheme, 
    generateSampleData, 
    generateConsumptionData, 
    generateRenewableData,
    generatePriceHistoryData,
    generateEnergyDistributionData,
    chartConfigs,
    formatTooltipValue,
  } = useVictoryCharts()

  // Datos de precios por hora
  const priceData = useMemo(() => generateSampleData(24, 0.15), [generateSampleData])
  
  // Datos de consumo por hora
  const consumptionData = useMemo(() => generateConsumptionData(), [generateConsumptionData])
  
  // Datos de energía renovable
  const renewableData = useMemo(() => generateRenewableData(), [generateRenewableData])
  
  // Datos de precios históricos (7 días)
  const priceHistoryData = useMemo(() => generatePriceHistoryData(7), [generatePriceHistoryData])
  
  // Datos de distribución de energía
  const energyDistributionData = useMemo(() => generateEnergyDistributionData(), [generateEnergyDistributionData])

  return {
    // Datos
    priceData,
    consumptionData,
    renewableData,
    priceHistoryData,
    energyDistributionData,
    
    // Configuraciones
    lineConfig: chartConfigs.line,
    areaConfig: chartConfigs.area,
    barConfig: chartConfigs.bar,
    pieConfig: chartConfigs.pie,
    
    // Utilidades
    formatTooltipValue,
    victoryTheme,
  }
}
