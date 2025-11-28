import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView,StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { MovieScreenProps } from '../routes';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { pelicula } from '../service/api'
import {peliculasAll} from '../service/api'
import MovieCard from '../components/MovieCard';
import MovieList from '../components/MovieList';



export default function Movie({navigation}: MovieScreenProps) {
  const [movies, setMovies] = useState<pelicula[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const loadMovies = async () => {
    try {
      setLoading(true);
      const data = await peliculasAll();

      setMovies(data);
    } catch (error) {
      Alert.alert("Error", "No se pudieron cargar las películas.");
      setLoading(false);
    };

    useEffect(() => {
      loadMovies();
    }, []);
  }

  return (
    <SafeAreaView style = {styles.contenido}>
      {loading ? (
        <ActivityIndicator style = {styles.loader}/>
      ): (
        <MovieList
          movies={movies}
          onPressMovie={(movie) => {
            console.log('Ver detalles de', movie.nombre);
          }}
          onEditMovie={(movie) => {
            console.log('Editar', movie.nombre);
          }}
          onDeleteMovie={(movie) => {
            console.log('Eliminar', movie.nombre);
            
          }}
        />
      )}
     
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenido: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loader: {
    flex: 1,
  }
})
