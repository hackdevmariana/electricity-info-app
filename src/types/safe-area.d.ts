// Declaraciones de tipos para react-native-safe-area-context
declare module 'react-native-safe-area-context' {
  import { ReactNode } from 'react'
  import { ViewStyle } from 'react-native'

  export interface SafeAreaInsets {
    top: number
    bottom: number
    left: number
    right: number
  }

  export interface SafeAreaViewProps {
    children?: ReactNode
    style?: ViewStyle
    edges?: ('top' | 'bottom' | 'left' | 'right')[]
  }

  export interface SafeAreaProviderProps {
    children?: ReactNode
    initialMetrics?: SafeAreaInsets
  }

  export function SafeAreaProvider(props: SafeAreaProviderProps): JSX.Element
  export function SafeAreaView(props: SafeAreaViewProps): JSX.Element
  export function useSafeAreaInsets(): SafeAreaInsets
}

// Extender los tipos de retorno para incluir propiedades de padding
export interface SafeAreaConfig {
  top: number
  bottom: number
  left: number
  right: number
  paddingTop?: number
  paddingBottom?: number
  paddingHorizontal?: number
}
