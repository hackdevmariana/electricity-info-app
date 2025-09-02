import { VictoryThemeDefinition } from 'victory-native'

// Tema personalizado para Victory Native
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
        padding: 8,
      },
      grid: {
        fill: 'none',
        stroke: 'rgba(255, 255, 255, 0.1)',
        strokeWidth: 1,
        strokeDasharray: '5, 5',
      },
      tickLabels: {
        fill: 'rgba(255, 255, 255, 0.6)',
        fontSize: 10,
        fontFamily: 'System',
        padding: 4,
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
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  area: {
    style: {
      data: {
        fill: 'rgba(0, 210, 211, 0.2)',
        stroke: '#00d2d3',
        strokeWidth: 2,
      },
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  bar: {
    style: {
      data: {
        fill: 'rgba(0, 210, 211, 0.8)',
        stroke: '#00d2d3',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  scatter: {
    style: {
      data: {
        fill: '#00d2d3',
        stroke: '#ffffff',
        strokeWidth: 2,
      },
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  pie: {
    style: {
      data: {
        fill: '#00d2d3',
        stroke: '#ffffff',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  candlestick: {
    style: {
      data: {
        fill: '#00d2d3',
        stroke: '#ffffff',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  boxplot: {
    style: {
      data: {
        fill: '#00d2d3',
        stroke: '#ffffff',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  errorbar: {
    style: {
      data: {
        fill: 'transparent',
        stroke: '#ff4757',
        strokeWidth: 2,
      },
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  voronoi: {
    style: {
      data: {
        fill: 'transparent',
        stroke: 'rgba(255, 255, 255, 0.3)',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
}

// Tema oscuro
export const darkVictoryTheme: VictoryThemeDefinition = {
  ...customVictoryTheme,
  axis: {
    style: {
      ...customVictoryTheme.axis?.style,
      axis: {
        ...customVictoryTheme.axis?.style?.axis,
        stroke: 'rgba(255, 255, 255, 0.2)',
      },
      grid: {
        ...customVictoryTheme.axis?.style?.grid,
        stroke: 'rgba(255, 255, 255, 0.05)',
      },
    },
  },
}

// Tema claro
export const lightVictoryTheme: VictoryThemeDefinition = {
  axis: {
    style: {
      axis: {
        fill: 'transparent',
        stroke: 'rgba(0, 0, 0, 0.3)',
        strokeWidth: 1,
      },
      axisLabel: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
        padding: 8,
      },
      grid: {
        fill: 'none',
        stroke: 'rgba(0, 0, 0, 0.1)',
        strokeWidth: 1,
        strokeDasharray: '5, 5',
      },
      tickLabels: {
        fill: 'rgba(0, 0, 0, 0.6)',
        fontSize: 10,
        fontFamily: 'System',
        padding: 4,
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
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  area: {
    style: {
      data: {
        fill: 'rgba(0, 210, 211, 0.2)',
        stroke: '#00d2d3',
        strokeWidth: 2,
      },
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  bar: {
    style: {
      data: {
        fill: 'rgba(0, 210, 211, 0.8)',
        stroke: '#00d2d3',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  scatter: {
    style: {
      data: {
        fill: '#00d2d3',
        stroke: '#ffffff',
        strokeWidth: 2,
      },
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  pie: {
    style: {
      data: {
        fill: '#00d2d3',
        stroke: '#ffffff',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  candlestick: {
    style: {
      data: {
        fill: '#00d2d3',
        stroke: '#ffffff',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  boxplot: {
    style: {
      data: {
        fill: '#00d2d3',
        stroke: '#ffffff',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  errorbar: {
    style: {
      data: {
        fill: 'transparent',
        stroke: '#ff4757',
        strokeWidth: 2,
      },
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
  voronoi: {
    style: {
      data: {
        fill: 'transparent',
        stroke: 'rgba(0, 0, 0, 0.3)',
        strokeWidth: 1,
      },
      labels: {
        fill: 'rgba(0, 0, 0, 0.8)',
        fontSize: 12,
        fontFamily: 'System',
      },
    },
  },
}

// Colores para diferentes tipos de datos
export const chartColors = {
  primary: '#00d2d3',
  secondary: '#ff9ff3',
  accent: '#54a0ff',
  success: '#10ac84',
  warning: '#ff9f43',
  error: '#ff4757',
  info: '#5f27cd',
  renewable: '#00d2d3',
  fossil: '#ff4757',
  nuclear: '#ff9f43',
  hydro: '#54a0ff',
  solar: '#ff9ff3',
  wind: '#10ac84',
}

// Configuración de tooltips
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

// Configuración de leyendas
export const legendConfig = {
  orientation: 'horizontal' as const,
  gutter: 20,
  style: {
    fill: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontFamily: 'System',
  },
}
