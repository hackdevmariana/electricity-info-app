# React Native Gesture Handler - Gestos Avanzados

## 📋 Índice
1. [Instalación y Configuración](#instalación-y-configuración)
2. [Configuración Básica](#configuración-básica)
3. [Configuración Avanzada](#configuración-avanzada)
4. [Hooks Personalizados](#hooks-personalizados)
5. [Tipos de Gestos](#tipos-de-gestos)
6. [Configuración por Plataforma](#configuración-por-plataforma)
7. [Animaciones y Transiciones](#animaciones-y-transiciones)
8. [Debugging](#debugging)
9. [Troubleshooting](#troubleshooting)

## 🚀 Instalación y Configuración

### Dependencias Instaladas
```bash
npm install react-native-gesture-handler
```

### Configuración Base
```typescript
// App.tsx
import 'react-native-gesture-handler'

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppContent />
    </GestureHandlerRootView>
  )
}
```

## ⚙️ Configuración Básica

### Habilitar Gesture Handler
```typescript
// App.tsx
import 'react-native-gesture-handler'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppContent />
    </GestureHandlerRootView>
  )
}
```

### Usar GestureDetector
```typescript
import { GestureDetector, Gesture } from 'react-native-gesture-handler'

const MyComponent = () => {
  const gesture = Gesture.Pan()
    .onStart((event) => {
      console.log('Pan started')
    })
    .onUpdate((event) => {
      console.log('Pan updated', event.translationX, event.translationY)
    })
    .onEnd((event) => {
      console.log('Pan ended')
    })

  return (
    <GestureDetector gesture={gesture}>
      <View style={styles.container}>
        <Text>Gesture enabled content</Text>
      </View>
    </GestureDetector>
  )
}
```

## 🔧 Configuración Avanzada

### Configuración Completa
```typescript
// src/config/gestureConfig.ts
export const gestureConfig = {
  // Configuración específica por plataforma
  platform: {
    ios: {
      gestureSettings: {
        shouldCancelWhenOutside: true,
        activeOffsetX: [-20, 20],
        activeOffsetY: [-20, 20],
        failOffsetX: [-80, 80],
        failOffsetY: [-80, 80],
        minDist: 10,
        minVelocity: 800,
        minVelocityX: 800,
        minVelocityY: 800,
        maxPointers: 1,
        avgTouches: true,
      },
      animationSettings: {
        useNativeDriver: true,
        duration: 300,
        easing: 'easeInOut',
        spring: {
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        },
      },
    },
    android: {
      gestureSettings: {
        shouldCancelWhenOutside: true,
        activeOffsetX: [-20, 20],
        activeOffsetY: [-20, 20],
        failOffsetX: [-80, 80],
        failOffsetY: [-80, 80],
        minDist: 10,
        minVelocity: 800,
        minVelocityX: 800,
        minVelocityY: 800,
        maxPointers: 1,
        avgTouches: true,
      },
      animationSettings: {
        useNativeDriver: true,
        duration: 300,
        easing: 'easeInOut',
        spring: {
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        },
      },
    },
  },

  // Configuración de gestos predefinidos
  gestures: {
    pan: {
      horizontal: {
        activeOffsetX: [-20, 20],
        failOffsetY: [-80, 80],
        minVelocityX: 800,
        directions: Directions.RIGHT | Directions.LEFT,
      },
      vertical: {
        activeOffsetY: [-20, 20],
        failOffsetX: [-80, 80],
        minVelocityY: 800,
        directions: Directions.UP | Directions.DOWN,
      },
    },
    tap: {
      single: {
        numberOfTaps: 1,
        maxDurationMs: 500,
        maxDelayMs: 500,
        minPointers: 1,
        maxPointers: 1,
      },
      double: {
        numberOfTaps: 2,
        maxDurationMs: 500,
        maxDelayMs: 500,
        minPointers: 1,
        maxPointers: 1,
      },
    },
    longPress: {
      single: {
        minDurationMs: 500,
        maxDist: 10,
        maxDelayMs: 500,
        numberOfTapsRequired: 0,
        shouldCancelWhenOutside: true,
      },
    },
    pinch: {
      basic: {
        minPointers: 2,
        maxPointers: 2,
        minDist: 10,
        minVelocity: 800,
        shouldCancelWhenOutside: true,
      },
    },
    rotation: {
      basic: {
        minPointers: 2,
        maxPointers: 2,
        minVelocity: 800,
        shouldCancelWhenOutside: true,
      },
    },
    fling: {
      horizontal: {
        numberOfTouches: 1,
        direction: Directions.RIGHT | Directions.LEFT,
        minVelocity: 800,
        maxVelocity: 2000,
      },
    },
    forceTouch: {
      basic: {
        minForce: 0.5,
        maxForce: 1.0,
        minPointers: 1,
        maxPointers: 1,
      },
    },
  },

  // Configuración de animaciones
  animations: {
    timing: {
      duration: 300,
      easing: 'easeInOut',
      useNativeDriver: true,
    },
    spring: {
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    },
    decay: {
      velocity: 1000,
      deceleration: 0.997,
      useNativeDriver: true,
    },
  },
}
```

## 🎣 Hooks Personalizados

### useGestureHandler Hook
```typescript
import { useGestureHandler } from '../hooks/useGestureHandler'

const MyComponent = () => {
  const gestureHandler = useGestureHandler()
  
  const panGesture = gestureHandler.createPanGesture(
    (event) => console.log('Pan started'),
    (event) => console.log('Pan updated'),
    (event) => console.log('Pan ended')
  )
  
  return (
    <GestureDetector gesture={panGesture}>
      <View>Content</View>
    </GestureDetector>
  )
}
```

### Hooks Específicos
```typescript
// Hook para gestos de pan
export const usePanGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createHorizontalPan = (onPanStart?, onPanUpdate?, onPanEnd?) => {
    return gestureHandler.createPanGesture(onPanStart, onPanUpdate, onPanEnd, {
      activeOffsetX: [-20, 20],
      failOffsetY: [-80, 80],
      minVelocityX: 800,
      directions: Directions.RIGHT | Directions.LEFT,
    })
  }
  
  return { ...gestureHandler, createHorizontalPan }
}

// Hook para gestos de tap
export const useTapGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createSingleTap = (onTap?) => {
    return gestureHandler.createTapGesture(onTap, undefined, undefined, {
      numberOfTaps: 1,
      maxDurationMs: 500,
      maxDelayMs: 500,
      minPointers: 1,
      maxPointers: 1,
    })
  }
  
  return { ...gestureHandler, createSingleTap }
}

// Hook para gestos de pinch y rotación
export const usePinchRotationGesture = () => {
  const gestureHandler = useGestureHandler()
  
  const createPinchWithRotation = (onPinchStart?, onPinchUpdate?, onPinchEnd?, onRotationStart?, onRotationUpdate?, onRotationEnd?) => {
    const pinchGesture = gestureHandler.createPinchGesture(onPinchStart, onPinchUpdate, onPinchEnd)
    const rotationGesture = gestureHandler.createRotationGesture(onRotationStart, onRotationUpdate, onRotationEnd)
    
    return gestureHandler.createSimultaneousGestures([pinchGesture, rotationGesture])
  }
  
  return { ...gestureHandler, createPinchWithRotation }
}
```

## 👆 Tipos de Gestos

### Gestos de Pan (Deslizamiento)
```typescript
// Pan horizontal
const horizontalPan = Gesture.Pan()
  .onStart((event) => {
    console.log('Horizontal pan started')
  })
  .onUpdate((event) => {
    console.log('Horizontal pan updated', event.translationX)
  })
  .onEnd((event) => {
    console.log('Horizontal pan ended')
  })
  .config({
    activeOffsetX: [-20, 20],
    failOffsetY: [-80, 80],
    minVelocityX: 800,
    directions: Directions.RIGHT | Directions.LEFT,
  })

// Pan vertical
const verticalPan = Gesture.Pan()
  .onStart((event) => {
    console.log('Vertical pan started')
  })
  .onUpdate((event) => {
    console.log('Vertical pan updated', event.translationY)
  })
  .onEnd((event) => {
    console.log('Vertical pan ended')
  })
  .config({
    activeOffsetY: [-20, 20],
    failOffsetX: [-80, 80],
    minVelocityY: 800,
    directions: Directions.UP | Directions.DOWN,
  })

// Pan libre
const freePan = Gesture.Pan()
  .onStart((event) => {
    console.log('Free pan started')
  })
  .onUpdate((event) => {
    console.log('Free pan updated', event.translationX, event.translationY)
  })
  .onEnd((event) => {
    console.log('Free pan ended')
  })
  .config({
    activeOffsetX: [-20, 20],
    activeOffsetY: [-20, 20],
    minVelocity: 800,
    directions: Directions.UP | Directions.DOWN | Directions.LEFT | Directions.RIGHT,
  })
```

### Gestos de Tap
```typescript
// Tap simple
const singleTap = Gesture.Tap()
  .onStart((event) => {
    console.log('Tap started')
  })
  .onEnd((event) => {
    console.log('Single tap detected')
  })
  .config({
    numberOfTaps: 1,
    maxDurationMs: 500,
    maxDelayMs: 500,
    minPointers: 1,
    maxPointers: 1,
  })

// Double tap
const doubleTap = Gesture.Tap()
  .onStart((event) => {
    console.log('Tap started')
  })
  .onEnd((event) => {
    if (event.numberOfTaps === 2) {
      console.log('Double tap detected')
    }
  })
  .config({
    numberOfTaps: 2,
    maxDurationMs: 500,
    maxDelayMs: 500,
    minPointers: 1,
    maxPointers: 1,
  })

// Triple tap
const tripleTap = Gesture.Tap()
  .onStart((event) => {
    console.log('Tap started')
  })
  .onEnd((event) => {
    if (event.numberOfTaps === 3) {
      console.log('Triple tap detected')
    }
  })
  .config({
    numberOfTaps: 3,
    maxDurationMs: 500,
    maxDelayMs: 500,
    minPointers: 1,
    maxPointers: 1,
  })
```

### Gestos de Long Press
```typescript
// Long press simple
const longPress = Gesture.LongPress()
  .onStart((event) => {
    console.log('Long press started')
  })
  .onEnd((event) => {
    console.log('Long press detected')
  })
  .config({
    minDurationMs: 500,
    maxDist: 10,
    maxDelayMs: 500,
    numberOfTapsRequired: 0,
    shouldCancelWhenOutside: true,
  })

// Long press con múltiples dedos
const multiLongPress = Gesture.LongPress()
  .onStart((event) => {
    console.log('Multi long press started')
  })
  .onEnd((event) => {
    console.log('Multi long press detected')
  })
  .config({
    minDurationMs: 500,
    maxDist: 10,
    maxDelayMs: 500,
    numberOfTapsRequired: 0,
    shouldCancelWhenOutside: true,
    minPointers: 2,
    maxPointers: 5,
  })
```

### Gestos de Pinch
```typescript
// Pinch básico
const pinch = Gesture.Pinch()
  .onStart((event) => {
    console.log('Pinch started')
  })
  .onUpdate((event) => {
    console.log('Pinch updated', event.scale)
  })
  .onEnd((event) => {
    console.log('Pinch ended')
  })
  .config({
    minPointers: 2,
    maxPointers: 2,
    minDist: 10,
    minVelocity: 800,
    shouldCancelWhenOutside: true,
  })

// Pinch con rotación
const pinchWithRotation = Gesture.Pinch()
  .onStart((event) => {
    console.log('Pinch with rotation started')
  })
  .onUpdate((event) => {
    console.log('Pinch with rotation updated', event.scale)
  })
  .onEnd((event) => {
    console.log('Pinch with rotation ended')
  })
  .config({
    minPointers: 2,
    maxPointers: 2,
    minDist: 10,
    minVelocity: 800,
    shouldCancelWhenOutside: true,
    simultaneousHandlers: ['rotation'],
  })
```

### Gestos de Rotación
```typescript
// Rotación básica
const rotation = Gesture.Rotation()
  .onStart((event) => {
    console.log('Rotation started')
  })
  .onUpdate((event) => {
    console.log('Rotation updated', event.rotation)
  })
  .onEnd((event) => {
    console.log('Rotation ended')
  })
  .config({
    minPointers: 2,
    maxPointers: 2,
    minVelocity: 800,
    shouldCancelWhenOutside: true,
  })

// Rotación con pinch
const rotationWithPinch = Gesture.Rotation()
  .onStart((event) => {
    console.log('Rotation with pinch started')
  })
  .onUpdate((event) => {
    console.log('Rotation with pinch updated', event.rotation)
  })
  .onEnd((event) => {
    console.log('Rotation with pinch ended')
  })
  .config({
    minPointers: 2,
    maxPointers: 2,
    minVelocity: 800,
    shouldCancelWhenOutside: true,
    simultaneousHandlers: ['pinch'],
  })
```

### Gestos de Fling
```typescript
// Fling horizontal
const horizontalFling = Gesture.Fling()
  .onStart((event) => {
    console.log('Horizontal fling started')
  })
  .onEnd((event) => {
    console.log('Horizontal fling detected', event.velocityX)
  })
  .config({
    numberOfTouches: 1,
    direction: Directions.RIGHT | Directions.LEFT,
    minVelocity: 800,
    maxVelocity: 2000,
  })

// Fling vertical
const verticalFling = Gesture.Fling()
  .onStart((event) => {
    console.log('Vertical fling started')
  })
  .onEnd((event) => {
    console.log('Vertical fling detected', event.velocityY)
  })
  .config({
    numberOfTouches: 1,
    direction: Directions.UP | Directions.DOWN,
    minVelocity: 800,
    maxVelocity: 2000,
  })

// Fling diagonal
const diagonalFling = Gesture.Fling()
  .onStart((event) => {
    console.log('Diagonal fling started')
  })
  .onEnd((event) => {
    console.log('Diagonal fling detected', event.velocityX, event.velocityY)
  })
  .config({
    numberOfTouches: 1,
    direction: Directions.UP | Directions.DOWN | Directions.LEFT | Directions.RIGHT,
    minVelocity: 800,
    maxVelocity: 2000,
  })
```

### Gestos de Force Touch (solo iOS)
```typescript
// Force touch básico
const forceTouch = Gesture.ForceTouch()
  .onStart((event) => {
    console.log('Force touch started')
  })
  .onEnd((event) => {
    console.log('Force touch detected', event.force)
  })
  .config({
    minForce: 0.5,
    maxForce: 1.0,
    minPointers: 1,
    maxPointers: 1,
  })

// Force touch con feedback
const forceTouchWithFeedback = Gesture.ForceTouch()
  .onStart((event) => {
    console.log('Force touch with feedback started')
  })
  .onEnd((event) => {
    console.log('Force touch with feedback detected', event.force)
  })
  .config({
    minForce: 0.5,
    maxForce: 1.0,
    minPointers: 1,
    maxPointers: 1,
    feedbackOnActivation: true,
  })
```

## 📱 Configuración por Plataforma

### iOS
```typescript
const iosGestureConfig = {
  gestureSettings: {
    shouldCancelWhenOutside: true,
    activeOffsetX: [-20, 20],
    activeOffsetY: [-20, 20],
    failOffsetX: [-80, 80],
    failOffsetY: [-80, 80],
    minDist: 10,
    minVelocity: 800,
    minVelocityX: 800,
    minVelocityY: 800,
    maxPointers: 1,
    avgTouches: true,
  },
  animationSettings: {
    useNativeDriver: true,
    duration: 300,
    easing: 'easeInOut',
    spring: {
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    },
  },
}
```

### Android
```typescript
const androidGestureConfig = {
  gestureSettings: {
    shouldCancelWhenOutside: true,
    activeOffsetX: [-20, 20],
    activeOffsetY: [-20, 20],
    failOffsetX: [-80, 80],
    failOffsetY: [-80, 80],
    minDist: 10,
    minVelocity: 800,
    minVelocityX: 800,
    minVelocityY: 800,
    maxPointers: 1,
    avgTouches: true,
  },
  animationSettings: {
    useNativeDriver: true,
    duration: 300,
    easing: 'easeInOut',
    spring: {
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    },
  },
}
```

## 🎬 Animaciones y Transiciones

### Animaciones de Timing
```typescript
const timingAnimation = {
  duration: 300,
  easing: 'easeInOut',
  useNativeDriver: true,
}

// Usar con Animated
Animated.timing(translateX, {
  toValue: 100,
  ...timingAnimation,
}).start()
```

### Animaciones de Spring
```typescript
const springAnimation = {
  tension: 100,
  friction: 8,
  useNativeDriver: true,
}

// Usar con Animated
Animated.spring(translateX, {
  toValue: 0,
  ...springAnimation,
}).start()
```

### Animaciones de Decay
```typescript
const decayAnimation = {
  velocity: 1000,
  deceleration: 0.997,
  useNativeDriver: true,
}

// Usar con Animated
Animated.decay(translateX, {
  velocity: 1000,
  deceleration: 0.997,
  useNativeDriver: true,
}).start()
```

### Integración con Gestos
```typescript
const panGesture = Gesture.Pan()
  .onStart((event) => {
    console.log('Pan started')
  })
  .onUpdate((event) => {
    // Actualizar animación en tiempo real
    translateX.setValue(event.translationX)
    translateY.setValue(event.translationY)
  })
  .onEnd((event) => {
    // Animación de retorno
    Animated.spring(translateX, {
      toValue: 0,
      useNativeDriver: true,
    }).start()
    Animated.spring(translateY, {
      toValue: 0,
      useNativeDriver: true,
    }).start()
  })
```

## 🐛 Debugging

### Información de Debugging
```typescript
const useGestureDebug = () => {
  const gestureHandler = useGestureHandler()
  
  const logDebugInfo = () => {
    const debugInfo = gestureHandler.getDebugInfo()
    console.log('👆 Gesture Debug Info:', debugInfo)
  }
  
  const logGestureState = () => {
    console.log('📊 Gesture State:', gestureHandler.gestureState)
  }
  
  const logPlatformConfig = () => {
    console.log('⚙️ Platform Config:', gestureHandler.getPlatformConfig())
  }
  
  return { logDebugInfo, logGestureState, logPlatformConfig }
}
```

### Estado de Gestos
```typescript
const gestureState = {
  isActive: false,
  isRecognized: false,
  currentGesture: null,
  gestureData: null,
}
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. Gestos no funcionan
```typescript
// Verificar que GestureHandlerRootView envuelve la aplicación
import { GestureHandlerRootView } from 'react-native-gesture-handler'

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppContent />
    </GestureHandlerRootView>
  )
}
```

#### 2. Gestos no se reconocen
```typescript
// Verificar configuración de gestos
const gesture = Gesture.Pan()
  .onStart((event) => {
    console.log('Gesture started')
  })
  .config({
    activeOffsetX: [-20, 20],
    activeOffsetY: [-20, 20],
    minDist: 10,
  })
```

#### 3. Conflictos con otros gestos
```typescript
// Usar simultaneousHandlers para gestos simultáneos
const panGesture = Gesture.Pan()
  .config({ simultaneousHandlers: ['pinch'] })

const pinchGesture = Gesture.Pinch()
  .config({ simultaneousHandlers: ['pan'] })

const combinedGesture = Gesture.Simultaneous(panGesture, pinchGesture)
```

#### 4. Problemas de rendimiento
```typescript
// Usar useNativeDriver para animaciones
const gesture = Gesture.Pan()
  .onUpdate((event) => {
    // Usar setValue en lugar de setState para mejor rendimiento
    translateX.setValue(event.translationX)
    translateY.setValue(event.translationY)
  })
```

### Debugging Avanzado
```typescript
// Función para debugging completo
const debugGestureHandler = () => {
  const gestureHandler = useGestureHandler()
  
  // Información del estado
  const gestureState = gestureHandler.gestureState
  console.log('📊 Estado de gestos:', gestureState)
  
  // Configuración de plataforma
  const platformConfig = gestureHandler.getPlatformConfig()
  console.log('⚙️ Configuración de plataforma:', platformConfig)
  
  // Información de debugging
  const debugInfo = gestureHandler.getDebugInfo()
  console.log('👆 Información de debugging:', debugInfo)
}
```

## 📚 Recursos Adicionales

### Documentación Oficial
- [React Native Gesture Handler Docs](https://docs.swmansion.com/react-native-gesture-handler/)
- [Gesture Handler API Reference](https://docs.swmansion.com/react-native-gesture-handler/docs/api/)
- [iOS Gesture Recognizers](https://developer.apple.com/documentation/uikit/uigesturerecognizer)
- [Android Gesture Detection](https://developer.android.com/training/gestures)

### Ejemplos de Uso
- Ver `src/config/gestureConfig.ts`
- Ver `src/hooks/useGestureHandler.ts`
- Ver `src/components/GestureHandlerExample.tsx`

### Configuración
- Ver `App.tsx` para inicialización
- Ver `src/config/gestureConfig.ts` para configuración completa

## 🎨 Personalización Avanzada

### Integración con React Navigation
```typescript
import { GestureDetector } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'

const ScreenWithGesture = () => {
  const navigation = useNavigation()
  
  const backGesture = Gesture.Pan()
    .onEnd((event) => {
      if (event.translationX > 100) {
        navigation.goBack()
      }
    })
  
  return (
    <GestureDetector gesture={backGesture}>
      <View>Screen content</View>
    </GestureDetector>
  )
}
```

### Integración con React Native Paper
```typescript
import { GestureDetector } from 'react-native-gesture-handler'
import { Card } from 'react-native-paper'

const CardWithGesture = () => {
  const cardGesture = Gesture.Tap()
    .onEnd(() => {
      console.log('Card tapped')
    })
  
  return (
    <GestureDetector gesture={cardGesture}>
      <Card>
        <Card.Content>
          <Text>Tap me!</Text>
        </Card.Content>
      </Card>
    </GestureDetector>
  )
}
```

### Integración con Animated
```typescript
import { GestureDetector } from 'react-native-gesture-handler'
import { Animated } from 'react-native'

const AnimatedComponent = () => {
  const translateX = new Animated.Value(0)
  const translateY = new Animated.Value(0)
  
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.setValue(event.translationX)
      translateY.setValue(event.translationY)
    })
    .onEnd(() => {
      Animated.spring(translateX, {
        toValue: 0,
        useNativeDriver: true,
      }).start()
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
      }).start()
    })
  
  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        style={{
          transform: [
            { translateX },
            { translateY },
          ],
        }}
      >
        <Text>Draggable content</Text>
      </Animated.View>
    </GestureDetector>
  )
}
```

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración de Gesture Handler.
