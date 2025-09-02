import React from 'react'
import { View, ScrollView } from 'react-native'
import { 
  Text, 
  Card, 
  Button, 
  Switch, 
  useTheme,
  Chip,
  List,
  Divider
} from 'react-native-paper'
import { Ionicons } from '@expo/vector-icons'
import { useAppSettings } from '../hooks/useElectricityWithZustand'

const SettingsPanelWithNativeWind: React.FC = () => {
  const theme = useTheme()
  const {
    region,
    refreshInterval,
    notifications,
    darkMode,
    language,
    setRegion,
    setRefreshInterval,
    toggleNotifications,
    toggleDarkMode,
    setLanguage,
    resetSettings,
  } = useAppSettings()

  const regions = ['Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Bilbao']
  const intervals = [5, 10, 15, 30, 60] // minutos

  return (
    <ScrollView className="flex-1 p-5">
      <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
        Configuración
      </Text>

      {/* Región */}
      <Card className="mb-5 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4">
            Región
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {regions.map((reg) => (
              <Chip
                key={reg}
                selected={region === reg}
                onPress={() => setRegion(reg)}
                className={region === reg ? 'chip-selected' : 'chip-default'}
                selectedColor={theme.colors.secondary}
              >
                {reg}
              </Chip>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Intervalo de actualización */}
      <Card className="mb-5 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4">
            Intervalo de actualización
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {intervals.map((interval) => (
              <Chip
                key={interval}
                selected={refreshInterval === interval}
                onPress={() => setRefreshInterval(interval)}
                className={refreshInterval === interval ? 'chip-selected' : 'chip-default'}
                selectedColor={theme.colors.secondary}
              >
                {interval} min
              </Chip>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Configuraciones */}
      <Card className="mb-5 card-glass">
        <Card.Content className="p-4">
          <Text variant="titleLarge" className="text-white mb-4">
            Opciones
          </Text>
          
          <List.Item
            title="Notificaciones"
            titleStyle={{ color: 'white' }}
            left={(props) => <List.Icon {...props} icon="bell" color="white" />}
            right={() => (
              <Switch
                value={notifications}
                onValueChange={toggleNotifications}
                color={theme.colors.secondary}
              />
            )}
            className="py-2"
          />
          
          <Divider className="my-2 bg-white/20" />
          
          <List.Item
            title="Modo oscuro"
            titleStyle={{ color: 'white' }}
            left={(props) => <List.Icon {...props} icon="moon-waning-crescent" color="white" />}
            right={() => (
              <Switch
                value={darkMode}
                onValueChange={toggleDarkMode}
                color={theme.colors.secondary}
              />
            )}
            className="py-2"
          />
          
          <Divider className="my-2 bg-white/20" />
          
          <List.Item
            title="Idioma"
            titleStyle={{ color: 'white' }}
            left={(props) => <List.Icon {...props} icon="translate" color="white" />}
            right={() => (
              <View className="flex-row gap-2">
                <Chip
                  selected={language === 'es'}
                  onPress={() => setLanguage('es')}
                  className={language === 'es' ? 'chip-selected' : 'chip-default'}
                  selectedColor={theme.colors.secondary}
                >
                  ES
                </Chip>
                <Chip
                  selected={language === 'en'}
                  onPress={() => setLanguage('en')}
                  className={language === 'en' ? 'chip-selected' : 'chip-default'}
                  selectedColor={theme.colors.secondary}
                >
                  EN
                </Chip>
              </View>
            )}
            className="py-2"
          />
        </Card.Content>
      </Card>

      {/* Reset */}
      <Card className="mb-5 card-glass">
        <Card.Content className="p-4">
          <Button 
            mode="contained"
            onPress={resetSettings}
            icon="refresh"
            buttonColor={theme.colors.error}
            className="mt-2"
          >
            Restablecer configuración
          </Button>
        </Card.Content>
      </Card>

      {/* Información adicional */}
      <View className="p-4 card-glass">
        <Text variant="titleMedium" className="text-center mb-3 gradient-text">
          Información de la App
        </Text>
        <View className="space-y-2">
          <View className="flex-row justify-between">
            <Text className="text-white/80">Versión</Text>
            <Text className="text-white font-semibold">1.0.0</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-white/80">Región actual</Text>
            <Text className="text-white font-semibold">{region}</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-white/80">Actualización</Text>
            <Text className="text-white font-semibold">{refreshInterval} min</Text>
          </View>
          <View className="flex-row justify-between">
            <Text className="text-white/80">Idioma</Text>
            <Text className="text-white font-semibold">{language.toUpperCase()}</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

export default SettingsPanelWithNativeWind
