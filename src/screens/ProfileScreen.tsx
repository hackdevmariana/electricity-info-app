import React from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, useTheme, Button, Avatar, List } from 'react-native-paper'
import { useAppSettings } from '../hooks/useElectricityWithZustand'
import { useElectricityIcons } from '../hooks/useVectorIcons'
import { NavigationProps } from '../types/navigation'

const ProfileScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const theme = useTheme()
  const icons = useElectricityIcons()
  const settings = useAppSettings()

  const profileInfo = {
    name: 'Usuario Demo',
    email: 'usuario@demo.com',
    region: settings.region,
    memberSince: 'Enero 2024',
    totalSaves: '€45.20',
    greenEnergyUsed: '2.3 MWh',
  }

  const menuItems = [
    {
      title: 'Configuración',
      subtitle: 'Ajustes de la aplicación',
      icon: 'settings',
      onPress: () => navigation.navigate('Settings' as never),
    },
    {
      title: 'Galería de Iconos',
      subtitle: 'Ver todos los iconos disponibles',
      icon: 'info',
      onPress: () => navigation.navigate('IconGallery' as never),
    },
    {
      title: 'Galería de Gráficos',
      subtitle: 'Ver todos los gráficos disponibles',
      icon: 'chart',
      onPress: () => navigation.navigate('Charts' as never),
    },
    {
      title: 'Historial de Precios',
      subtitle: 'Ver histórico de precios',
      icon: 'time',
      onPress: () => navigation.navigate('PriceHistory' as never, { days: 7 } as never),
    },
    {
      title: 'Detalles de Electricidad',
      subtitle: 'Información detallada por región',
      icon: 'location',
      onPress: () => navigation.navigate('ElectricityDetails' as never, { region: settings.region } as never),
    },
  ]

  return (
    <ScrollView className="flex-1 p-5">
      <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
        Mi Perfil
      </Text>

      {/* Información del usuario */}
      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <View className="items-center mb-4">
            <Avatar.Text 
              size={80} 
              label={profileInfo.name.split(' ').map(n => n[0]).join('')}
              className="mb-3"
              color={theme.colors.background}
              style={{ backgroundColor: theme.colors.secondary }}
            />
            <Text variant="titleLarge" className="text-white font-bold">
              {profileInfo.name}
            </Text>
            <Text variant="bodyMedium" className="text-white/60">
              {profileInfo.email}
            </Text>
          </View>
          
          <View className="flex-row justify-around">
            <View className="items-center">
              <Text variant="titleMedium" className="text-white font-bold">
                {profileInfo.totalSaves}
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                Ahorrado
              </Text>
            </View>
            <View className="items-center">
              <Text variant="titleMedium" className="text-white font-bold">
                {profileInfo.greenEnergyUsed}
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                Energía Verde
              </Text>
            </View>
            <View className="items-center">
              <Text variant="titleMedium" className="text-white font-bold">
                {profileInfo.region}
              </Text>
              <Text variant="bodySmall" className="text-white/60">
                Región
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Estadísticas */}
      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-4">
            Estadísticas del Mes
          </Text>
          <View className="space-y-3">
            <View className="flex-row justify-between items-center">
              <Text variant="bodyMedium" className="text-white/80">
                Consumo Total
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                450 kWh
              </Text>
            </View>
            <View className="flex-row justify-between items-center">
              <Text variant="bodyMedium" className="text-white/80">
                Costo Promedio
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                €0.15/kWh
              </Text>
            </View>
            <View className="flex-row justify-between items-center">
              <Text variant="bodyMedium" className="text-white/80">
                Energía Renovable
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                65%
              </Text>
            </View>
            <View className="flex-row justify-between items-center">
              <Text variant="bodyMedium" className="text-white/80">
                Picos de Consumo
              </Text>
              <Text variant="bodyMedium" className="text-white font-semibold">
                3 alertas
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Menú de opciones */}
      <Card className="mb-6 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-4">
            Opciones
          </Text>
          {menuItems.map((item, index) => {
            const { IconComponent, name } = icons[item.icon as keyof typeof icons]?.(24, theme.colors.secondary) || { IconComponent: null, name: '' }
            
            return (
              <List.Item
                key={index}
                title={item.title}
                description={item.subtitle}
                left={props => IconComponent && <List.Icon {...props} icon={() => <IconComponent name={name} size={24} color={theme.colors.secondary} />} />}
                onPress={item.onPress}
                titleStyle={{ color: 'white' }}
                descriptionStyle={{ color: 'rgba(255, 255, 255, 0.6)' }}
                className="py-2"
              />
            )
          })}
        </Card.Content>
      </Card>

      {/* Acciones rápidas */}
      <View className="flex-row gap-3 mb-6">
        <Button 
          mode="contained"
          onPress={() => {}}
          className="flex-1"
          buttonColor={theme.colors.secondary}
        >
          Exportar Datos
        </Button>
        <Button 
          mode="outlined"
          onPress={() => {}}
          className="flex-1"
          textColor={theme.colors.error}
          style={{ borderColor: theme.colors.error }}
        >
          Cerrar Sesión
        </Button>
      </View>

      <Card className="card-glass">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-center mb-3 gradient-text">
            Información de la Cuenta
          </Text>
          <Text variant="bodyMedium" className="text-white/80 text-center">
            Miembro desde {profileInfo.memberSince}. 
            Tu perfil te permite gestionar configuraciones, ver estadísticas 
            y acceder a todas las funcionalidades de la aplicación.
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

export default ProfileScreen
