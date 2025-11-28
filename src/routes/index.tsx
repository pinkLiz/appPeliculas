import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackScreenProps} from '@react-navigation/native-stack';
import React from 'react'

import Home from '../views/Home';
import Movie from '../views/Movie';
import Login from '../views/Login';
export type RootStackParamList = {
  home: undefined;
  movie: undefined;
  login: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'home'>;
export type MovieScreenProps = NativeStackScreenProps<RootStackParamList, 'movie'>;
export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'login'>;
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='login'>
        <Stack.Screen name="login" component={Login} />
        <Stack.Screen name="home" component={Home} />
        <Stack.Screen name="movie" component={Movie} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}