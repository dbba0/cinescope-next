const OMDB_API_KEY = process.env.OMDB_API_KEY;

/**
 * Retourne les scores critiques d'un film depuis OMDB.
 * @param {string} imdbId  ex: "tt1375666"
 * @returns {{ rottenTomatoes: string|null, metacritic: string|null, imdbRating: string|null } | null}
 */
export async function getMovieRatings(imdbId) {
  if (!OMDB_API_KEY) {
    console.error("[omdb] OMDB_API_KEY non configurée.");
    return null;
  }

  try {
    const res = await fetch(
      `http://www.omdbapi.com/?i=${imdbId}&apikey=${OMDB_API_KEY}`
    );
    if (!res.ok) throw new Error(`OMDB HTTP ${res.status}`);

    const data = await res.json();
    if (data.Response === "False") {
      throw new Error(`OMDB erreur : ${data.Error}`);
    }

    const ratings = data.Ratings ?? [];

    const find = (source) =>
      ratings.find((r) => r.Source === source)?.Value ?? null;

    return {
      rottenTomatoes: find("Rotten Tomatoes"),
      metacritic: find("Metacritic"),
      imdbRating: data.imdbRating !== "N/A" ? data.imdbRating : null,
    };
  } catch (err) {
    console.error(`[omdb] getMovieRatings(${imdbId}):`, err.message);
    return null;
  }
}
