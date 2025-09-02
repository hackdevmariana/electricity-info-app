import React, { useState, useEffect } from 'react'
import { View, ScrollView, Alert } from 'react-native'
import { Text, Card, Button, useTheme, Divider, TextInput, Switch } from 'react-native-paper'
import { useSecureStorage, useBiometricSecureStorage, useCriticalSecureStorage } from '../hooks/useSecureStorage'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const SecureStorageExample: React.FC = () => {
  const theme = useTheme()
  const { data } = useElectricityWithZustand()
  
  // Hooks de almacenamiento seguro
  const secureStorage = useSecureStorage()
  const biometricStorage = useBiometricSecureStorage()
  const criticalStorage = useCriticalSecureStorage()
  
  // Estado local
  const [testKey, setTestKey] = useState('test_key')
  const [testValue, setTestValue] = useState('test_value')
  const [username, setUsername] = useState('user@example.com')
  const [password, setPassword] = useState('password123')
  const [authToken, setAuthToken] = useState('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...')
  const [useBiometric, setUseBiometric] = useState(false)
  const [useCritical, setUseCritical] = useState(false)

  // Función para mostrar alerta de éxito
  const showSuccess = (message: string) => {
    Alert.alert('✅ Éxito', message)
  }

  // Función para mostrar alerta de error
  const showError = (message: string) => {
    Alert.alert('❌ Error', message)
  }

  // Función para probar almacenamiento básico
  const testBasicStorage = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      await storage.setItem(testKey, testValue)
      const retrievedValue = await storage.getItem(testKey)
      
      if (retrievedValue === testValue) {
        showSuccess(`Valor guardado y recuperado correctamente: ${retrievedValue}`)
      } else {
        showError('El valor recuperado no coincide con el guardado')
      }
    } catch (error) {
      showError(`Error en almacenamiento básico: ${error}`)
    }
  }

  // Función para probar almacenamiento de objetos
  const testObjectStorage = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      const testObject = {
        id: 1,
        name: 'Test Object',
        data: data,
        timestamp: new Date().toISOString(),
      }
      
      await storage.setObject('test_object', testObject)
      const retrievedObject = await storage.getObject('test_object')
      
      if (retrievedObject && retrievedObject.name === testObject.name) {
        showSuccess('Objeto guardado y recuperado correctamente')
      } else {
        showError('El objeto recuperado no coincide con el guardado')
      }
    } catch (error) {
      showError(`Error en almacenamiento de objetos: ${error}`)
    }
  }

  // Función para probar credenciales
  const testCredentials = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      await storage.saveCredentials(username, password)
      const credentials = await storage.getCredentials()
      
      if (credentials && credentials.username === username) {
        showSuccess('Credenciales guardadas y recuperadas correctamente')
      } else {
        showError('Las credenciales recuperadas no coinciden')
      }
    } catch (error) {
      showError(`Error en credenciales: ${error}`)
    }
  }

  // Función para probar tokens
  const testAuthToken = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      await storage.saveAuthToken(authToken)
      const tokenData = await storage.getAuthToken()
      
      if (tokenData && tokenData.token === authToken) {
        showSuccess('Token guardado y recuperado correctamente')
      } else {
        showError('El token recuperado no coincide')
      }
    } catch (error) {
      showError(`Error en token: ${error}`)
    }
  }

  // Función para probar configuración sensible
  const testSensitiveConfig = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      const sensitiveConfig = {
        apiKey: 'sk-1234567890abcdef',
        secretKey: 'secret_key_123',
        databaseUrl: 'postgresql://user:pass@localhost:5432/db',
        encryptionKey: 'encryption_key_456',
      }
      
      await storage.saveSensitiveConfig(sensitiveConfig)
      const retrievedConfig = await storage.getSensitiveConfig()
      
      if (retrievedConfig && retrievedConfig.apiKey === sensitiveConfig.apiKey) {
        showSuccess('Configuración sensible guardada y recuperada correctamente')
      } else {
        showError('La configuración recuperada no coincide')
      }
    } catch (error) {
      showError(`Error en configuración sensible: ${error}`)
    }
  }

  // Función para probar datos de API
  const testApiData = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      const apiData = {
        electricity: data,
        prices: [0.15, 0.18, 0.12, 0.20],
        consumption: [100, 120, 90, 150],
        timestamp: new Date().toISOString(),
      }
      
      await storage.saveApiData('electricity_data', apiData)
      const retrievedData = await storage.getApiData('electricity_data')
      
      if (retrievedData && retrievedData.electricity) {
        showSuccess('Datos de API guardados y recuperados correctamente')
      } else {
        showError('Los datos de API recuperados no coinciden')
      }
    } catch (error) {
      showError(`Error en datos de API: ${error}`)
    }
  }

  // Función para verificar existencia de clave
  const testKeyExistence = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      const exists = await storage.hasKey(testKey)
      const keyInfo = await storage.getKeyInfo(testKey)
      
      showSuccess(`Clave "${testKey}": ${exists ? 'existe' : 'no existe'}\nTamaño: ${keyInfo.size || 0} bytes`)
    } catch (error) {
      showError(`Error verificando clave: ${error}`)
    }
  }

  // Función para limpiar datos
  const clearAllData = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      Alert.alert(
        '⚠️ Confirmar',
        '¿Estás seguro de que quieres eliminar todos los datos seguros?',
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Eliminar',
            style: 'destructive',
            onPress: async () => {
              await storage.clearAll()
              showSuccess('Todos los datos seguros han sido eliminados')
            },
          },
        ]
      )
    } catch (error) {
      showError(`Error limpiando datos: ${error}`)
    }
  }

  // Función para eliminar credenciales
  const deleteCredentials = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      await storage.deleteCredentials()
      showSuccess('Credenciales eliminadas correctamente')
    } catch (error) {
      showError(`Error eliminando credenciales: ${error}`)
    }
  }

  // Función para eliminar token
  const deleteToken = async () => {
    try {
      const storage = useBiometric ? biometricStorage : useCritical ? criticalStorage : secureStorage
      
      await storage.deleteAuthToken()
      showSuccess('Token eliminado correctamente')
    } catch (error) {
      showError(`Error eliminando token: ${error}`)
    }
  }

  return (
    <ScrollView className="flex-1 p-5">
      <Card className="card-glass mb-6">
        <Card.Content className="p-4">
          <Text variant="headlineSmall" className="text-white mb-4 text-center">
            Secure Storage - Ejemplos
          </Text>
          
          <Text variant="bodyMedium" className="text-white/80 mb-4">
            Este componente demuestra el uso de expo-secure-store para almacenamiento seguro de datos sensibles.
          </Text>

          <View className="space-y-2">
            <Text variant="bodySmall" className="text-white/60">
              • Almacenamiento seguro con encriptación
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Autenticación biométrica opcional
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Gestión de credenciales y tokens
            </Text>
            <Text variant="bodySmall" className="text-white/60">
              • Configuración sensible y datos de API
            </Text>
          </View>
        </Card.Content>
      </Card>

      {/* Estado de disponibilidad */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            📊 Estado del Sistema
          </Text>
          
          <View className="space-y-2">
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Secure Storage:
              </Text>
              <Text variant="bodyMedium" className={secureStorage.isAvailable ? 'text-green-400' : 'text-red-400'}>
                {secureStorage.isAvailable ? '✅ Disponible' : '❌ No disponible'}
              </Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Biometric Storage:
              </Text>
              <Text variant="bodyMedium" className={biometricStorage.isAvailable ? 'text-green-400' : 'text-red-400'}>
                {biometricStorage.isAvailable ? '✅ Disponible' : '❌ No disponible'}
              </Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Critical Storage:
              </Text>
              <Text variant="bodyMedium" className={criticalStorage.isAvailable ? 'text-green-400' : 'text-red-400'}>
                {criticalStorage.isAvailable ? '✅ Disponible' : '❌ No disponible'}
              </Text>
            </View>
          </View>

          {secureStorage.error && (
            <Text variant="bodySmall" className="text-red-400 mt-2">
              Error: {secureStorage.error}
            </Text>
          )}
        </Card.Content>
      </Card>

      {/* Configuración de tipo de almacenamiento */}
      <Card className="card-glass mb-4">
        <Card.Content className="p-4">
          <Text variant="titleMedium" className="text-white mb-3">
            ⚙️ Tipo de Almacenamiento
          </Text>
          
          <View className="space-y-3">
            <View className="flex-row items-center justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Usar Biométrico
              </Text>
              <Switch
                value={useBiometric}
                onValueChange={setUseBiometric}
                color={theme.colors.primary}
              />
            </View>
            
            <View className="flex-row items-center justify-between">
              <Text variant="bodyMedium" className="text-white/80">
                Usar Crítico
              </Text>
              <Switch
                value={useCritical}
                onValueChange={setUseCritical}
                color={theme.colors.primary}
              />
            </View>
          </View>
        </Card.Content>
      </Card>

      <View className="space-y-4">
        {/* Almacenamiento básico */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🔐 Almacenamiento Básico
            </Text>
            
            <View className="space-y-3 mb-3">
              <TextInput
                label="Clave"
                value={testKey}
                onChangeText={setTestKey}
                mode="outlined"
                className="bg-white/10"
                textColor={theme.colors.onSurface}
                outlineColor={theme.colors.onSurface}
              />
              
              <TextInput
                label="Valor"
                value={testValue}
                onChangeText={setTestValue}
                mode="outlined"
                className="bg-white/10"
                textColor={theme.colors.onSurface}
                outlineColor={theme.colors.onSurface}
              />
            </View>
            
            <Button
              mode="contained"
              onPress={testBasicStorage}
              buttonColor={theme.colors.primary}
              className="mb-2"
            >
              Probar Almacenamiento Básico
            </Button>
            
            <Button
              mode="outlined"
              onPress={testObjectStorage}
              textColor={theme.colors.onSurface}
              style={{ borderColor: theme.colors.onSurface }}
            >
              Probar Almacenamiento de Objetos
            </Button>
          </Card.Content>
        </Card>

        {/* Credenciales */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              👤 Credenciales
            </Text>
            
            <View className="space-y-3 mb-3">
              <TextInput
                label="Usuario"
                value={username}
                onChangeText={setUsername}
                mode="outlined"
                className="bg-white/10"
                textColor={theme.colors.onSurface}
                outlineColor={theme.colors.onSurface}
              />
              
              <TextInput
                label="Contraseña"
                value={password}
                onChangeText={setPassword}
                mode="outlined"
                secureTextEntry
                className="bg-white/10"
                textColor={theme.colors.onSurface}
                outlineColor={theme.colors.onSurface}
              />
            </View>
            
            <View className="flex-row space-x-2">
              <Button
                mode="contained"
                onPress={testCredentials}
                buttonColor={theme.colors.secondary}
                style={{ flex: 1 }}
              >
                Probar Credenciales
              </Button>
              
              <Button
                mode="outlined"
                onPress={deleteCredentials}
                textColor={theme.colors.onSurface}
                style={{ flex: 1, borderColor: theme.colors.onSurface }}
              >
                Eliminar
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Tokens */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🔑 Tokens de Autenticación
            </Text>
            
            <TextInput
              label="Token JWT"
              value={authToken}
              onChangeText={setAuthToken}
              mode="outlined"
              multiline
              numberOfLines={3}
              className="bg-white/10 mb-3"
              textColor={theme.colors.onSurface}
              outlineColor={theme.colors.onSurface}
            />
            
            <View className="flex-row space-x-2">
              <Button
                mode="contained"
                onPress={testAuthToken}
                buttonColor={theme.colors.tertiary}
                style={{ flex: 1 }}
              >
                Probar Token
              </Button>
              
              <Button
                mode="outlined"
                onPress={deleteToken}
                textColor={theme.colors.onSurface}
                style={{ flex: 1, borderColor: theme.colors.onSurface }}
              >
                Eliminar
              </Button>
            </View>
          </Card.Content>
        </Card>

        {/* Configuración sensible */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🔒 Configuración Sensible
            </Text>
            
            <Button
              mode="contained"
              onPress={testSensitiveConfig}
              buttonColor={theme.colors.error}
              className="mb-2"
            >
              Probar Configuración Sensible
            </Button>
            
            <Text variant="bodySmall" className="text-white/60">
              Guarda claves de API, URLs de base de datos y claves de encriptación
            </Text>
          </Card.Content>
        </Card>

        {/* Datos de API */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              📡 Datos de API
            </Text>
            
            <Button
              mode="contained"
              onPress={testApiData}
              buttonColor={theme.colors.primary}
              className="mb-2"
            >
              Probar Datos de API
            </Button>
            
            <Text variant="bodySmall" className="text-white/60">
              Almacena datos de electricidad y métricas de la API
            </Text>
          </Card.Content>
        </Card>

        <Divider className="my-4" />

        {/* Utilidades */}
        <Card className="card-glass">
          <Card.Content className="p-4">
            <Text variant="titleMedium" className="text-white mb-3">
              🛠️ Utilidades
            </Text>
            
            <View className="space-y-2">
              <Button
                mode="outlined"
                onPress={testKeyExistence}
                textColor={theme.colors.onSurface}
                style={{ borderColor: theme.colors.onSurface }}
              >
                Verificar Existencia de Clave
              </Button>
              
              <Button
                mode="outlined"
                onPress={clearAllData}
                textColor={theme.colors.error}
                style={{ borderColor: theme.colors.error }}
              >
                Limpiar Todos los Datos
              </Button>
            </View>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  )
}

export default SecureStorageExample
