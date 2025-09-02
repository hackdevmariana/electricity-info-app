import { VictoryThemeDefinition } from 'victory-native'

// Tipos para datos de gráficos
export interface ChartDataPoint {
  x: string | number | Date
  y: number
  label?: string
  color?: string
}

export interface ChartData {
  id: string
  data: ChartDataPoint[]
  color?: string
  strokeColor?: string
  fillColor?: string
}

// Tipos para configuraciones de gráficos
export interface ChartConfig {
  width?: number
  height?: number
  padding?: number | { top?: number; bottom?: number; left?: number; right?: number }
  animate?: boolean
  animationDuration?: number
  theme?: VictoryThemeDefinition
}

// Tipos específicos para diferentes tipos de gráficos
export interface LineChartConfig extends ChartConfig {
  showPoints?: boolean
  showGrid?: boolean
  showAxis?: boolean
  curve?: 'linear' | 'natural' | 'step' | 'stepBefore' | 'stepAfter' | 'basis' | 'basisOpen' | 'basisClosed' | 'cardinal' | 'cardinalOpen' | 'cardinalClosed' | 'monotoneX' | 'monotoneY'
  interpolation?: 'linear' | 'natural' | 'step' | 'stepBefore' | 'stepAfter' | 'basis' | 'basisOpen' | 'basisClosed' | 'cardinal' | 'cardinalOpen' | 'cardinalClosed' | 'monotoneX' | 'monotoneY'
}

export interface BarChartConfig extends ChartConfig {
  horizontal?: boolean
  showLabels?: boolean
  barRatio?: number
  cornerRadius?: number
}

export interface AreaChartConfig extends ChartConfig {
  showPoints?: boolean
  showGrid?: boolean
  gradient?: boolean
  interpolation?: 'linear' | 'natural' | 'step' | 'stepBefore' | 'stepAfter' | 'basis' | 'basisOpen' | 'basisClosed' | 'cardinal' | 'cardinalOpen' | 'cardinalClosed' | 'monotoneX' | 'monotoneY'
}

export interface PieChartConfig extends ChartConfig {
  showLabels?: boolean
  labelRadius?: number
  innerRadius?: number
  padAngle?: number
}

// Tipos para datos de electricidad específicos
export interface ElectricityChartData {
  timestamp: string
  price: number
  renewablePercentage: number
  consumption: number
  region: string
}

export interface PriceHistoryData {
  date: string
  price: number
  averagePrice: number
  maxPrice: number
  minPrice: number
  renewablePercentage: number
}

export interface ConsumptionData {
  hour: string
  consumption: number
  price: number
  isPeak: boolean
}

// Tipos para configuraciones de temas
export interface VictoryThemeConfig {
  primary: string
  secondary: string
  accent: string
  background: string
  text: string
  grid: string
  axis: string
}

// Tipos para eventos de gráficos
export interface ChartEvent {
  target: string
  eventKey: string | number
  data: ChartDataPoint
  index: number
}

export interface ChartEventHandlers {
  onClick?: (event: ChartEvent) => void
  onMouseEnter?: (event: ChartEvent) => void
  onMouseLeave?: (event: ChartEvent) => void
  onTouchStart?: (event: ChartEvent) => void
  onTouchEnd?: (event: ChartEvent) => void
}

// Tipos para tooltips
export interface TooltipConfig {
  show?: boolean
  style?: {
    fill?: string
    stroke?: string
    fontSize?: number
    fontFamily?: string
  }
  flyoutStyle?: {
    fill?: string
    stroke?: string
    strokeWidth?: number
  }
}

// Tipos para leyendas
export interface LegendConfig {
  show?: boolean
  orientation?: 'horizontal' | 'vertical'
  gutter?: number
  style?: {
    fill?: string
    fontSize?: number
    fontFamily?: string
  }
}

// Tipos para ejes
export interface AxisConfig {
  show?: boolean
  style?: {
    axis?: {
      stroke?: string
      strokeWidth?: number
    }
    axisLabel?: {
      fill?: string
      fontSize?: number
      fontFamily?: string
    }
    tickLabels?: {
      fill?: string
      fontSize?: number
      fontFamily?: string
    }
    grid?: {
      stroke?: string
      strokeWidth?: number
      strokeDasharray?: string
    }
  }
  tickFormat?: (t: any) => string
  tickCount?: number
  domain?: [number, number]
}
