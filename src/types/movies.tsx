export const GENRES = ['Action', 'Animation', 'Comedy', 'Drama', 'Horror', 'Romance', 'Sci-Fi']

export interface Movie {
    id: string
    title: string
    genre: string
    year: number
    watched: boolean
    rating: number
}

export type MovieInput = Omit<Movie, 'id'>