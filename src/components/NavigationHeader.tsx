import React from 'react'
import { View, TouchableOpacity } from 'react-native'
import { Text, useTheme } from 'react-native-paper'
import { useNavigation } from '@react-navigation/native'
import { useElectricityIcons } from '../hooks/useVectorIcons'

interface NavigationHeaderProps {
  title: string
  showBack?: boolean
  rightComponent?: React.ReactNode
  subtitle?: string
  onBackPress?: () => void
}

const NavigationHeader: React.FC<NavigationHeaderProps> = ({
  title,
  showBack = false,
  rightComponent,
  subtitle,
  onBackPress,
}) => {
  const theme = useTheme()
  const navigation = useNavigation()
  const icons = useElectricityIcons()

  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress()
    } else {
      navigation.goBack()
    }
  }

  const { IconComponent, name } = icons.arrowBack(24, theme.colors.onSurface)

  return (
    <View className="flex-row items-center justify-between px-4 py-3 bg-white/10 backdrop-blur-md">
      <View className="flex-row items-center flex-1">
        {showBack && (
          <TouchableOpacity
            onPress={handleBackPress}
            className="mr-3 p-2 rounded-full bg-white/20"
            activeOpacity={0.7}
          >
            <IconComponent name={name} size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
        )}
        <View className="flex-1">
          <Text variant="titleLarge" className="text-white font-semibold">
            {title}
          </Text>
          {subtitle && (
            <Text variant="bodySmall" className="text-white/60 mt-1">
              {subtitle}
            </Text>
          )}
        </View>
      </View>
      {rightComponent && (
        <View className="ml-3">
          {rightComponent}
        </View>
      )}
    </View>
  )
}

export default NavigationHeader
