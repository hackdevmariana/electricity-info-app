# Expo Secure Store - Almacenamiento Seguro

## 📋 Índice
1. [Instalación y Configuración](#instalación-y-configuración)
2. [Configuración Básica](#configuración-básica)
3. [Servicio de Almacenamiento](#servicio-de-almacenamiento)
4. [Hooks Personalizados](#hooks-personalizados)
5. [Tipos de Almacenamiento](#tipos-de-almacenamiento)
6. [Funciones Específicas](#funciones-específicas)
7. [Mejores Prácticas](#mejores-prácticas)
8. [Troubleshooting](#troubleshooting)

## 🚀 Instalación y Configuración

### Dependencias Instaladas
```bash
npm install expo-secure-store
```

### Configuración Base
```typescript
// src/services/secureStorage.ts
import * as SecureStore from 'expo-secure-store'

const SECURE_STORE_CONFIG = {
  requireAuthentication: false,
  authenticationPrompt: 'Acceder a datos seguros',
  accessible: SecureStore.WHEN_UNLOCKED,
}
```

## ⚙️ Configuración Básica

### Verificar Disponibilidad
```typescript
import { secureStorage } from '../services/secureStorage'

const checkAvailability = async () => {
  const isAvailable = await secureStorage.isAvailable()
  console.log('SecureStore disponible:', isAvailable)
}
```

### Configuración por Tipo
```typescript
// Almacenamiento básico
export const secureStorage = new SecureStorageService()

// Almacenamiento con biométrico
export const biometricSecureStorage = new SecureStorageService({
  requireAuthentication: true,
  authenticationPrompt: 'Acceder a datos seguros de la aplicación',
  accessible: SecureStore.WHEN_UNLOCKED,
})

// Almacenamiento crítico
export const criticalSecureStorage = new SecureStorageService({
  requireAuthentication: true,
  authenticationPrompt: 'Acceder a datos críticos',
  accessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
})
```

## 🔧 Servicio de Almacenamiento

### Clase SecureStorageService
```typescript
class SecureStorageService {
  private config: SecureStorageConfig

  constructor(config: SecureStorageConfig = SECURE_STORE_CONFIG) {
    this.config = { ...SECURE_STORE_CONFIG, ...config }
  }

  // Métodos básicos
  async isAvailable(): Promise<boolean>
  async setItem(key: string, value: string, options?: SecureStore.SecureStoreOptions): Promise<void>
  async getItem(key: string, options?: SecureStore.SecureStoreOptions): Promise<string | null>
  async deleteItem(key: string, options?: SecureStore.SecureStoreOptions): Promise<void>
  
  // Métodos para objetos
  async setObject(key: string, value: any, options?: SecureStore.SecureStoreOptions): Promise<void>
  async getObject<T = any>(key: string, options?: SecureStore.SecureStoreOptions): Promise<T | null>
  
  // Métodos específicos
  async saveCredentials(username: string, password: string, options?: SecureStore.SecureStoreOptions): Promise<void>
  async getCredentials(): Promise<{ username: string; password: string; timestamp: string } | null>
  async deleteCredentials(options?: SecureStore.SecureStoreOptions): Promise<void>
  
  async saveAuthToken(token: string, options?: SecureStore.SecureStoreOptions): Promise<void>
  async getAuthToken(): Promise<{ token: string; timestamp: string; expiresAt: string } | null>
  async deleteAuthToken(options?: SecureStore.SecureStoreOptions): Promise<void>
  
  async saveSensitiveConfig(config: Record<string, any>, options?: SecureStore.SecureStoreOptions): Promise<void>
  async getSensitiveConfig(): Promise<Record<string, any> | null>
  async deleteSensitiveConfig(options?: SecureStore.SecureStoreOptions): Promise<void>
  
  async saveApiData(key: string, data: any, options?: SecureStore.SecureStoreOptions): Promise<void>
  async getApiData<T = any>(key: string): Promise<T | null>
  async deleteApiData(key: string, options?: SecureStore.SecureStoreOptions): Promise<void>
  
  // Utilidades
  async clearAll(options?: SecureStore.SecureStoreOptions): Promise<void>
  async hasKey(key: string, options?: SecureStore.SecureStoreOptions): Promise<boolean>
  async getKeyInfo(key: string, options?: SecureStore.SecureStoreOptions): Promise<{ exists: boolean; size?: number }>
}
```

## 🎣 Hooks Personalizados

### useSecureStorage Hook
```typescript
import { useSecureStorage } from '../hooks/useSecureStorage'

const MyComponent = () => {
  const storage = useSecureStorage()
  
  const handleSaveData = async () => {
    try {
      await storage.setItem('my_key', 'my_value')
      console.log('Datos guardados correctamente')
    } catch (error) {
      console.error('Error guardando datos:', error)
    }
  }
  
  return <Button onPress={handleSaveData}>Guardar Datos</Button>
}
```

### Hooks Específicos
```typescript
// Hook para almacenamiento con biométrico
export const useBiometricSecureStorage = () => {
  return useSecureStorage({
    requireAuthentication: true,
    authenticationPrompt: 'Acceder a datos seguros de la aplicación',
  })
}

// Hook para almacenamiento crítico
export const useCriticalSecureStorage = () => {
  return useSecureStorage({
    requireAuthentication: true,
    authenticationPrompt: 'Acceder a datos críticos',
    accessible: 'WHEN_UNLOCKED_THIS_DEVICE_ONLY',
  })
}
```

## 🔐 Tipos de Almacenamiento

### Almacenamiento Básico
```typescript
const storage = useSecureStorage()

// Guardar valor simple
await storage.setItem('user_preference', 'dark_mode')

// Obtener valor
const preference = await storage.getItem('user_preference')

// Eliminar valor
await storage.deleteItem('user_preference')
```

### Almacenamiento con Biométrico
```typescript
const biometricStorage = useBiometricSecureStorage()

// Requiere autenticación biométrica
await biometricStorage.saveCredentials('user@example.com', 'password123')
const credentials = await biometricStorage.getCredentials()
```

### Almacenamiento Crítico
```typescript
const criticalStorage = useCriticalSecureStorage()

// Solo accesible en este dispositivo
await criticalStorage.saveAuthToken('jwt_token_here')
const token = await criticalStorage.getAuthToken()
```

## 📊 Funciones Específicas

### Gestión de Credenciales
```typescript
const storage = useSecureStorage()

// Guardar credenciales
await storage.saveCredentials('user@example.com', 'password123')

// Obtener credenciales
const credentials = await storage.getCredentials()
if (credentials) {
  console.log('Usuario:', credentials.username)
  console.log('Contraseña:', credentials.password)
  console.log('Guardado:', credentials.timestamp)
}

// Eliminar credenciales
await storage.deleteCredentials()
```

### Gestión de Tokens
```typescript
const storage = useSecureStorage()

// Guardar token con expiración
await storage.saveAuthToken('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...')

// Obtener token (automáticamente verifica expiración)
const tokenData = await storage.getAuthToken()
if (tokenData && new Date(tokenData.expiresAt) > new Date()) {
  console.log('Token válido:', tokenData.token)
} else {
  console.log('Token expirado o no existe')
}

// Eliminar token
await storage.deleteAuthToken()
```

### Configuración Sensible
```typescript
const storage = useSecureStorage()

// Guardar configuración sensible
const sensitiveConfig = {
  apiKey: 'sk-1234567890abcdef',
  secretKey: 'secret_key_123',
  databaseUrl: 'postgresql://user:pass@localhost:5432/db',
  encryptionKey: 'encryption_key_456',
}

await storage.saveSensitiveConfig(sensitiveConfig)

// Obtener configuración
const config = await storage.getSensitiveConfig()
if (config) {
  console.log('API Key:', config.apiKey)
  console.log('Database URL:', config.databaseUrl)
}

// Eliminar configuración
await storage.deleteSensitiveConfig()
```

### Datos de API
```typescript
const storage = useSecureStorage()

// Guardar datos de API
const apiData = {
  electricity: { currentPrice: 0.15, unit: 'EUR/kWh' },
  prices: [0.15, 0.18, 0.12, 0.20],
  consumption: [100, 120, 90, 150],
  timestamp: new Date().toISOString(),
}

await storage.saveApiData('electricity_data', apiData)

// Obtener datos de API
const data = await storage.getApiData('electricity_data')
if (data) {
  console.log('Datos de electricidad:', data.electricity)
  console.log('Precios:', data.prices)
}

// Eliminar datos de API
await storage.deleteApiData('electricity_data')
```

### Almacenamiento de Objetos
```typescript
const storage = useSecureStorage()

// Guardar objeto
const userData = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  preferences: {
    theme: 'dark',
    notifications: true,
  },
}

await storage.setObject('user_data', userData)

// Obtener objeto tipado
const user = await storage.getObject<typeof userData>('user_data')
if (user) {
  console.log('Usuario:', user.name)
  console.log('Tema:', user.preferences.theme)
}
```

## 🎯 Mejores Prácticas

### 1. Verificar Disponibilidad
```typescript
const MyComponent = () => {
  const storage = useSecureStorage()
  
  useEffect(() => {
    if (!storage.isAvailable) {
      console.warn('SecureStore no está disponible')
      // Usar AsyncStorage como fallback
    }
  }, [storage.isAvailable])
  
  return <View />
}
```

### 2. Manejo de Errores
```typescript
const handleSecureStorage = async () => {
  try {
    await storage.setItem('key', 'value')
  } catch (error) {
    if (error.message.includes('no está disponible')) {
      // Fallback a AsyncStorage
    } else if (error.message.includes('authentication')) {
      // Usuario canceló autenticación
    } else {
      // Otro error
    }
  }
}
```

### 3. Limpieza de Datos
```typescript
const handleLogout = async () => {
  try {
    // Eliminar datos específicos
    await storage.deleteCredentials()
    await storage.deleteAuthToken()
    
    // O limpiar todo
    await storage.clearAll()
  } catch (error) {
    console.error('Error limpiando datos:', error)
  }
}
```

### 4. Verificación de Existencia
```typescript
const checkDataExists = async () => {
  const exists = await storage.hasKey('user_credentials')
  const keyInfo = await storage.getKeyInfo('user_credentials')
  
  if (exists) {
    console.log('Datos existen, tamaño:', keyInfo.size)
  } else {
    console.log('Datos no existen')
  }
}
```

### 5. Configuración por Entorno
```typescript
const getStorageConfig = () => {
  if (__DEV__) {
    return {
      requireAuthentication: false, // Deshabilitar en desarrollo
    }
  }
  
  return {
    requireAuthentication: true,
    authenticationPrompt: 'Acceder a datos seguros',
  }
}

const storage = useSecureStorage(getStorageConfig())
```

## 🔧 Troubleshooting

### Problemas Comunes

#### 1. SecureStore no está disponible
```typescript
// Verificar disponibilidad
const isAvailable = await SecureStore.isAvailableAsync()
if (!isAvailable) {
  // Usar AsyncStorage como fallback
  console.warn('SecureStore no disponible, usando AsyncStorage')
}
```

#### 2. Error de autenticación
```typescript
try {
  await storage.setItem('key', 'value')
} catch (error) {
  if (error.message.includes('authentication')) {
    // Usuario canceló autenticación biométrica
    console.log('Autenticación cancelada por el usuario')
  }
}
```

#### 3. Datos no se guardan
```typescript
// Verificar permisos y configuración
const config = {
  requireAuthentication: false, // Probar sin autenticación
  accessible: SecureStore.WHEN_UNLOCKED,
}

await storage.setItem('test_key', 'test_value', config)
```

#### 4. Datos no se recuperan
```typescript
// Verificar que la clave existe
const exists = await storage.hasKey('my_key')
if (exists) {
  const value = await storage.getItem('my_key')
  console.log('Valor recuperado:', value)
} else {
  console.log('La clave no existe')
}
```

### Debugging
```typescript
// Habilitar logs detallados
const storage = useSecureStorage()

// Verificar estado
console.log('Disponible:', storage.isAvailable)
console.log('Cargando:', storage.isLoading)
console.log('Error:', storage.error)

// Probar operaciones básicas
try {
  await storage.setItem('debug_key', 'debug_value')
  const value = await storage.getItem('debug_key')
  console.log('Debug value:', value)
} catch (error) {
  console.error('Debug error:', error)
}
```

## 📚 Recursos Adicionales

### Documentación Oficial
- [Expo Secure Store Docs](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [iOS Keychain Services](https://developer.apple.com/documentation/security/keychain_services)
- [Android Keystore](https://developer.android.com/training/articles/keystore)

### Ejemplos de Uso
- Ver `src/services/secureStorage.ts`
- Ver `src/hooks/useSecureStorage.ts`
- Ver `src/components/SecureStorageExample.tsx`

### Configuración
- Ver `App.tsx` para inicialización
- Ver `src/services/secureStorage.ts` para configuración completa

## 🎨 Personalización Avanzada

### Integración con React Navigation
```typescript
import { useFocusEffect } from '@react-navigation/native'

const ScreenWithSecureStorage = () => {
  const storage = useSecureStorage()
  
  useFocusEffect(
    useCallback(() => {
      const loadSecureData = async () => {
        const credentials = await storage.getCredentials()
        if (credentials) {
          // Usar credenciales
        }
      }
      
      loadSecureData()
    }, [storage])
  )
  
  return <View />
}
```

### Integración con React Query
```typescript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      onSuccess: async (data, query) => {
        // Guardar datos de API de forma segura
        await storage.saveApiData(query.queryKey[0], data)
      },
    },
  },
})
```

### Integración con Sentry
```typescript
const storage = useSecureStorage()

try {
  await storage.setItem('key', 'value')
} catch (error) {
  Sentry.captureException(error, {
    tags: {
      component: 'secure_storage',
      operation: 'set_item',
    },
  })
}
```

---

**Nota**: Esta documentación se actualiza automáticamente con cada cambio en la configuración de Secure Store.
