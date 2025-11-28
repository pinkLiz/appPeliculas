import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { LoginScreenProps } from '../routes';
import { Alert, StyleSheet, View, Text, TextInput, Button } from 'react-native';
import { log_in, authToken } from '../service/api';


export default function Login({navigation}: LoginScreenProps) {
  const [email, setEmail] = React.useState<string>('');
  const [password, setPassword] = React.useState<string>('');
  const [loading, setLoading] = React.useState<boolean>(false);

  const isLogin = async() => {
    if (!email || !password) {
      Alert.alert('Por favor, complete todos los campos');
      return;
    } 

    try {
      setLoading(true);
      const response = await log_in(email, password);

      if(response.estatus === 1 && response.access_token){
        authToken(response.access_token);
        navigation.replace('home');
      }else{
        Alert.alert('Error', 'Correo o contraseña incorrectos');
      }
    } catch (error) {
      console.log(error);
      Alert.alert('Error', 'Error al iniciar sesión');
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.contenido}>
      <View style={styles.container}>
        <Text style={styles.title}>Iniciar sesión</Text>

        <TextInput
          style={styles.input}
          placeholder="Correo electrónico"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Button
          title={loading ? 'Ingresando...' : 'Login'}
          onPress={isLogin}
          disabled={loading}
        />

      </View>
    </SafeAreaView>
  )
};

const styles = StyleSheet.create({
  contenido: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 24,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
  },
});
