import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { useTheme } from 'react-native-paper'
import { Platform } from 'react-native'
import { navigationConfig } from '../config/navigationConfig'
import MainTabNavigator from './MainTabNavigator'
import SettingsScreen from '../screens/SettingsScreen'
import IconGalleryScreen from '../screens/IconGalleryScreen'
import ChartsScreen from '../screens/ChartsScreen'
import ElectricityDetailsScreen from '../screens/ElectricityDetailsScreen'
import PriceHistoryScreen from '../screens/PriceHistoryScreen'
import { RootStackParamList } from '../types/navigation'

const Stack = createNativeStackNavigator<RootStackParamList>()

const RootNavigator: React.FC = () => {
  const theme = useTheme()

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          ...navigationConfig.stack.screenOptions,
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
        <Stack.Screen
          name="Main"
          component={MainTabNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: 'Configuración',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="IconGallery"
          component={IconGalleryScreen}
          options={{
            title: 'Galería de Iconos',
          }}
        />
        <Stack.Screen
          name="Charts"
          component={ChartsScreen}
          options={{
            title: 'Galería de Gráficos',
          }}
        />
        <Stack.Screen
          name="ElectricityDetails"
          component={ElectricityDetailsScreen}
          options={({ route }) => ({
            title: `Detalles - ${route.params?.region || 'Región'}`,
          })}
        />
        <Stack.Screen
          name="PriceHistory"
          component={PriceHistoryScreen}
          options={({ route }) => ({
            title: `Historial - ${route.params?.days || 7} días`,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default RootNavigator
