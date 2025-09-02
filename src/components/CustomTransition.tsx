import React from 'react'
import { View, Animated, Dimensions } from 'react-native'
import { useTheme } from 'react-native-paper'

interface CustomTransitionProps {
  children: React.ReactNode
  isVisible: boolean
  onAnimationComplete?: () => void
}

const { width: screenWidth, height: screenHeight } = Dimensions.get('window')

const CustomTransition: React.FC<CustomTransitionProps> = ({
  children,
  isVisible,
  onAnimationComplete,
}) => {
  const theme = useTheme()
  const translateX = React.useRef(new Animated.Value(screenWidth)).current
  const opacity = React.useRef(new Animated.Value(0)).current
  const scale = React.useRef(new Animated.Value(0.9)).current

  React.useEffect(() => {
    if (isVisible) {
      // Animación de entrada
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onAnimationComplete?.()
      })
    } else {
      // Animación de salida
      Animated.parallel([
        Animated.timing(translateX, {
          toValue: -screenWidth,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0.9,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start()
    }
  }, [isVisible, translateX, opacity, scale, onAnimationComplete])

  return (
    <Animated.View
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        transform: [
          { translateX },
          { scale },
        ],
        opacity,
      }}
    >
      {children}
    </Animated.View>
  )
}

export default CustomTransition
