# Electricity Info App

Una aplicación móvil React Native para mostrar información sobre electricidad, construida con TypeScript, Expo y React Query.

## 🚀 Características

- **React Query**: Manejo eficiente del estado del servidor y caché
- **Zustand**: Gestión de estado global ligera y eficiente
- **Axios**: Cliente HTTP robusto para llamadas a APIs
- **TypeScript**: Tipado estático para mayor seguridad del código
- **Expo**: Framework para desarrollo móvil
- **React Native Paper**: UI components con Material Design
- **NativeWind**: Tailwind CSS para React Native
- **React Native Vector Icons**: Iconos vectoriales de alta calidad
- **React Navigation**: Navegación entre pantallas
- **Victory Native**: Gráficos y visualizaciones de datos
- **Sentry**: Monitoreo de errores y rendimiento
- **PostHog**: Analytics y experimentación
- **Expo Secure Store**: Almacenamiento seguro de datos sensibles
- **React Native Screens**: Optimización de rendimiento nativo
- **React Native Safe Area Context**: Manejo de áreas seguras
- **React Native Gesture Handler**: Gestos avanzados nativos
- **Ionicons**: Iconos nativos para React Native
- **Diseño Nativo**: UI optimizada para dispositivos móviles
- **Cross-platform**: Funciona en iOS y Android

## 🛠️ Tecnologías

- React Native
- TypeScript
- Expo
- @tanstack/react-query
- Zustand
- React Native Paper
- NativeWind
- React Native Vector Icons
- React Navigation
- Victory Native
- Sentry
- Axios
- Ionicons
- React Native StyleSheet

## 📦 Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd electricity-info-app
```

2. Instala las dependencias:
```bash
npm install
```

3. Instala Expo Go en tu dispositivo móvil desde App Store o Google Play

4. Inicia el servidor de desarrollo:
```bash
npm start
```

5. Escanea el código QR con Expo Go

## 🏗️ Scripts Disponibles

- `npm start` - Inicia el servidor de desarrollo Expo
- `npm run android` - Ejecuta en emulador Android
- `npm run ios` - Ejecuta en simulador iOS
- `npm run web` - Ejecuta en navegador web

## 🏛️ Estructura del Proyecto

```
src/
├── components/          # Componentes React Native
│   ├── ElectricityInfo.tsx
│   ├── ElectricityInfoWithNativeWind.tsx
│   ├── SettingsPanel.tsx
│   ├── SettingsPanelWithNativeWind.tsx
│   └── IconExample.tsx
├── hooks/              # Custom hooks
│   ├── useElectricityData.ts
│   ├── useElectricityWithZustand.ts
│   ├── useVectorIcons.ts
│   ├── useNavigation.ts
│   ├── useVictoryCharts.ts
│   ├── useSentry.ts
│   ├── useSentryTracing.ts
│   ├── usePostHogAnalytics.ts
│   ├── useSecureStorage.ts
│   ├── useScreens.ts
│   ├── useSafeArea.ts
│   └── useGestureHandler.ts
├── navigation/         # Navegación
│   ├── RootNavigator.tsx
│   └── MainTabNavigator.tsx
├── screens/            # Pantallas de la aplicación
│   ├── HomeScreen.tsx
│   ├── StatisticsScreen.tsx
│   ├── AlertsScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── SettingsScreen.tsx
│   ├── IconGalleryScreen.tsx
│   ├── ChartsScreen.tsx
│   ├── ElectricityDetailsScreen.tsx
│   └── PriceHistoryScreen.tsx
├── components/         # Componentes React Native
│   ├── charts/         # Componentes de gráficos
│   │   ├── PriceChart.tsx
│   │   ├── ConsumptionChart.tsx
│   │   ├── RenewableChart.tsx
│   │   ├── EnergyDistributionChart.tsx
│   │   └── ChartGallery.tsx
│   ├── ElectricityInfo.tsx
│   ├── ElectricityInfoWithNativeWind.tsx
│   ├── SettingsPanel.tsx
│   ├── SettingsPanelWithNativeWind.tsx
│   ├── IconExample.tsx
│   ├── SentryErrorBoundary.tsx
│   ├── TracingExample.tsx
│   ├── PostHogExample.tsx
│   ├── SecureStorageExample.tsx
│   ├── ScreensExample.tsx
│   ├── SafeAreaExample.tsx
│   └── GestureHandlerExample.tsx
├── stores/             # Stores de Zustand
│   ├── electricityStore.ts
│   └── settingsStore.ts
├── services/           # Servicios de API
│   ├── api.ts
│   └── secureStorage.ts
├── config/             # Configuraciones
│   ├── navigationConfig.ts
│   ├── victoryTheme.ts
│   ├── sentry.ts
│   ├── posthog.ts
│   ├── screensConfig.ts
│   ├── safeAreaConfig.ts
│   └── gestureConfig.ts
├── styles/             # Estilos globales
│   └── global.css
├── types/              # Definiciones de tipos TypeScript
│   ├── nativewind.d.ts
│   ├── navigation.ts
│   └── victory.ts
├── config/             # Configuraciones
│   ├── navigationConfig.ts
│   ├── victoryTheme.ts
│   ├── sentry.ts
│   └── posthog.ts
└── App.tsx             # Componente principal
```

## 🔧 Configuración de React Query y Axios

La aplicación está configurada con React Query y Axios para manejar:

### React Query:
- **Caché inteligente**: Los datos se almacenan en caché por 10 minutos
- **Tiempo de frescura**: Los datos se consideran frescos por 5 minutos
- **Reintentos**: Hasta 3 intentos en caso de error
- **DevTools**: Herramientas de desarrollo incluidas

### Axios:
- **Interceptores**: Logging automático de requests y responses
- **Manejo de errores**: Centralizado con códigos de estado HTTP
- **Timeout**: Configurado a 10 segundos
- **Headers**: Configuración automática de Content-Type
- **Fallback**: Datos simulados cuando la API no está disponible

### React Native:
- **Expo**: Framework para desarrollo móvil multiplataforma
- **React Native Paper**: Componentes Material Design
- **Ionicons**: Iconos nativos optimizados para móviles
- **StyleSheet**: Estilos optimizados para rendimiento móvil
- **TouchableOpacity**: Componentes táctiles nativos

### Zustand:
- **Estado global**: Gestión centralizada del estado de la aplicación
- **Persistencia**: Configuraciones guardadas en AsyncStorage
- **DevTools**: Integración con Redux DevTools para debugging
- **TypeScript**: Tipado completo del estado y acciones
- **Combinación con React Query**: Sincronización automática entre estado local y caché

### React Native Paper:
- **Material Design**: Componentes siguiendo las guías de Material Design
- **Temas**: Sistema de temas claro/oscuro personalizable
- **Accesibilidad**: Componentes optimizados para accesibilidad
- **Consistencia**: UI uniforme y profesional
- **Tipografía**: Sistema de tipografía escalable

### NativeWind:
- **Tailwind CSS**: Utilidades CSS para React Native
- **Clases utilitarias**: Sistema de clases para estilos rápidos
- **Responsive**: Diseño adaptativo con breakpoints
- **Customización**: Temas y colores personalizables
- **Productividad**: Desarrollo más rápido con clases predefinidas

### React Native Vector Icons:
- **10 familias de iconos**: MaterialIcons, Ionicons, FontAwesome, etc.
- **Hook personalizado**: Gestión centralizada de iconos
- **Mapeo por categorías**: Organización por funcionalidad
- **TypeScript completo**: Tipado fuerte para iconos
- **Fallback automático**: Manejo de errores robusto

### React Navigation:
- **Stack Navigation**: Navegación entre pantallas con transiciones
- **Tab Navigation**: Navegación por tabs en la parte inferior
- **TypeScript**: Tipado completo para rutas y parámetros
- **Temas integrados**: Headers y tabs con el tema de la app
- **Navegación anidada**: Stack dentro de tabs

### Victory Native:
- **Gráficos interactivos**: Líneas, barras, áreas y circulares
- **Temas personalizados**: Adaptados al modo oscuro/claro
- **Tooltips inteligentes**: Información detallada al tocar
- **Animaciones suaves**: Transiciones fluidas y atractivas
- **Datos en tiempo real**: Generación dinámica de datos de electricidad

### Sentry:
- **Monitoreo de errores**: Captura automática de excepciones
- **Error boundaries**: Manejo elegante de errores en React
- **Breadcrumbs**: Seguimiento de acciones del usuario
- **Monitoreo de rendimiento**: Métricas de transacciones y operaciones
- **Tracing avanzado**: Spans anidados y transacciones detalladas
- **Integración completa**: APIs, navegación, estado y componentes

### PostHog:
- **Analytics avanzado**: Tracking de eventos y comportamiento del usuario
- **Feature flags**: Control de funcionalidades por usuario
- **Experimentos A/B**: Testing de variantes de UI
- **Cohortes**: Segmentación de usuarios
- **Gestión de usuarios**: Identificación y propiedades personalizadas

### React Native Screens:
- **Optimización nativa**: Componentes nativos para mejor rendimiento
- **Animaciones fluidas**: Transiciones suaves y optimizadas
- **Gestión de memoria**: Limpieza automática de pantallas ocultas
- **Gesture handling**: Navegación por gestos nativa
- **Configuración por plataforma**: iOS y Android optimizados

### React Native Safe Area Context:
- **Áreas seguras**: Manejo automático de notches y status bars
- **Detección de dispositivos**: iPhone, iPad y Android específicos
- **Estilos responsivos**: Adaptación automática por tamaño de pantalla
- **Configuración por tipo**: Main, modal, tabs y header
- **Integración nativa**: Compatible con todas las librerías

### React Native Gesture Handler:
- **Gestos nativos**: Pan, tap, long press, pinch, rotation, fling
- **Configuración por plataforma**: iOS y Android optimizados
- **Gestos simultáneos**: Múltiples gestos al mismo tiempo
- **Integración con animaciones**: Native driver y transiciones fluidas
- **Force Touch**: Soporte para gestos de presión (iOS)

### Expo Secure Store:
- **Almacenamiento seguro**: Encriptación nativa para datos sensibles
- **Autenticación biométrica**: Opcional para acceso a datos críticos
- **Gestión de credenciales**: Usuarios y contraseñas seguras
- **Tokens de autenticación**: JWT con expiración automática
- **Configuración sensible**: Claves de API y datos críticos

## 🎨 Características del Diseño

- Gradientes modernos
- Efectos de glassmorphism
- Animaciones suaves optimizadas para móviles
- Diseño nativo para iOS y Android
- Paleta de colores atractiva
- Componentes táctiles responsivos

## 📱 Uso

La aplicación muestra información simulada sobre electricidad incluyendo:
- Precio actual por kWh
- Región
- Porcentaje de energía renovable
- Última actualización

Los datos se actualizan automáticamente y también se puede forzar una actualización manual.

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.
