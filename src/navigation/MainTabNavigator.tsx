import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useTheme } from 'react-native-paper'
import { useElectricityIcons } from '../hooks/useVectorIcons'
import { navigationConfig } from '../config/navigationConfig'
import HomeScreen from '../screens/HomeScreen'
import StatisticsScreen from '../screens/StatisticsScreen'
import AlertsScreen from '../screens/AlertsScreen'
import ProfileScreen from '../screens/ProfileScreen'
import { MainTabParamList } from '../types/navigation'

const Tab = createBottomTabNavigator<MainTabParamList>()

const MainTabNavigator: React.FC = () => {
  const theme = useTheme()
  const icons = useElectricityIcons()

  return (
    <Tab.Navigator
      screenOptions={{
        ...navigationConfig.tabs.screenOptions,
        tabBarActiveTintColor: theme.colors.secondary,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Inicio',
          tabBarIcon: ({ color, size }) => {
            const { IconComponent, name } = icons.flash(size, color)
            return <IconComponent name={name} size={size} color={color} />
          },
        }}
      />
      <Tab.Screen
        name="Statistics"
        component={StatisticsScreen}
        options={{
          tabBarLabel: 'Estadísticas',
          tabBarIcon: ({ color, size }) => {
            const { IconComponent, name } = icons.info(size, color)
            return <IconComponent name={name} size={size} color={color} />
          },
        }}
      />
      <Tab.Screen
        name="Alerts"
        component={AlertsScreen}
        options={{
          tabBarLabel: 'Alertas',
          tabBarIcon: ({ color, size }) => {
            const { IconComponent, name } = icons.notifications(size, color)
            return <IconComponent name={name} size={size} color={color} />
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({ color, size }) => {
            const { IconComponent, name } = icons.settings(size, color)
            return <IconComponent name={name} size={size} color={color} />
          },
        }}
      />
    </Tab.Navigator>
  )
}

export default MainTabNavigator
