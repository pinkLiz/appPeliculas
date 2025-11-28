import React from 'react'
import type { pelicula } from '../service/api'
import { View, FlatList,StyleSheet } from 'react-native';
import MovieCard from './MovieCard';

export interface MovieListProps {
  movies: pelicula[];
  onPressMovie?: (movie: pelicula) => void;
  onEditMovie?: (movie: pelicula) => void;
  onDeleteMovie?: (movie: pelicula) => void;
}

export default function MovieList({movies,onPressMovie,onEditMovie,onDeleteMovie}: MovieListProps) {
  return (
    <View style = {styles.contenido}>
        <FlatList
            data={movies}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({item}) => (
                <MovieCard
                    movie={item}
                    onPress={onPressMovie ? () => onPressMovie(item) : undefined}
                    onEdit={onEditMovie ? () => onEditMovie(item): undefined }
                    onDelete={onDeleteMovie ? () => onDeleteMovie(item): undefined }
                />
            )}
            contentContainerStyle={styles.content}
        ></FlatList>
    </View>
   
  )
};


const styles = StyleSheet.create({
  contenido: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingVertical: 8
  }
})
