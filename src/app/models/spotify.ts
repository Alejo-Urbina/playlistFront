// Tu backend devuelve { generos: string[] } (o {genres: string[]} si lo cambiaste)
// Lo soportamos de forma defensiva:
export interface GenresResponse {
  generos?: string[];
  genres?: string[];
}

export function takeGenres(r: GenresResponse): string[] {
  return r.generos ?? r.genres ?? [];
}
