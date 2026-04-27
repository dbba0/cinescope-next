const TMDB_API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

/**
 * Retourne les plateformes de streaming disponibles au Canada pour un film.
 * @param {number} tmdbId
 * @returns {{ flatrate?, free?, rent?, buy? } | null}
 */
export async function getWatchProviders(tmdbId) {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/${tmdbId}/watch/providers?api_key=${TMDB_API_KEY}`
    );
    if (!res.ok) throw new Error(`TMDB watch/providers HTTP ${res.status}`);
    const data = await res.json();
    const ca = data?.results?.CA ?? null;
    if (!ca) return null;
    const { flatrate, free, rent, buy } = ca;
    return { flatrate, free, rent, buy };
  } catch (err) {
    console.error(`[tmdb] getWatchProviders(${tmdbId}):`, err.message);
    return null;
  }
}

/**
 * Retourne le premier trailer YouTube officiel d'un film.
 * @param {number} tmdbId
 * @returns {object | null}
 */
export async function getMovieVideos(tmdbId) {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/${tmdbId}/videos?api_key=${TMDB_API_KEY}`
    );
    if (!res.ok) throw new Error(`TMDB videos HTTP ${res.status}`);
    const data = await res.json();
    const trailer =
      data?.results?.find(
        (v) => v.type === "Trailer" && v.site === "YouTube" && v.official
      ) ??
      data?.results?.find(
        (v) => v.type === "Trailer" && v.site === "YouTube"
      ) ??
      null;
    return trailer;
  } catch (err) {
    console.error(`[tmdb] getMovieVideos(${tmdbId}):`, err.message);
    return null;
  }
}

/**
 * Retourne les 4 premiers films similaires.
 * @param {number} tmdbId
 * @returns {Array<{ id, title, vote_average, poster_path }>}
 */
export async function getSimilarMovies(tmdbId) {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/${tmdbId}/similar?api_key=${TMDB_API_KEY}`
    );
    if (!res.ok) throw new Error(`TMDB similar HTTP ${res.status}`);
    const data = await res.json();
    return (data?.results ?? [])
      .slice(0, 4)
      .map(({ id, title, vote_average, poster_path }) => ({
        id,
        title,
        vote_average,
        poster_path,
      }));
  } catch (err) {
    console.error(`[tmdb] getSimilarMovies(${tmdbId}):`, err.message);
    return [];
  }
}
