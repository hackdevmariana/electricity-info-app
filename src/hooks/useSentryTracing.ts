import { useCallback, useRef } from 'react'
import * as Sentry from '@sentry/react-native'
import { Transaction } from '@sentry/types'

// Hook para tracing avanzado de Sentry
export const useSentryTracing = () => {
  const activeTransactions = useRef<Map<string, Transaction>>(new Map())

  // Función para iniciar una transacción
  const startTransaction = useCallback((
    name: string,
    operation: string,
    description?: string
  ) => {
    const transaction = Sentry.startTransaction({
      name,
      op: operation,
      description,
    })

    activeTransactions.current.set(name, transaction)
    return transaction
  }, [])

  // Función para finalizar una transacción
  const finishTransaction = useCallback((name: string, status?: string) => {
    const transaction = activeTransactions.current.get(name)
    if (transaction) {
      if (status) {
        transaction.setStatus(status)
      }
      transaction.finish()
      activeTransactions.current.delete(name)
    }
  }, [])

  // Función para crear un span dentro de una transacción
  const createSpan = useCallback((
    transactionName: string,
    spanName: string,
    operation: string,
    description?: string
  ) => {
    const transaction = activeTransactions.current.get(transactionName)
    if (transaction) {
      return transaction.startChild({
        op: operation,
        description,
        data: {
          span_name: spanName,
        },
      })
    }
    return null
  }, [])

  // Función para medir el tiempo de una operación
  const measureOperation = useCallback(async <T>(
    name: string,
    operation: string,
    fn: () => Promise<T> | T,
    description?: string
  ): Promise<T> => {
    const transaction = startTransaction(name, operation, description)
    
    try {
      const result = await fn()
      transaction.setStatus('ok')
      return result
    } catch (error) {
      transaction.setStatus('error')
      Sentry.captureException(error, {
        tags: {
          transaction: name,
          operation,
        },
      })
      throw error
    } finally {
      finishTransaction(name)
    }
  }, [startTransaction, finishTransaction])

  // Función para medir el tiempo de renderizado de componentes
  const measureComponentRender = useCallback((
    componentName: string,
    renderFn: () => void
  ) => {
    const transaction = startTransaction(
      `${componentName}_render`,
      'ui.render',
      `Rendering ${componentName} component`
    )

    try {
      renderFn()
      transaction.setStatus('ok')
    } catch (error) {
      transaction.setStatus('error')
      Sentry.captureException(error, {
        tags: {
          component: componentName,
          operation: 'render',
        },
      })
      throw error
    } finally {
      finishTransaction(`${componentName}_render`)
    }
  }, [startTransaction, finishTransaction])

  // Función para medir el tiempo de carga de datos
  const measureDataLoading = useCallback(async <T>(
    dataType: string,
    loadFn: () => Promise<T>
  ): Promise<T> => {
    return measureOperation(
      `${dataType}_loading`,
      'data.load',
      loadFn,
      `Loading ${dataType} data`
    )
  }, [measureOperation])

  // Función para medir el tiempo de navegación
  const measureNavigation = useCallback((
    fromScreen: string,
    toScreen: string,
    navigationFn: () => void
  ) => {
    const transaction = startTransaction(
      `navigation_${fromScreen}_to_${toScreen}`,
      'navigation',
      `Navigation from ${fromScreen} to ${toScreen}`
    )

    try {
      navigationFn()
      transaction.setStatus('ok')
    } catch (error) {
      transaction.setStatus('error')
      Sentry.captureException(error, {
        tags: {
          from_screen: fromScreen,
          to_screen: toScreen,
          operation: 'navigation',
        },
      })
      throw error
    } finally {
      finishTransaction(`navigation_${fromScreen}_to_${toScreen}`)
    }
  }, [startTransaction, finishTransaction])

  // Función para medir el tiempo de interacción del usuario
  const measureUserInteraction = useCallback((
    interactionName: string,
    interactionFn: () => void | Promise<void>
  ) => {
    const transaction = startTransaction(
      `user_interaction_${interactionName}`,
      'ui.interaction',
      `User interaction: ${interactionName}`
    )

    try {
      const result = interactionFn()
      if (result instanceof Promise) {
        return result
          .then(() => {
            transaction.setStatus('ok')
            finishTransaction(`user_interaction_${interactionName}`)
          })
          .catch((error) => {
            transaction.setStatus('error')
            Sentry.captureException(error, {
              tags: {
                interaction: interactionName,
                operation: 'user_interaction',
              },
            })
            finishTransaction(`user_interaction_${interactionName}`)
            throw error
          })
      } else {
        transaction.setStatus('ok')
        finishTransaction(`user_interaction_${interactionName}`)
      }
    } catch (error) {
      transaction.setStatus('error')
      Sentry.captureException(error, {
        tags: {
          interaction: interactionName,
          operation: 'user_interaction',
        },
      })
      finishTransaction(`user_interaction_${interactionName}`)
      throw error
    }
  }, [startTransaction, finishTransaction])

  // Función para medir el tiempo de API calls
  const measureApiCall = useCallback(async <T>(
    endpoint: string,
    method: string,
    apiCall: () => Promise<T>
  ): Promise<T> => {
    return measureOperation(
      `api_${method}_${endpoint}`,
      'http.request',
      apiCall,
      `${method.toUpperCase()} ${endpoint}`
    )
  }, [measureOperation])

  // Función para medir el tiempo de procesamiento de datos
  const measureDataProcessing = useCallback((
    dataType: string,
    processFn: () => void
  ) => {
    const transaction = startTransaction(
      `${dataType}_processing`,
      'data.process',
      `Processing ${dataType} data`
    )

    try {
      processFn()
      transaction.setStatus('ok')
    } catch (error) {
      transaction.setStatus('error')
      Sentry.captureException(error, {
        tags: {
          data_type: dataType,
          operation: 'data_processing',
        },
      })
      throw error
    } finally {
      finishTransaction(`${dataType}_processing`)
    }
  }, [startTransaction, finishTransaction])

  // Función para medir el tiempo de renderizado de gráficos
  const measureChartRender = useCallback((
    chartType: string,
    renderFn: () => void
  ) => {
    const transaction = startTransaction(
      `${chartType}_chart_render`,
      'ui.chart.render',
      `Rendering ${chartType} chart`
    )

    try {
      renderFn()
      transaction.setStatus('ok')
    } catch (error) {
      transaction.setStatus('error')
      Sentry.captureException(error, {
        tags: {
          chart_type: chartType,
          operation: 'chart_render',
        },
      })
      throw error
    } finally {
      finishTransaction(`${chartType}_chart_render`)
    }
  }, [startTransaction, finishTransaction])

  // Función para obtener transacciones activas
  const getActiveTransactions = useCallback(() => {
    return Array.from(activeTransactions.current.keys())
  }, [])

  // Función para limpiar transacciones activas
  const clearActiveTransactions = useCallback(() => {
    activeTransactions.current.forEach((transaction) => {
      transaction.setStatus('cancelled')
      transaction.finish()
    })
    activeTransactions.current.clear()
  }, [])

  // Función para agregar contexto a una transacción
  const addTransactionContext = useCallback((
    transactionName: string,
    context: Record<string, any>
  ) => {
    const transaction = activeTransactions.current.get(transactionName)
    if (transaction) {
      transaction.setContext('custom_context', context)
    }
  }, [])

  // Función para agregar tags a una transacción
  const addTransactionTags = useCallback((
    transactionName: string,
    tags: Record<string, string>
  ) => {
    const transaction = activeTransactions.current.get(transactionName)
    if (transaction) {
      Object.entries(tags).forEach(([key, value]) => {
        transaction.setTag(key, value)
      })
    }
  }, [])

  return {
    // Funciones básicas de tracing
    startTransaction,
    finishTransaction,
    createSpan,
    measureOperation,
    
    // Funciones específicas de la app
    measureComponentRender,
    measureDataLoading,
    measureNavigation,
    measureUserInteraction,
    measureApiCall,
    measureDataProcessing,
    measureChartRender,
    
    // Funciones de gestión
    getActiveTransactions,
    clearActiveTransactions,
    addTransactionContext,
    addTransactionTags,
  }
}
