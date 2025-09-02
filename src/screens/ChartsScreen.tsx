import React from 'react'
import { View } from 'react-native'
import ChartGallery from '../components/charts/ChartGallery'

const ChartsScreen: React.FC = () => {
  return (
    <View style={{ flex: 1 }}>
      <ChartGallery title="Galería de Gráficos" />
    </View>
  )
}

export default ChartsScreen
