import React from 'react'
import { View } from 'react-native'
import { Text, Button, Card, useTheme } from 'react-native-paper'
import * as Sentry from '@sentry/react-native'

interface SentryErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ComponentType<{ error: Error; resetError: () => void }>
}

interface ErrorFallbackProps {
  error: Error
  resetError: () => void
}

// Componente de fallback por defecto
const DefaultErrorFallback: React.FC<ErrorFallbackProps> = ({ error, resetError }) => {
  const theme = useTheme()

  return (
    <View className="flex-1 justify-center items-center p-5">
      <Card className="card-glass w-full max-w-md">
        <Card.Content className="p-6">
          <Text variant="headlineSmall" className="text-white text-center mb-4">
            ¡Ups! Algo salió mal
          </Text>
          
          <Text variant="bodyMedium" className="text-white/80 text-center mb-6">
            Ha ocurrido un error inesperado. Nuestro equipo ha sido notificado y estamos trabajando para solucionarlo.
          </Text>
          
          <View className="space-y-3">
            <Button
              mode="contained"
              onPress={resetError}
              buttonColor={theme.colors.secondary}
              className="mb-3"
            >
              Intentar de nuevo
            </Button>
            
            <Button
              mode="outlined"
              onPress={() => {
                // Enviar reporte manual
                Sentry.captureException(error, {
                  tags: {
                    component: 'error-boundary',
                    action: 'manual-report',
                  },
                })
              }}
              textColor={theme.colors.onSurface}
              style={{ borderColor: theme.colors.onSurface }}
            >
              Reportar problema
            </Button>
          </View>
          
          {__DEV__ && (
            <View className="mt-4 p-3 bg-white/10 rounded-lg">
              <Text variant="bodySmall" className="text-white/60 mb-2">
                Error (solo en desarrollo):
              </Text>
              <Text variant="bodySmall" className="text-white/80 font-mono">
                {error.message}
              </Text>
            </View>
          )}
        </Card.Content>
      </Card>
    </View>
  )
}

// Error Boundary con Sentry
const SentryErrorBoundary: React.FC<SentryErrorBoundaryProps> = ({ 
  children, 
  fallback: FallbackComponent = DefaultErrorFallback 
}) => {
  return (
    <Sentry.ErrorBoundary fallback={FallbackComponent}>
      {children}
    </Sentry.ErrorBoundary>
  )
}

export default SentryErrorBoundary
