import React from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, useTheme } from 'react-native-paper'
import { useElectricityIcons } from '../hooks/useVectorIcons'

const IconExample: React.FC = () => {
  const theme = useTheme()
  const icons = useElectricityIcons()

  const iconSections = [
    {
      title: 'Iconos de Electricidad',
      icons: [
        { name: 'flash', label: 'Flash' },
        { name: 'lightning', label: 'Lightning' },
        { name: 'power', label: 'Power' },
        { name: 'battery', label: 'Battery' },
      ]
    },
    {
      title: 'Iconos de Ubicación',
      icons: [
        { name: 'location', label: 'Location' },
        { name: 'map-pin', label: 'Map Pin' },
        { name: 'place', label: 'Place' },
      ]
    },
    {
      title: 'Iconos de Naturaleza',
      icons: [
        { name: 'leaf', label: 'Leaf' },
        { name: 'tree', label: 'Tree' },
        { name: 'renewable', label: 'Renewable' },
      ]
    },
    {
      title: 'Iconos de Tiempo',
      icons: [
        { name: 'time', label: 'Time' },
        { name: 'clock', label: 'Clock' },
        { name: 'schedule', label: 'Schedule' },
      ]
    },
    {
      title: 'Iconos de Configuración',
      icons: [
        { name: 'settings', label: 'Settings' },
        { name: 'notifications', label: 'Notifications' },
        { name: 'moon', label: 'Moon' },
        { name: 'language', label: 'Language' },
      ]
    },
    {
      title: 'Iconos de Estado',
      icons: [
        { name: 'success', label: 'Success' },
        { name: 'error', label: 'Error' },
        { name: 'warning', label: 'Warning' },
      ]
    },
  ]

  return (
    <ScrollView className="flex-1 p-5">
      <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
        Galería de Iconos
      </Text>

      {iconSections.map((section, sectionIndex) => (
        <Card key={sectionIndex} className="mb-5 card-glass">
          <Card.Content className="p-4">
            <Text variant="titleLarge" className="text-white mb-4">
              {section.title}
            </Text>
            <View className="flex-row flex-wrap gap-4">
              {section.icons.map((icon, iconIndex) => {
                const iconProps = icons[icon.name as keyof typeof icons]?.(32, theme.colors.secondary)
                
                if (!iconProps) {
                  return null
                }

                const { IconComponent, name } = iconProps

                return (
                  <View key={iconIndex} className="items-center">
                    <View className="bg-white/10 p-3 rounded-lg mb-2">
                      <IconComponent name={name} size={32} color={theme.colors.secondary} />
                    </View>
                    <Text className="text-white/80 text-xs text-center">
                      {icon.label}
                    </Text>
                  </View>
                )
              })}
            </View>
          </Card.Content>
        </Card>
      ))}

      {/* Información adicional */}
      <Card className="mb-5 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-center mb-3 gradient-text">
            Información de Iconos
          </Text>
          <View className="space-y-2">
            <View className="flex-row justify-between">
              <Text className="text-white/80">Total de iconos</Text>
              <Text className="text-white font-semibold">
                {iconSections.reduce((total, section) => total + section.icons.length, 0)}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-white/80">Familias disponibles</Text>
              <Text className="text-white font-semibold">10</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-white/80">Tamaño por defecto</Text>
              <Text className="text-white font-semibold">24px</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-white/80">Color por defecto</Text>
              <Text className="text-white font-semibold">#00d2d3</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default IconExample
