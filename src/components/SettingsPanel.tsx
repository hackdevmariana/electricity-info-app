import React from 'react'
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
  ScrollView,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useAppSettings } from '../hooks/useElectricityWithZustand'

const SettingsPanel: React.FC = () => {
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
      <Text style={styles.title}>Configuración</Text>

      {/* Región */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Región</Text>
        <View style={styles.optionsContainer}>
          {regions.map((reg) => (
            <TouchableOpacity
              key={reg}
              style={[
                styles.optionButton,
                region === reg && styles.optionButtonActive,
              ]}
              onPress={() => setRegion(reg)}
            >
              <Text
                style={[
                  styles.optionText,
                  region === reg && styles.optionTextActive,
                ]}
              >
                {reg}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Intervalo de actualización */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Intervalo de actualización</Text>
        <View style={styles.optionsContainer}>
          {intervals.map((interval) => (
            <TouchableOpacity
              key={interval}
              style={[
                styles.optionButton,
                refreshInterval === interval && styles.optionButtonActive,
              ]}
              onPress={() => setRefreshInterval(interval)}
            >
              <Text
                style={[
                  styles.optionText,
                  refreshInterval === interval && styles.optionTextActive,
                ]}
              >
                {interval} min
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Configuraciones */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Opciones</Text>
        
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Ionicons name="notifications" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.settingLabel}>Notificaciones</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={toggleNotifications}
            trackColor={{ false: 'rgba(255, 255, 255, 0.3)', true: '#00d2d3' }}
            thumbColor={notifications ? '#ffffff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Ionicons name="moon" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.settingLabel}>Modo oscuro</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: 'rgba(255, 255, 255, 0.3)', true: '#00d2d3' }}
            thumbColor={darkMode ? '#ffffff' : '#f4f3f4'}
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Ionicons name="language" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.settingLabel}>Idioma</Text>
          </View>
          <View style={styles.languageButtons}>
            <TouchableOpacity
              style={[
                styles.languageButton,
                language === 'es' && styles.languageButtonActive,
              ]}
              onPress={() => setLanguage('es')}
            >
              <Text
                style={[
                  styles.languageText,
                  language === 'es' && styles.languageTextActive,
                ]}
              >
                ES
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.languageButton,
                language === 'en' && styles.languageButtonActive,
              ]}
              onPress={() => setLanguage('en')}
            >
              <Text
                style={[
                  styles.languageText,
                  language === 'en' && styles.languageTextActive,
                ]}
              >
                EN
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Reset */}
      <View style={styles.section}>
        <TouchableOpacity style={styles.resetButton} onPress={resetSettings}>
          <Ionicons name="refresh" size={18} color="#ffffff" />
          <Text style={styles.resetButtonText}>Restablecer configuración</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '500',
    color: '#ffffff',
    marginBottom: 15,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  optionButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  optionButtonActive: {
    backgroundColor: '#00d2d3',
    borderColor: '#00d2d3',
  },
  optionText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  optionTextActive: {
    color: '#ffffff',
    fontWeight: '500',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  settingLabel: {
    fontSize: 16,
    color: '#ffffff',
  },
  languageButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  languageButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  languageButtonActive: {
    backgroundColor: '#00d2d3',
    borderColor: '#00d2d3',
  },
  languageText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '500',
  },
  languageTextActive: {
    color: '#ffffff',
  },
  resetButton: {
    backgroundColor: '#ff4757',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 8,
    gap: 8,
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
  },
})

export default SettingsPanel
