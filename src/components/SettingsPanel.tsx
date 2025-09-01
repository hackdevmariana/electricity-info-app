import React from 'react'
import {
  View,
  StyleSheet,
  ScrollView,
} from 'react-native'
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

const SettingsPanel: React.FC = () => {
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
    <ScrollView style={styles.container}>
      <Text variant="displaySmall" style={styles.title}>
        Configuración
      </Text>

      {/* Región */}
      <Card style={styles.section} mode="outlined">
        <Card.Content>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Región
          </Text>
          <View style={styles.optionsContainer}>
            {regions.map((reg) => (
              <Chip
                key={reg}
                selected={region === reg}
                onPress={() => setRegion(reg)}
                style={styles.chip}
                textStyle={styles.chipText}
                selectedColor={theme.colors.secondary}
              >
                {reg}
              </Chip>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Intervalo de actualización */}
      <Card style={styles.section} mode="outlined">
        <Card.Content>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Intervalo de actualización
          </Text>
          <View style={styles.optionsContainer}>
            {intervals.map((interval) => (
              <Chip
                key={interval}
                selected={refreshInterval === interval}
                onPress={() => setRefreshInterval(interval)}
                style={styles.chip}
                textStyle={styles.chipText}
                selectedColor={theme.colors.secondary}
              >
                {interval} min
              </Chip>
            ))}
          </View>
        </Card.Content>
      </Card>

      {/* Configuraciones */}
      <Card style={styles.section} mode="outlined">
        <Card.Content>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Opciones
          </Text>
          
          <List.Item
            title="Notificaciones"
            left={(props) => <List.Icon {...props} icon="bell" />}
            right={() => (
              <Switch
                value={notifications}
                onValueChange={toggleNotifications}
                color={theme.colors.secondary}
              />
            )}
            style={styles.listItem}
          />
          
          <Divider />
          
          <List.Item
            title="Modo oscuro"
            left={(props) => <List.Icon {...props} icon="moon-waning-crescent" />}
            right={() => (
              <Switch
                value={darkMode}
                onValueChange={toggleDarkMode}
                color={theme.colors.secondary}
              />
            )}
            style={styles.listItem}
          />
          
          <Divider />
          
          <List.Item
            title="Idioma"
            left={(props) => <List.Icon {...props} icon="translate" />}
            right={() => (
              <View style={styles.languageButtons}>
                <Chip
                  selected={language === 'es'}
                  onPress={() => setLanguage('es')}
                  style={styles.languageChip}
                  selectedColor={theme.colors.secondary}
                >
                  ES
                </Chip>
                <Chip
                  selected={language === 'en'}
                  onPress={() => setLanguage('en')}
                  style={styles.languageChip}
                  selectedColor={theme.colors.secondary}
                >
                  EN
                </Chip>
              </View>
            )}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      {/* Reset */}
      <Card style={styles.section} mode="outlined">
        <Card.Content>
          <Button 
            mode="contained"
            onPress={resetSettings}
            icon="refresh"
            buttonColor={theme.colors.error}
            style={styles.resetButton}
          >
            Restablecer configuración
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
  },
  section: {
    marginBottom: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  sectionTitle: {
    color: '#ffffff',
    marginBottom: 15,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  chipText: {
    color: '#ffffff',
  },
  listItem: {
    paddingVertical: 8,
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  languageChip: {
    marginLeft: 4,
  },
  resetButton: {
    marginTop: 10,
  },
})

export default SettingsPanel
