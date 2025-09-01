import React from 'react'
import { 
  StyleSheet, 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView, 
  ActivityIndicator,
  Alert 
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useElectricityData, useRefreshElectricityData } from '../hooks/useElectricityData'

const ElectricityInfo: React.FC = () => {
  const { data, isLoading, error, refetch } = useElectricityData()
  const refreshMutation = useRefreshElectricityData()

  const handleRefresh = () => {
    refreshMutation.mutate()
  }

  const handleRetry = () => {
    refetch()
  }

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingTitle}>Cargando información de electricidad...</Text>
        <ActivityIndicator size="large" color="#ffffff" style={styles.spinner} />
      </View>
    )
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Error al cargar los datos</Text>
        <Text style={styles.errorMessage}>{error.message}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
          <Text style={styles.retryButtonText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Información de Electricidad</Text>
      
      <View style={styles.infoGrid}>
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="flash" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.cardTitle}>Precio Actual</Text>
          </View>
          <Text style={styles.price}>{data?.currentPrice} {data?.unit}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="location" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.cardTitle}>Región</Text>
          </View>
          <Text style={styles.cardValue}>{data?.region}</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="leaf" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.cardTitle}>Energía Renovable</Text>
          </View>
          <Text style={styles.cardValue}>{data?.renewablePercentage}%</Text>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <Ionicons name="time" size={20} color="rgba(255, 255, 255, 0.8)" />
            <Text style={styles.cardTitle}>Última Actualización</Text>
          </View>
          <Text style={styles.cardValue}>
            {new Date(data?.timestamp || '').toLocaleString('es-ES')}
          </Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.refreshButton, refreshMutation.isPending && styles.refreshButtonDisabled]}
        onPress={handleRefresh}
        disabled={refreshMutation.isPending}
      >
        <Ionicons 
          name="refresh" 
          size={18} 
          color="#ffffff" 
          style={refreshMutation.isPending ? styles.spinningIcon : null}
        />
        <Text style={styles.refreshButtonText}>
          {refreshMutation.isPending ? 'Actualizando...' : 'Actualizar Datos'}
        </Text>
      </TouchableOpacity>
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
    fontSize: 28,
    fontWeight: '300',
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
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.8)',
    marginLeft: 8,
  },
  price: {
    fontSize: 24,
    fontWeight: '600',
    color: '#00d2d3',
  },
  cardValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#ffffff',
  },
  refreshButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 8,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  refreshButtonDisabled: {
    opacity: 0.6,
  },
  refreshButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  spinningIcon: {
    transform: [{ rotate: '360deg' }],
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingTitle: {
    fontSize: 18,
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
    fontSize: 20,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#ff4757',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '500',
  },
})

export default ElectricityInfo
