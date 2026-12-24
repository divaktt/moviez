import { Movie } from "../types/movies";

export async function fetchMovies(): Promise<Movie[]> {
    const res = await fetch(`${import.meta.env.BASE_URL}data/movies.json`)
    if (!res.ok) throw new Error(`Could not load movies (${res.status})`)
    return res.json() as Promise<Movie[]>
    
    
}