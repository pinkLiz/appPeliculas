import React from 'react'
import { View, Text } from 'react-native';
import { HomeScreenProps } from '../routes';

export default function Home({navigation}: HomeScreenProps) {
  return (
    <View>
        <Text>Hola desde Home</Text>
    </View>
  )
}
