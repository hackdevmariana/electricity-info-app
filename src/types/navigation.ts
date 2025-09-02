import { NavigatorScreenParams } from '@react-navigation/native'

// Tipos para las pantallas principales
export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>
  Settings: undefined
  IconGallery: undefined
  Charts: undefined
  ElectricityDetails: { region?: string }
  PriceHistory: { days?: number }
}

// Tipos para las tabs principales
export type MainTabParamList = {
  Home: undefined
  Statistics: undefined
  Alerts: undefined
  Profile: undefined
}

// Tipos para los parámetros de navegación
export interface NavigationProps {
  navigation: any
  route: any
}

// Tipos para los parámetros específicos
export interface ElectricityDetailsParams {
  region?: string
}

export interface PriceHistoryParams {
  days?: number
}

// Tipos para las opciones de navegación
export interface NavigationOptions {
  title?: string
  headerShown?: boolean
  headerStyle?: any
  headerTintColor?: string
  headerTitleStyle?: any
  tabBarIcon?: (props: { focused: boolean; color: string; size: number }) => React.ReactNode
  tabBarLabel?: string
  tabBarActiveTintColor?: string
  tabBarInactiveTintColor?: string
}
