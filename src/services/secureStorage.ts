import * as SecureStore from 'expo-secure-store'

// Configuración de SecureStore
const SECURE_STORE_CONFIG = {
  // Opciones por defecto para almacenamiento seguro
  requireAuthentication: false, // Cambiar a true para requerir autenticación biométrica
  authenticationPrompt: 'Acceder a datos seguros',
  accessible: SecureStore.WHEN_UNLOCKED, // Accesible cuando el dispositivo está desbloqueado
}

// Tipos para el almacenamiento seguro
export interface SecureStorageItem {
  key: string
  value: string
  options?: SecureStore.SecureStoreOptions
}

export interface SecureStorageConfig {
  requireAuthentication?: boolean
  authenticationPrompt?: string
  accessible?: SecureStore.WHEN_UNLOCKED | SecureStore.AFTER_FIRST_UNLOCK | SecureStore.ALWAYS | SecureStore.WHEN_PASSCODE_SET_THIS_DEVICE_ONLY | SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY | SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY | SecureStore.ALWAYS_THIS_DEVICE_ONLY
}

// Clase para manejo de almacenamiento seguro
class SecureStorageService {
  private config: SecureStorageConfig

  constructor(config: SecureStorageConfig = SECURE_STORE_CONFIG) {
    this.config = { ...SECURE_STORE_CONFIG, ...config }
  }

  // Verificar si SecureStore está disponible
  async isAvailable(): Promise<boolean> {
    try {
      return await SecureStore.isAvailableAsync()
    } catch (error) {
      console.error('Error checking SecureStore availability:', error)
      return false
    }
  }

  // Guardar un valor de forma segura
  async setItem(key: string, value: string, options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      const isAvailable = await this.isAvailable()
      if (!isAvailable) {
        throw new Error('SecureStore no está disponible en este dispositivo')
      }

      const storeOptions: SecureStore.SecureStoreOptions = {
        requireAuthentication: this.config.requireAuthentication,
        authenticationPrompt: this.config.authenticationPrompt,
        accessible: this.config.accessible,
        ...options,
      }

      await SecureStore.setItemAsync(key, value, storeOptions)
      console.log(`✅ Valor guardado de forma segura: ${key}`)
    } catch (error) {
      console.error(`❌ Error guardando valor seguro: ${key}`, error)
      throw error
    }
  }

  // Obtener un valor de forma segura
  async getItem(key: string, options?: SecureStore.SecureStoreOptions): Promise<string | null> {
    try {
      const isAvailable = await this.isAvailable()
      if (!isAvailable) {
        throw new Error('SecureStore no está disponible en este dispositivo')
      }

      const storeOptions: SecureStore.SecureStoreOptions = {
        requireAuthentication: this.config.requireAuthentication,
        authenticationPrompt: this.config.authenticationPrompt,
        accessible: this.config.accessible,
        ...options,
      }

      const value = await SecureStore.getItemAsync(key, storeOptions)
      console.log(`✅ Valor obtenido de forma segura: ${key}`)
      return value
    } catch (error) {
      console.error(`❌ Error obteniendo valor seguro: ${key}`, error)
      throw error
    }
  }

  // Eliminar un valor de forma segura
  async deleteItem(key: string, options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      const isAvailable = await this.isAvailable()
      if (!isAvailable) {
        throw new Error('SecureStore no está disponible en este dispositivo')
      }

      const storeOptions: SecureStore.SecureStoreOptions = {
        requireAuthentication: this.config.requireAuthentication,
        authenticationPrompt: this.config.authenticationPrompt,
        accessible: this.config.accessible,
        ...options,
      }

      await SecureStore.deleteItemAsync(key, storeOptions)
      console.log(`✅ Valor eliminado de forma segura: ${key}`)
    } catch (error) {
      console.error(`❌ Error eliminando valor seguro: ${key}`, error)
      throw error
    }
  }

  // Guardar objeto JSON de forma segura
  async setObject(key: string, value: any, options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      const jsonValue = JSON.stringify(value)
      await this.setItem(key, jsonValue, options)
    } catch (error) {
      console.error(`❌ Error guardando objeto seguro: ${key}`, error)
      throw error
    }
  }

  // Obtener objeto JSON de forma segura
  async getObject<T = any>(key: string, options?: SecureStore.SecureStoreOptions): Promise<T | null> {
    try {
      const jsonValue = await this.getItem(key, options)
      if (jsonValue === null) return null
      return JSON.parse(jsonValue) as T
    } catch (error) {
      console.error(`❌ Error obteniendo objeto seguro: ${key}`, error)
      throw error
    }
  }

  // Guardar credenciales de usuario
  async saveCredentials(username: string, password: string, options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      const credentials = {
        username,
        password,
        timestamp: new Date().toISOString(),
      }
      await this.setObject('user_credentials', credentials, options)
      console.log('✅ Credenciales guardadas de forma segura')
    } catch (error) {
      console.error('❌ Error guardando credenciales:', error)
      throw error
    }
  }

  // Obtener credenciales de usuario
  async getCredentials(): Promise<{ username: string; password: string; timestamp: string } | null> {
    try {
      return await this.getObject<{ username: string; password: string; timestamp: string }>('user_credentials')
    } catch (error) {
      console.error('❌ Error obteniendo credenciales:', error)
      throw error
    }
  }

  // Eliminar credenciales de usuario
  async deleteCredentials(options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      await this.deleteItem('user_credentials', options)
      console.log('✅ Credenciales eliminadas de forma segura')
    } catch (error) {
      console.error('❌ Error eliminando credenciales:', error)
      throw error
    }
  }

  // Guardar token de autenticación
  async saveAuthToken(token: string, options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      const tokenData = {
        token,
        timestamp: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 horas
      }
      await this.setObject('auth_token', tokenData, options)
      console.log('✅ Token de autenticación guardado de forma segura')
    } catch (error) {
      console.error('❌ Error guardando token:', error)
      throw error
    }
  }

  // Obtener token de autenticación
  async getAuthToken(): Promise<{ token: string; timestamp: string; expiresAt: string } | null> {
    try {
      const tokenData = await this.getObject<{ token: string; timestamp: string; expiresAt: string }>('auth_token')
      
      if (tokenData && new Date(tokenData.expiresAt) > new Date()) {
        return tokenData
      } else if (tokenData) {
        // Token expirado, eliminarlo
        await this.deleteAuthToken()
        return null
      }
      
      return null
    } catch (error) {
      console.error('❌ Error obteniendo token:', error)
      throw error
    }
  }

  // Eliminar token de autenticación
  async deleteAuthToken(options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      await this.deleteItem('auth_token', options)
      console.log('✅ Token de autenticación eliminado de forma segura')
    } catch (error) {
      console.error('❌ Error eliminando token:', error)
      throw error
    }
  }

  // Guardar configuración sensible
  async saveSensitiveConfig(config: Record<string, any>, options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      const configData = {
        ...config,
        timestamp: new Date().toISOString(),
      }
      await this.setObject('sensitive_config', configData, options)
      console.log('✅ Configuración sensible guardada de forma segura')
    } catch (error) {
      console.error('❌ Error guardando configuración sensible:', error)
      throw error
    }
  }

  // Obtener configuración sensible
  async getSensitiveConfig(): Promise<Record<string, any> | null> {
    try {
      return await this.getObject<Record<string, any>>('sensitive_config')
    } catch (error) {
      console.error('❌ Error obteniendo configuración sensible:', error)
      throw error
    }
  }

  // Eliminar configuración sensible
  async deleteSensitiveConfig(options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      await this.deleteItem('sensitive_config', options)
      console.log('✅ Configuración sensible eliminada de forma segura')
    } catch (error) {
      console.error('❌ Error eliminando configuración sensible:', error)
      throw error
    }
  }

  // Guardar datos de API
  async saveApiData(key: string, data: any, options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      const apiData = {
        data,
        timestamp: new Date().toISOString(),
      }
      await this.setObject(`api_data_${key}`, apiData, options)
      console.log(`✅ Datos de API guardados de forma segura: ${key}`)
    } catch (error) {
      console.error(`❌ Error guardando datos de API: ${key}`, error)
      throw error
    }
  }

  // Obtener datos de API
  async getApiData<T = any>(key: string): Promise<T | null> {
    try {
      const apiData = await this.getObject<{ data: T; timestamp: string }>(`api_data_${key}`)
      return apiData?.data || null
    } catch (error) {
      console.error(`❌ Error obteniendo datos de API: ${key}`, error)
      throw error
    }
  }

  // Eliminar datos de API
  async deleteApiData(key: string, options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      await this.deleteItem(`api_data_${key}`, options)
      console.log(`✅ Datos de API eliminados de forma segura: ${key}`)
    } catch (error) {
      console.error(`❌ Error eliminando datos de API: ${key}`, error)
      throw error
    }
  }

  // Limpiar todos los datos seguros
  async clearAll(options?: SecureStore.SecureStoreOptions): Promise<void> {
    try {
      const keys = [
        'user_credentials',
        'auth_token',
        'sensitive_config',
        'api_data_electricity',
        'api_data_prices',
        'api_data_consumption',
      ]

      for (const key of keys) {
        try {
          await this.deleteItem(key, options)
        } catch (error) {
          console.warn(`⚠️ Error eliminando clave: ${key}`, error)
        }
      }

      console.log('✅ Todos los datos seguros han sido eliminados')
    } catch (error) {
      console.error('❌ Error limpiando datos seguros:', error)
      throw error
    }
  }

  // Verificar si existe una clave
  async hasKey(key: string, options?: SecureStore.SecureStoreOptions): Promise<boolean> {
    try {
      const value = await this.getItem(key, options)
      return value !== null
    } catch (error) {
      console.error(`❌ Error verificando existencia de clave: ${key}`, error)
      return false
    }
  }

  // Obtener información de una clave
  async getKeyInfo(key: string, options?: SecureStore.SecureStoreOptions): Promise<{ exists: boolean; size?: number }> {
    try {
      const value = await this.getItem(key, options)
      return {
        exists: value !== null,
        size: value ? value.length : 0,
      }
    } catch (error) {
      console.error(`❌ Error obteniendo información de clave: ${key}`, error)
      return { exists: false }
    }
  }
}

// Instancia por defecto del servicio
export const secureStorage = new SecureStorageService()

// Instancia con autenticación biométrica
export const biometricSecureStorage = new SecureStorageService({
  requireAuthentication: true,
  authenticationPrompt: 'Acceder a datos seguros de la aplicación',
  accessible: SecureStore.WHEN_UNLOCKED,
})

// Instancia para datos críticos
export const criticalSecureStorage = new SecureStorageService({
  requireAuthentication: true,
  authenticationPrompt: 'Acceder a datos críticos',
  accessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
})

export default secureStorage
