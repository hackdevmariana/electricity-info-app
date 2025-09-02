# Victory Native - Guía Completa

## 📋 Índice
1. [Instalación y Configuración](#instalación-y-configuración)
2. [Tipos de Gráficos](#tipos-de-gráficos)
3. [Hooks Personalizados](#hooks-personalizados)
4. [Componentes de Gráficos](#componentes-de-gráficos)
5. [Temas y Personalización](#temas-y-personalización)
6. [Generación de Datos](#generación-de-datos)
7. [Mejores Prácticas](#mejores-prácticas)
8. [Troubleshooting](#troubleshooting)

## 🚀 Instalación y Configuración

### Dependencias Instaladas
```bash
npm install victory-native react-native-svg
```

### Configuración Base
```typescript
// App.tsx
import { Svg } from 'react-native-svg'
import { VictoryChart } from 'victory-native'

// Victory Native requiere Svg como wrapper
<Svg>
  <VictoryChart>
    {/* Gráficos aquí */}
  </VictoryChart>
</Svg>
```

## 📊 Tipos de Gráficos

### 1. Gráfico de Líneas (Line Chart)
```typescript
import { VictoryChart, VictoryLine, VictoryAxis, VictoryGrid } from 'victory-native'

<VictoryChart>
  <VictoryGrid />
  <VictoryAxis />
  <VictoryAxis dependentAxis />
  <VictoryLine data={data} />
</VictoryChart>
```

### 2. Gráfico de Áreas (Area Chart)
```typescript
import { VictoryChart, VictoryArea, VictoryAxis, VictoryGrid } from 'victory-native'

<VictoryChart>
  <VictoryGrid />
  <VictoryAxis />
  <VictoryAxis dependentAxis />
  <VictoryArea data={data} />
</VictoryChart>
```

### 3. Gráfico de Barras (Bar Chart)
```typescript
import { VictoryChart, VictoryBar, VictoryAxis, VictoryGrid } from 'victory-native'

<VictoryChart>
  <VictoryGrid />
  <VictoryAxis />
  <VictoryAxis dependentAxis />
  <VictoryBar data={data} />
</VictoryChart>
```

### 4. Gráfico Circular (Pie Chart)
```typescript
import { VictoryPie, VictoryLabel } from 'victory-native'

<VictoryPie
  data={data}
  colorScale={colorScale}
  labels={({ datum }) => `${datum.x}: ${datum.y}%`}
/>
```

## 🎣 Hooks Personalizados

### useVictoryCharts
```typescript
import { useVictoryCharts } from '../hooks/useVictoryCharts'

const MyComponent = () => {
  const { 
    victoryTheme, 
    generateSampleData, 
    chartConfigs,
    formatTooltipValue 
  } = useVictoryCharts()
  
  const data = generateSampleData(24, 0.15)
  
  return (
    <VictoryChart theme={victoryTheme}>
      <VictoryLine data={data} />
    </VictoryChart>
  )
}
```

### useElectricityCharts
```typescript
import { useElectricityCharts } from '../hooks/useVictoryCharts'

const MyComponent = () => {
  const { 
    priceData, 
    consumptionData, 
    renewableData,
    lineConfig,
    areaConfig 
  } = useElectricityCharts()
  
  return (
    <VictoryChart {...lineConfig}>
      <VictoryLine data={priceData} />
    </VictoryChart>
  )
}
```

## 🧩 Componentes de Gráficos

### PriceChart
```typescript
import PriceChart from '../components/charts/PriceChart'

<PriceChart
  title="Precio de Electricidad por Hora"
  showTooltip={true}
  showGrid={true}
  height={200}
  width={350}
/>
```

### ConsumptionChart
```typescript
import ConsumptionChart from '../components/charts/ConsumptionChart'

<ConsumptionChart
  title="Consumo de Electricidad por Hora"
  showTooltip={true}
  showGrid={true}
  height={200}
  width={350}
/>
```

### RenewableChart
```typescript
import RenewableChart from '../components/charts/RenewableChart'

<RenewableChart
  title="Energía Renovable por Hora"
  showTooltip={true}
  showGrid={true}
  height={200}
  width={350}
/>
```

### EnergyDistributionChart
```typescript
import EnergyDistributionChart from '../components/charts/EnergyDistributionChart'

<EnergyDistributionChart
  title="Distribución de Energía"
  showLabels={true}
  height={300}
  width={300}
/>
```

### ChartGallery
```typescript
import ChartGallery from '../components/charts/ChartGallery'

<ChartGallery
  title="Galería de Gráficos"
  showTitle={true}
/>
```

## 🎨 Temas y Personalización

### Tema Personalizado
```typescript
// src/config/victoryTheme.ts
export const customVictoryTheme: VictoryThemeDefinition = {
  axis: {
    style: {
      axis: {
        fill: 'transparent',
        stroke: 'rgba(255, 255, 255, 0.3)',
        strokeWidth: 1,
      },
      axisLabel: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
      grid: {
        fill: 'none',
        stroke: 'rgba(255, 255, 255, 0.1)',
        strokeWidth: 1,
        strokeDasharray: '5, 5',
      },
    },
  },
  line: {
    style: {
      data: {
        fill: 'transparent',
        stroke: '#00d2d3',
        strokeWidth: 3,
      },
    },
  },
}
```

### Colores de Gráficos
```typescript
export const chartColors = {
  primary: '#00d2d3',
  secondary: '#ff9ff3',
  accent: '#54a0ff',
  success: '#10ac84',
  warning: '#ff9f43',
  error: '#ff4757',
  renewable: '#00d2d3',
  fossil: '#ff4757',
  nuclear: '#ff9f43',
  hydro: '#54a0ff',
  solar: '#ff9ff3',
  wind: '#10ac84',
}
```

### Configuración de Tooltips
```typescript
export const tooltipConfig = {
  style: {
    fill: 'rgba(0, 0, 0, 0.9)',
    stroke: 'rgba(255, 255, 255, 0.3)',
    fontSize: 12,
    fontFamily: 'System',
  },
  flyoutStyle: {
    fill: 'rgba(0, 0, 0, 0.9)',
    stroke: 'rgba(255, 255, 255, 0.3)',
    strokeWidth: 1,
  },
}
```

## 📈 Generación de Datos

### Datos de Precios
```typescript
const generateSampleData = (count: number = 24, baseValue: number = 0.15) => {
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
```

### Datos de Consumo
```typescript
const generateConsumptionData = () => {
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
```

### Datos de Energía Renovable
```typescript
const generateRenewableData = () => {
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
```

## 🎯 Mejores Prácticas

### 1. Configuración de Tema
```typescript
// Usar tema personalizado basado en el modo oscuro/claro
const victoryTheme = useMemo(() => {
  return theme.dark ? darkVictoryTheme : lightVictoryTheme
}, [theme.dark])
```

### 2. Animaciones
```typescript
// Configurar animaciones suaves
<VictoryChart
  animate={{ duration: 1000 }}
  containerComponent={
    <VictoryVoronoiContainer
      labels={({ datum }) => formatTooltipValue(datum.y)}
      labelComponent={<VictoryTooltip />}
    />
  }
>
```

### 3. Responsive Design
```typescript
// Usar dimensiones dinámicas
const { width } = useWindowDimensions()
const chartWidth = Math.min(width - 40, 350)

<VictoryChart width={chartWidth} height={200}>
```

### 4. Tooltips Interactivos
```typescript
// Configurar tooltips con información útil
<VictoryVoronoiContainer
  labels={({ datum }) => `${datum.x}: ${datum.y} €/kWh`}
  labelComponent={
    <VictoryTooltip
      style={{ fontSize: 12 }}
      flyoutStyle={{ fill: 'rgba(0, 0, 0, 0.9)' }}
    />
  }
/>
```

### 5. Gestión de Datos
```typescript
// Usar useMemo para optimizar rendimiento
const chartData = useMemo(() => generateSampleData(24, 0.15), [])
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Gráficos no se Renderizan
```typescript
// Asegurar que VictoryChart esté dentro de Svg
import { Svg } from 'react-native-svg'

<Svg>
  <VictoryChart>
    <VictoryLine data={data} />
  </VictoryChart>
</Svg>
```

#### 2. Errores de Tipos
```typescript
// Usar tipos correctos para datos
interface ChartDataPoint {
  x: string | number | Date
  y: number
  label?: string
}

const data: ChartDataPoint[] = [
  { x: '00:00', y: 0.15, label: '0.150 €/kWh' },
]
```

#### 3. Animaciones Lentas
```typescript
// Optimizar animaciones
<VictoryChart
  animate={{ duration: 500 }}
  theme={victoryTheme}
>
```

#### 4. Tooltips no Funcionan
```typescript
// Verificar configuración de tooltips
<VictoryVoronoiContainer
  labels={({ datum }) => datum.label}
  labelComponent={<VictoryTooltip />}
/>
```

### Debugging
```typescript
// Habilitar logs de Victory
if (__DEV__) {
  console.log('Chart data:', data)
  console.log('Chart config:', config)
}
```

## 📚 Recursos Adicionales

### Documentación Oficial
- [Victory Native Docs](https://formidable.com/open-source/victory/docs/native/)
- [Victory Chart Components](https://formidable.com/open-source/victory/docs/victory-chart/)
- [Victory Line](https://formidable.com/open-source/victory/docs/victory-line/)
- [Victory Area](https://formidable.com/open-source/victory/docs/victory-area/)
- [Victory Bar](https://formidable.com/open-source/victory/docs/victory-bar/)
- [Victory Pie](https://formidable.com/open-source/victory/docs/victory-pie/)

### Ejemplos de Uso
- Ver `src/components/charts/PriceChart.tsx`
- Ver `src/components/charts/ConsumptionChart.tsx`
- Ver `src/components/charts/RenewableChart.tsx`
- Ver `src/components/charts/EnergyDistributionChart.tsx`
- Ver `src/components/charts/ChartGallery.tsx`

### Configuración
- Ver `src/config/victoryTheme.ts`
- Ver `src/hooks/useVictoryCharts.ts`
- Ver `src/types/victory.ts`

## 🎨 Personalización Avanzada

### Gráficos Combinados
```typescript
<VictoryChart>
  <VictoryGrid />
  <VictoryAxis />
  <VictoryAxis dependentAxis />
  <VictoryLine data={priceData} />
  <VictoryArea data={consumptionData} />
</VictoryChart>
```

### Gráficos con Múltiples Series
```typescript
<VictoryChart>
  <VictoryLine data={series1} />
  <VictoryLine data={series2} />
  <VictoryLine data={series3} />
</VictoryChart>
```

### Gráficos Interactivos
```typescript
<VictoryChart
  containerComponent={
    <VictoryVoronoiContainer
      labels={({ datum }) => datum.label}
      labelComponent={<VictoryTooltip />}
    />
  }
>
```

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración de Victory Native.
