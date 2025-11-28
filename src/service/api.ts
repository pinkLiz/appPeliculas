import axios from "axios";

const API_URL = 'http://127.0.0.1:8000/api';

export const API = axios.create({
    baseURL: API_URL,
    timeout: 10000
});


export interface register {
    name: string;
    email: string;
    password: string;
    rol?: number
}

export interface login {
    estatus: number;
    mensaje: string;
    name?: string;
    rol?: number;
    access_token?: string;
}

export interface userProfileResponse {
    estatus: number;
    mensaje: string;
    name: string;
    rol: number;
}

export interface registerResponse {
    estatus: number;
    mensaje: string;
}

export interface genero {
    id: number;
    nombre: string;
}

export interface generoResponse {
    generos: genero[];
}

export interface pelicula {
    id: number;
    nombre: string;
    sinopsis: string;
    director: string;
    anio_publicacion: number;
    urlImagen: string | null;
    duracion: string;
    id_user: number;
    id_genero: number;
}

export interface peliculaResponse {
    estatus: boolean;
    peliculas: pelicula[];
}

export interface insertPelicula {
    estatus: boolean;
    id: number;
    imagen?: string;
}

export interface deletePelicula {
    estatus: boolean;
}

export interface peliculasByGenero {
    genero: string;
    total: number;
}

export interface peliculasByGeneroResponse {
    estatus: boolean;
    data: peliculasByGenero[];
}

export interface dashboardResponse {
    usuarios: number;
    peliculas: number;
}

export interface generic {
    estatus: boolean;
    mensaje: string;
}


export function authToken(token: string | null) {
    if (token) {
        API.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
        delete API.defaults.headers.common.Authorization;
    }
}

export async function log_in(email: string, password: string): Promise<login> {
    const response = await API.post<login>('/user/login', {email, password});
    return response.data;
}

export async function userProfile(): Promise<userProfileResponse>{
    const response = await API.get<userProfileResponse>('/user/user-profile');
    return response.data;
}

export async function register(data: register): Promise<registerResponse> {
    const response = await API.post<registerResponse>('/register', data);
    return response.data;
}

export async function peliculasAll(params?: {id_genero?: number}): Promise<pelicula[]> {
    const response = await API.post<peliculaResponse>('/peliculas/index', params ?? {});
    return response.data.peliculas;
}

export async function peliculasById(peliculaId: number): Promise<pelicula> {
    const response = await API.get<pelicula>(`/peliculas/${peliculaId}`);
    return response.data;
}

export async function insertPelicula(formData: FormData): Promise<insertPelicula> {
    const response = await API.post<insertPelicula>('/peliculas', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
}

export async function updatePelicula(peliculaId: number, formData: FormData): Promise<generic> {
    const response = await API.put<generic>(`/peliculas/${peliculaId}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
}

export async function deletePelicula(peliculaId: number): Promise<generic> {
    const response = await API.delete<generic>(`/peliculas/${peliculaId}`);
    return response.data;
}

export async function generos(): Promise<genero[]> {
    const response = await API.get<generoResponse>('/peliculas/generos');
    return response.data.generos;
}

export async function peliculasByGenero(): Promise<peliculasByGenero[]>{
    const response = await API.get<peliculasByGeneroResponse>('/dashboard/peliculas');
    return response.data.data;
}

export async function dashboard(): Promise<dashboardResponse>{
    const response = await API.get<dashboardResponse>('/dashboard/datos');
    return response.data;
}
    