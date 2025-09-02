/// <reference types="nativewind/types" />

declare module '*.css' {
  const content: any
  export default content
}

// Extend React Native types for NativeWind
declare module 'react-native' {
  interface ViewProps {
    className?: string
  }
  interface TextProps {
    className?: string
  }
  interface ImageProps {
    className?: string
  }
  interface TextInputProps {
    className?: string
  }
  interface ScrollViewProps {
    className?: string
    contentContainerClassName?: string
  }
  interface TouchableOpacityProps {
    className?: string
  }
  interface PressableProps {
    className?: string
  }
}
