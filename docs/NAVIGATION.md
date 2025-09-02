# React Navigation - Guía Completa

## 📋 Índice
1. [Instalación y Configuración](#instalación-y-configuración)
2. [Arquitectura de Navegación](#arquitectura-de-navegación)
3. [Tipos de Navegación](#tipos-de-navegación)
4. [Hooks Personalizados](#hooks-personalizados)
5. [Componentes de Navegación](#componentes-de-navegación)
6. [Configuración Avanzada](#configuración-avanzada)
7. [Mejores Prácticas](#mejores-prácticas)
8. [Troubleshooting](#troubleshooting)

## 🚀 Instalación y Configuración

### Dependencias Instaladas
```bash
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
```

### Configuración Base
```typescript
// App.tsx
import { NavigationContainer } from '@react-navigation/native'
import RootNavigator from './src/navigation/RootNavigator'

export default function App() {
  return (
    <NavigationContainer>
      <RootNavigator />
    </NavigationContainer>
  )
}
```

## 🏗️ Arquitectura de Navegación

### Estructura de Navegación
```
RootNavigator (Stack)
├── Main (Tab Navigator)
│   ├── Home
│   ├── Statistics
│   ├── Alerts
│   └── Profile
├── Settings (Modal)
├── IconGallery
├── ElectricityDetails
└── PriceHistory
```

### Tipos de Navegación
```typescript
// src/types/navigation.ts
export type RootStackParamList = {
  Main: NavigatorScreenParams<MainTabParamList>
  Settings: undefined
  IconGallery: undefined
  ElectricityDetails: { region?: string }
  PriceHistory: { days?: number }
}

export type MainTabParamList = {
  Home: undefined
  Statistics: undefined
  Alerts: undefined
  Profile: undefined
}
```

## 🧭 Tipos de Navegación

### 1. Stack Navigation
```typescript
import { createNativeStackNavigator } from '@react-navigation/native-stack'

const Stack = createNativeStackNavigator<RootStackParamList>()

<Stack.Navigator screenOptions={navigationConfig.stack.screenOptions}>
  <Stack.Screen name="Main" component={MainTabNavigator} />
  <Stack.Screen name="Settings" component={SettingsScreen} />
</Stack.Navigator>
```

### 2. Tab Navigation
```typescript
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

const Tab = createBottomTabNavigator<MainTabParamList>()

<Tab.Navigator screenOptions={navigationConfig.tabs.screenOptions}>
  <Tab.Screen name="Home" component={HomeScreen} />
  <Tab.Screen name="Statistics" component={StatisticsScreen} />
</Tab.Navigator>
```

### 3. Modal Navigation
```typescript
<Stack.Screen
  name="Settings"
  component={SettingsScreen}
  options={{
    presentation: 'modal',
    animation: 'slide_from_bottom',
  }}
/>
```

## 🎣 Hooks Personalizados

### useNavigation
```typescript
import { useNavigation } from '../hooks/useNavigation'

const MyComponent = () => {
  const navigation = useNavigation()
  
  return (
    <Button onPress={() => navigation.goToSettings()}>
      Configuración
    </Button>
  )
}
```

### useRouteParams
```typescript
import { useRouteParams } from '../hooks/useNavigation'

const ElectricityDetailsScreen = () => {
  const route = useRouteParams<'ElectricityDetails'>()
  const { region } = route.params
  
  return <Text>Región: {region}</Text>
}
```

### useTabNavigation
```typescript
import { useTabNavigation } from '../hooks/useNavigation'

const MyComponent = () => {
  const tabNavigation = useTabNavigation()
  
  return (
    <Button onPress={() => tabNavigation.goToStatistics()}>
      Ir a Estadísticas
    </Button>
  )
}
```

## 🧩 Componentes de Navegación

### NavigationHeader
```typescript
import NavigationHeader from '../components/NavigationHeader'

const MyScreen = () => {
  return (
    <View>
      <NavigationHeader
        title="Mi Pantalla"
        showBack={true}
        subtitle="Subtítulo opcional"
        rightComponent={<Button>Acción</Button>}
      />
      {/* Contenido de la pantalla */}
    </View>
  )
}
```

### CustomTransition
```typescript
import CustomTransition from '../components/CustomTransition'

const MyScreen = () => {
  const [isVisible, setIsVisible] = useState(false)
  
  return (
    <CustomTransition
      isVisible={isVisible}
      onAnimationComplete={() => console.log('Animación completada')}
    >
      <Text>Contenido con transición personalizada</Text>
    </CustomTransition>
  )
}
```

## ⚙️ Configuración Avanzada

### Configuración Centralizada
```typescript
// src/config/navigationConfig.ts
export const navigationConfig = {
  stack: {
    screenOptions: {
      animation: Platform.OS === 'ios' ? 'default' : 'slide_from_right',
      animationDuration: 300,
      gestureEnabled: true,
      headerStyle: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
      },
    },
  },
  tabs: {
    screenOptions: {
      tabBarStyle: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
      },
    },
  },
}
```

### Configuración por Plataforma
```typescript
export const platformNavigationConfig = {
  ios: {
    stack: {
      screenOptions: {
        animation: 'default',
        headerBlurEffect: 'light',
      },
    },
  },
  android: {
    stack: {
      screenOptions: {
        animation: 'slide_from_right',
        headerBlurEffect: undefined,
      },
    },
  },
}
```

## 🎯 Mejores Prácticas

### 1. Tipado Fuerte
```typescript
// Siempre usar tipos para navegación
const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()
```

### 2. Parámetros de Ruta
```typescript
// Definir parámetros opcionales
type ElectricityDetailsParams = {
  region?: string
  showHistory?: boolean
}
```

### 3. Navegación Segura
```typescript
// Verificar que la ruta existe antes de navegar
const goToScreen = (params: ElectricityDetailsParams) => {
  if (params.region) {
    navigation.navigate('ElectricityDetails', params)
  }
}
```

### 4. Gestión de Estado
```typescript
// Usar Zustand con navegación
const { region } = useAppSettings()
navigation.navigate('ElectricityDetails', { region })
```

### 5. Iconos en Navegación
```typescript
// Usar el hook de iconos personalizado
const icons = useElectricityIcons()

<Tab.Screen
  name="Home"
  component={HomeScreen}
  options={{
    tabBarIcon: ({ color, size }) => {
      const { IconComponent, name } = icons.flash(size, color)
      return <IconComponent name={name} size={size} color={color} />
    },
  }}
/>
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Error de Tipos
```typescript
// Error: Property 'navigate' does not exist
// Solución: Usar tipos correctos
const navigation = useNavigation<StackNavigationProp<RootStackParamList>>()
```

#### 2. Animaciones no Funcionan
```typescript
// Verificar configuración de animación
screenOptions={{
  animation: Platform.OS === 'ios' ? 'default' : 'slide_from_right',
  animationDuration: 300,
}}
```

#### 3. Headers no Visibles
```typescript
// Verificar configuración de header
screenOptions={{
  headerShown: true,
  headerStyle: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
}}
```

#### 4. Tabs no Funcionan
```typescript
// Verificar configuración de tabs
screenOptions={{
  tabBarStyle: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  tabBarActiveTintColor: theme.colors.secondary,
}}
```

### Debugging
```typescript
// Habilitar logs de navegación
import { enableScreens } from 'react-native-screens'

if (__DEV__) {
  enableScreens(false)
}
```

## 📚 Recursos Adicionales

### Documentación Oficial
- [React Navigation Docs](https://reactnavigation.org/)
- [Native Stack Navigator](https://reactnavigation.org/docs/native-stack-navigator/)
- [Bottom Tabs Navigator](https://reactnavigation.org/docs/bottom-tab-navigator/)

### Ejemplos de Uso
- Ver `src/navigation/RootNavigator.tsx`
- Ver `src/navigation/MainTabNavigator.tsx`
- Ver `src/hooks/useNavigation.ts`

### Configuración
- Ver `src/config/navigationConfig.ts`
- Ver `src/types/navigation.ts`

## 🎨 Personalización

### Temas de Navegación
```typescript
// Integración con React Native Paper
const theme = useTheme()

screenOptions={{
  headerStyle: {
    backgroundColor: theme.colors.primary,
  },
  headerTintColor: theme.colors.onPrimary,
}}
```

### Transiciones Personalizadas
```typescript
// Usar CustomTransition para transiciones únicas
<CustomTransition isVisible={isVisible}>
  <YourComponent />
</CustomTransition>
```

### Glassmorphism
```typescript
// Efecto glassmorphism en headers y tabs
headerStyle: {
  backgroundColor: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
}
```

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración de navegación.
