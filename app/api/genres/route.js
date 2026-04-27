import movies, { genres } from "@/data/movies";
import { applyMiddleware } from "@/lib/middleware";
import { NextResponse } from "next/server";

export async function GET(request) {
  const middlewareError = applyMiddleware(request);
  if (middlewareError) return middlewareError;

  try {
    const result = genres.map((genre) => {
      const genreMovies = movies.filter((m) => m.genre === genre);
      const topMovie = [...genreMovies].sort((a, b) => b.rating - a.rating)[0];
      return {
        genre,
        count: genreMovies.length,
        topFilm: topMovie ? { id: topMovie.id, title: topMovie.title, rating: topMovie.rating } : null,
      };
    });

    return NextResponse.json(
      { success: true, count: result.length, genres: result },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Erreur serveur interne" },
      { status: 500 }
    );
  }
}
