import { useNavigation as useNavigationBase, useRoute } from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { RouteProp } from '@react-navigation/native'
import { RootStackParamList } from '../types/navigation'

// Hook personalizado para navegación tipada
export const useNavigation = () => {
  const navigation = useNavigationBase<StackNavigationProp<RootStackParamList>>()
  
  return {
    ...navigation,
    // Métodos de navegación específicos de la app
    goToSettings: () => navigation.navigate('Settings'),
    goToIconGallery: () => navigation.navigate('IconGallery'),
    goToCharts: () => navigation.navigate('Charts'),
    goToElectricityDetails: (region?: string) => 
      navigation.navigate('ElectricityDetails', { region }),
    goToPriceHistory: (days: number = 7) => 
      navigation.navigate('PriceHistory', { days }),
    goToMain: () => navigation.navigate('Main'),
  }
}

// Hook para obtener parámetros de ruta tipados
export const useRouteParams = <T extends keyof RootStackParamList>() => {
  return useRoute<RouteProp<RootStackParamList, T>>()
}

// Hook para navegación específica de tabs
export const useTabNavigation = () => {
  const navigation = useNavigationBase()
  
  return {
    ...navigation,
    // Métodos específicos para navegación entre tabs
    goToHome: () => navigation.navigate('Main' as never, { screen: 'Home' } as never),
    goToStatistics: () => navigation.navigate('Main' as never, { screen: 'Statistics' } as never),
    goToAlerts: () => navigation.navigate('Main' as never, { screen: 'Alerts' } as never),
    goToProfile: () => navigation.navigate('Main' as never, { screen: 'Profile' } as never),
  }
}

// Hook para manejar la navegación con parámetros complejos
export const useComplexNavigation = () => {
  const navigation = useNavigationBase()
  
  return {
    ...navigation,
    // Navegación con parámetros complejos
    goToElectricityDetailsWithData: (params: { region: string; showHistory?: boolean }) => 
      navigation.navigate('ElectricityDetails' as never, params as never),
    goToPriceHistoryWithFilters: (params: { days: number; region?: string; showChart?: boolean }) => 
      navigation.navigate('PriceHistory' as never, params as never),
  }
}
