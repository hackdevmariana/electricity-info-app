import React from 'react'
import { View, ScrollView } from 'react-native'
import { Text, Card, Button, ActivityIndicator, useTheme } from 'react-native-paper'
import { Ionicons } from '@expo/vector-icons'
import { useElectricityWithZustand } from '../hooks/useElectricityWithZustand'

const ElectricityInfoWithNativeWind: React.FC = () => {
  const theme = useTheme()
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
      <View className="flex-1 justify-center items-center p-5">
        <Text variant="headlineMedium" className="text-white text-center mb-5 text-shadow">
          Cargando información de electricidad...
        </Text>
        <ActivityIndicator size="large" color={theme.colors.onSurface} className="mt-2" />
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 justify-center items-center p-5">
        <Text variant="headlineMedium" className="text-white text-center mb-3 text-shadow">
          Error al cargar los datos
        </Text>
        <Text variant="bodyMedium" className="text-white/80 text-center mb-5">
          {error.message}
        </Text>
        <Button 
          mode="contained" 
          onPress={handleRetry}
          className="mt-3"
          buttonColor={theme.colors.error}
        >
          Reintentar
        </Button>
      </View>
    )
  }

  return (
    <ScrollView className="flex-1" contentContainerClassName="p-5 pt-15">
      <Text variant="displaySmall" className="text-white text-center mb-8 text-shadow">
        Información de Electricidad
      </Text>
      
      <View className="mb-8">
        {/* Precio Actual */}
        <Card className="mb-4 card-glass">
          <Card.Content className="p-5">
            <View className="flex-row items-center mb-3">
              <Ionicons name="flash" size={24} color={theme.colors.secondary} />
              <Text variant="titleMedium" className="text-white/80 ml-2">
                Precio Actual
              </Text>
            </View>
            <Text variant="displaySmall" className="text-secondary-500 font-semibold">
              {data?.currentPrice} {data?.unit}
            </Text>
          </Card.Content>
        </Card>

        {/* Región */}
        <Card className="mb-4 card-glass">
          <Card.Content className="p-5">
            <View className="flex-row items-center mb-3">
              <Ionicons name="location" size={24} color={theme.colors.secondary} />
              <Text variant="titleMedium" className="text-white/80 ml-2">
                Región
              </Text>
            </View>
            <Text variant="headlineSmall" className="text-white font-semibold">
              {data?.region}
            </Text>
          </Card.Content>
        </Card>

        {/* Energía Renovable */}
        <Card className="mb-4 card-glass">
          <Card.Content className="p-5">
            <View className="flex-row items-center mb-3">
              <Ionicons name="leaf" size={24} color={theme.colors.secondary} />
              <Text variant="titleMedium" className="text-white/80 ml-2">
                Energía Renovable
              </Text>
            </View>
            <Text variant="headlineSmall" className="text-white font-semibold">
              {data?.renewablePercentage}%
            </Text>
          </Card.Content>
        </Card>

        {/* Última Actualización */}
        <Card className="mb-4 card-glass">
          <Card.Content className="p-5">
            <View className="flex-row items-center mb-3">
              <Ionicons name="time" size={24} color={theme.colors.secondary} />
              <Text variant="titleMedium" className="text-white/80 ml-2">
                Última Actualización
              </Text>
            </View>
            <Text variant="bodyLarge" className="text-white font-semibold">
              {new Date(data?.timestamp || '').toLocaleString('es-ES')}
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Botón de actualización */}
      <Button 
        mode="contained"
        onPress={handleRefresh}
        disabled={isRefreshing}
        loading={isRefreshing}
        icon={({ size, color }) => (
          <Ionicons 
            name="refresh" 
            size={size} 
            color={color}
          />
        )}
        className="self-center mt-3"
        buttonColor={theme.colors.secondary}
      >
        {isRefreshing ? 'Actualizando...' : 'Actualizar Datos'}
      </Button>

      {/* Información adicional con gradientes */}
      <View className="mt-8 p-4 card-glass">
        <Text variant="titleMedium" className="text-center mb-3 gradient-text">
          Estadísticas Rápidas
        </Text>
        <View className="flex-row justify-around">
          <View className="items-center">
            <Text className="text-secondary-400 text-lg font-bold">
              {data?.currentPrice}
            </Text>
            <Text className="text-white/60 text-sm">
              €/kWh
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-secondary-400 text-lg font-bold">
              {data?.renewablePercentage}%
            </Text>
            <Text className="text-white/60 text-sm">
              Verde
            </Text>
          </View>
          <View className="items-center">
            <Text className="text-secondary-400 text-lg font-bold">
              {data?.region}
            </Text>
            <Text className="text-white/60 text-sm">
              Región
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  )
}

export default ElectricityInfoWithNativeWind
