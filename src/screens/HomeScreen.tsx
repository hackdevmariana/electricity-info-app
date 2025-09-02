import React from 'react'
import { View } from 'react-native'
import { useTheme } from 'react-native-paper'
import ElectricityInfo from '../components/ElectricityInfo'
import { NavigationProps } from '../types/navigation'

const HomeScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const theme = useTheme()

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ElectricityInfo />
    </View>
  )
}

export default HomeScreen
