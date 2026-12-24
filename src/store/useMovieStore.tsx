import { create } from "zustand";
import { fetchMovies } from '../services/movieServices'
import { Movie, MovieInput } from "../types/movies";

interface MovieState {
    movies: Movie[]
    status: 'idle' | 'loading' | 'ready' | 'error'
    load: () => Promise<void>
    add: (input: MovieInput) => void
    update: (id: string, changes: Partial<MovieInput>) => void
    remove: (id: string) => void
}

export const useMovieStore = create<MovieState>((set, get) => ({
  movies: [],
  status: 'idle',
  load: async () => {
    if (get().status === 'loading' || get().status === 'ready') return
    set({ status: 'loading' })
    try {
      set({ movies: await fetchMovies(), status: 'ready' })
    } catch {
      set({ status: 'error' })
    }
  },
  add: (input) => set((s) => ({ movies: [{ ...input, id: crypto.randomUUID() }, ...s.movies] })),
  update: (id, changes) =>
    set((s) => ({ movies: s.movies.map((m) => (m.id === id ? { ...m, ...changes } : m)) })),
  remove: (id) => set((s) => ({ movies: s.movies.filter((m) => m.id !== id) })),
}))