import React from 'react'
import { View } from 'react-native'
import SettingsPanel from '../components/SettingsPanel'

const SettingsScreen: React.FC = () => {
  return (
    <View style={{ flex: 1 }}>
      <SettingsPanel />
    </View>
  )
}

export default SettingsScreen
