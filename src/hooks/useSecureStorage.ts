import { useState, useCallback, useEffect } from 'react'
import { secureStorage, biometricSecureStorage, criticalSecureStorage } from '../services/secureStorage'
import { SecureStorageItem, SecureStorageConfig } from '../services/secureStorage'

// Hook personalizado para almacenamiento seguro
export const useSecureStorage = (config?: SecureStorageConfig) => {
  const [isAvailable, setIsAvailable] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Determinar qué instancia usar basado en la configuración
  const getStorageInstance = useCallback(() => {
    if (config?.requireAuthentication) {
      return config.accessible === 'WHEN_UNLOCKED_THIS_DEVICE_ONLY' 
        ? criticalSecureStorage 
        : biometricSecureStorage
    }
    return secureStorage
  }, [config])

  // Verificar disponibilidad al inicializar
  useEffect(() => {
    const checkAvailability = async () => {
      try {
        setIsLoading(true)
        setError(null)
        const storage = getStorageInstance()
        const available = await storage.isAvailable()
        setIsAvailable(available)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
        setIsAvailable(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkAvailability()
  }, [getStorageInstance])

  // Función para guardar un valor
  const setItem = useCallback(async (
    key: string,
    value: string
  ): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.setItem(key, value)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error guardando valor'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Función para obtener un valor
  const getItem = useCallback(async (key: string): Promise<string | null> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      return await storage.getItem(key)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error obteniendo valor'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Función para eliminar un valor
  const deleteItem = useCallback(async (key: string): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.deleteItem(key)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error eliminando valor'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Función para guardar un objeto
  const setObject = useCallback(async <T>(
    key: string,
    value: T
  ): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.setObject(key, value)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error guardando objeto'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Función para obtener un objeto
  const getObject = useCallback(async <T>(key: string): Promise<T | null> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      return await storage.getObject<T>(key)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error obteniendo objeto'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Función para verificar si existe una clave
  const hasKey = useCallback(async (key: string): Promise<boolean> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      return await storage.hasKey(key)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error verificando clave'
      setError(errorMessage)
      return false
    }
  }, [getStorageInstance])

  // Función para obtener información de una clave
  const getKeyInfo = useCallback(async (key: string) => {
    try {
      setError(null)
      const storage = getStorageInstance()
      return await storage.getKeyInfo(key)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error obteniendo información de clave'
      setError(errorMessage)
      return { exists: false }
    }
  }, [getStorageInstance])

  // Función para limpiar todos los datos
  const clearAll = useCallback(async (): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.clearAll()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error limpiando datos'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Funciones específicas para credenciales
  const saveCredentials = useCallback(async (
    username: string,
    password: string
  ): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.saveCredentials(username, password)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error guardando credenciales'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  const getCredentials = useCallback(async () => {
    try {
      setError(null)
      const storage = getStorageInstance()
      return await storage.getCredentials()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error obteniendo credenciales'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  const deleteCredentials = useCallback(async (): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.deleteCredentials()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error eliminando credenciales'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Funciones específicas para tokens
  const saveAuthToken = useCallback(async (token: string): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.saveAuthToken(token)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error guardando token'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  const getAuthToken = useCallback(async () => {
    try {
      setError(null)
      const storage = getStorageInstance()
      return await storage.getAuthToken()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error obteniendo token'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  const deleteAuthToken = useCallback(async (): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.deleteAuthToken()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error eliminando token'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Funciones específicas para configuración sensible
  const saveSensitiveConfig = useCallback(async (
    config: Record<string, any>
  ): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.saveSensitiveConfig(config)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error guardando configuración sensible'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  const getSensitiveConfig = useCallback(async () => {
    try {
      setError(null)
      const storage = getStorageInstance()
      return await storage.getSensitiveConfig()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error obteniendo configuración sensible'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  const deleteSensitiveConfig = useCallback(async (): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.deleteSensitiveConfig()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error eliminando configuración sensible'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  // Funciones específicas para datos de API
  const saveApiData = useCallback(async <T>(
    key: string,
    data: T
  ): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.saveApiData(key, data)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error guardando datos de API'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  const getApiData = useCallback(async <T>(key: string): Promise<T | null> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      return await storage.getApiData<T>(key)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error obteniendo datos de API'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  const deleteApiData = useCallback(async (key: string): Promise<void> => {
    try {
      setError(null)
      const storage = getStorageInstance()
      await storage.deleteApiData(key)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error eliminando datos de API'
      setError(errorMessage)
      throw err
    }
  }, [getStorageInstance])

  return {
    // Estado
    isAvailable,
    isLoading,
    error,
    
    // Funciones básicas
    setItem,
    getItem,
    deleteItem,
    setObject,
    getObject,
    hasKey,
    getKeyInfo,
    clearAll,
    
    // Funciones específicas
    saveCredentials,
    getCredentials,
    deleteCredentials,
    saveAuthToken,
    getAuthToken,
    deleteAuthToken,
    saveSensitiveConfig,
    getSensitiveConfig,
    deleteSensitiveConfig,
    saveApiData,
    getApiData,
    deleteApiData,
  }
}

// Hook específico para almacenamiento con autenticación biométrica
export const useBiometricSecureStorage = () => {
  return useSecureStorage({
    requireAuthentication: true,
    authenticationPrompt: 'Acceder a datos seguros de la aplicación',
  })
}

// Hook específico para almacenamiento crítico
export const useCriticalSecureStorage = () => {
  return useSecureStorage({
    requireAuthentication: true,
    authenticationPrompt: 'Acceder a datos críticos',
    accessible: 'WHEN_UNLOCKED_THIS_DEVICE_ONLY',
  })
}
