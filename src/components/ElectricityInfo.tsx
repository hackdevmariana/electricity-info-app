import React from 'react'
import { 
  StyleSheet, 
  View, 
  ScrollView,
  Alert 
} from 'react-native'
import { 
  Text, 
  Card, 
  Button, 
  ActivityIndicator, 
  useTheme,
  Surface,
  IconButton,
  Divider
} from 'react-native-paper'
import { useElectricityIcons } from '../hooks/useVectorIcons'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const ElectricityInfo: React.FC = () => {
  const theme = useTheme()
  const icons = useElectricityIcons()
  const { 
    data, 
    isLoading, 
    error, 
    refreshData, 
    isRefreshing 
  } = useElectricityWithZustand()

  const handleRefresh = () => {
    refreshData()
  }

  const handleRetry = () => {
    refreshData()
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text variant="headlineMedium" style={styles.loadingTitle}>
          Cargando información de electricidad...
        </Text>
        <ActivityIndicator size="large" color={theme.colors.onSurface} style={styles.spinner} />
      </View>
    )
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text variant="headlineMedium" style={styles.errorTitle}>
          Error al cargar los datos
        </Text>
        <Text variant="bodyMedium" style={styles.errorMessage}>
          {error.message}
        </Text>
        <Button 
          mode="contained" 
          onPress={handleRetry}
          style={styles.retryButton}
          buttonColor={theme.colors.error}
        >
          Reintentar
        </Button>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text variant="displaySmall" style={styles.title}>
        Información de Electricidad
      </Text>
      
      <View style={styles.infoGrid}>
        <Card style={styles.infoCard} mode="outlined">
          <Card.Content>
            <View style={styles.cardHeader}>
              {(() => {
                const { IconComponent, name } = icons.flash(24, theme.colors.secondary)
                return <IconComponent name={name} size={24} color={theme.colors.secondary} />
              })()}
              <Text variant="titleMedium" style={styles.cardTitle}>
                Precio Actual
              </Text>
            </View>
            <Text variant="displaySmall" style={styles.price}>
              {data?.currentPrice} {data?.unit}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard} mode="outlined">
          <Card.Content>
            <View style={styles.cardHeader}>
              {(() => {
                const { IconComponent, name } = icons.location(24, theme.colors.secondary)
                return <IconComponent name={name} size={24} color={theme.colors.secondary} />
              })()}
              <Text variant="titleMedium" style={styles.cardTitle}>
                Región
              </Text>
            </View>
            <Text variant="headlineSmall" style={styles.cardValue}>
              {data?.region}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard} mode="outlined">
          <Card.Content>
            <View style={styles.cardHeader}>
              {(() => {
                const { IconComponent, name } = icons.leaf(24, theme.colors.secondary)
                return <IconComponent name={name} size={24} color={theme.colors.secondary} />
              })()}
              <Text variant="titleMedium" style={styles.cardTitle}>
                Energía Renovable
              </Text>
            </View>
            <Text variant="headlineSmall" style={styles.cardValue}>
              {data?.renewablePercentage}%
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.infoCard} mode="outlined">
          <Card.Content>
            <View style={styles.cardHeader}>
              {(() => {
                const { IconComponent, name } = icons.time(24, theme.colors.secondary)
                return <IconComponent name={name} size={24} color={theme.colors.secondary} />
              })()}
              <Text variant="titleMedium" style={styles.cardTitle}>
                Última Actualización
              </Text>
            </View>
            <Text variant="bodyLarge" style={styles.cardValue}>
              {new Date(data?.timestamp || '').toLocaleString('es-ES')}
            </Text>
          </Card.Content>
        </Card>
      </View>

      <Button 
        mode="contained"
        onPress={handleRefresh}
        disabled={isRefreshing}
        loading={isRefreshing}
        icon={({ size, color }) => {
          const { IconComponent, name } = icons.refresh(size, color)
          return <IconComponent name={name} size={size} color={color} />
        }}
        style={styles.refreshButton}
        buttonColor={theme.colors.secondary}
      >
        {isRefreshing ? 'Actualizando...' : 'Actualizar Datos'}
      </Button>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 30,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  infoGrid: {
    marginBottom: 30,
  },
  infoCard: {
    marginBottom: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 8,
  },
  price: {
    color: '#00d2d3',
    fontWeight: '600',
  },
  cardValue: {
    color: '#ffffff',
    fontWeight: '600',
  },
  refreshButton: {
    alignSelf: 'center',
    marginTop: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingTitle: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },
  spinner: {
    marginTop: 10,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorTitle: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  errorMessage: {
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    marginTop: 10,
  },
})

export default ElectricityInfo
