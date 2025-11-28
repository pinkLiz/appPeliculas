import React from 'react'
import type { pelicula } from '../service/api'
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export interface MovieCardProps {
    movie: pelicula
    onPress?: () => void
    onEdit?: () => void
    onDelete?: () => void
}

export default function MovieCard({
  movie,
  onPress,
  onEdit,
  onDelete,
}: MovieCardProps) {
  const image = !!movie.urlImagen;

  return (
    <TouchableOpacity
      activeOpacity={onPress ? 0.8 : 1}
      onPress={onPress}
    >
        <View style = {styles.card}>
            {image ? (
                <Image
                    source={{ uri: movie.urlImagen! }}
                    resizeMode="cover"
                    style = {styles.image}
                />
            ) : (
                <View style = {styles.placeholder}>
                    <Text style = {styles.text}>Sin imagen</Text>
                </View>
            )}

            <View style = {styles.info}>
                <Text style = {styles.title}>{movie.nombre}</Text>
                <Text style = {styles.subtitle}>{movie.director}</Text>
                <Text style = {styles.meta}>{movie.anio_publicacion} * {movie.duracion}</Text>
                <View style = {styles.actions}>
                    {onEdit && (
                        <TouchableOpacity onPress={onEdit} style = {styles.button}>
                            <Text style = {styles.buttonText}>Editar</Text>
                        </TouchableOpacity>
                    )}
                    {onDelete && (
                        <TouchableOpacity onPress={onDelete} style = {[styles.button, styles.deleteButton]}>
                            <Text style = {styles.deletetext}>Eliminar</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    </TouchableOpacity>
  )
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 8,
        overflow: 'hidden',
        marginVertical: 8,
        marginHorizontal: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4
    },
    image: {
        width: 90,
        height: 130
    },
    placeholder: {
        width: 90,
        height: 130,
        backgroundColor: '#ccc',
        justifyContent: 'center',
        alignItems: 'center'
    },
    text: {
        fontSize: 12,
        color: '#888'
    },
    info: {
        flex: 1,
        padding: 10
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 2
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4
    },
    meta: {
        fontSize: 12,
        color: '#777',
        marginBottom: 8
    },
    actions: {
        flexDirection: 'row',
        marginTop: 'auto',
        gap: 8
    },
    button: {
        paddingVertical: 4,
        paddingHorizontal: 10,
        backgroundColor: '#007bff',
        borderRadius: 4
    },
    buttonText: {
        color: '#333',
        fontSize: 12
    },
    deleteButton: {
        backgroundColor: '#dc3545'
    },
    deletetext: {
        color: '#c68828',
        fontSize: 12
    }

})
