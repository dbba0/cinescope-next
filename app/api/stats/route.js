import movies, { genres } from "@/data/movies";
import { applyMiddleware } from "@/lib/middleware";
import { NextResponse } from "next/server";

export async function GET(request) {
  const middlewareError = applyMiddleware(request);
  if (middlewareError) return middlewareError;

  try {
    const avgRating = movies.reduce((s, m) => s + m.rating, 0) / movies.length;
    const avgPrice = movies.reduce((s, m) => s + m.price, 0) / movies.length;

    const byGenre = genres.map((genre) => {
      const genreMovies = movies.filter((m) => m.genre === genre);
      return {
        genre,
        count: genreMovies.length,
        avgRating: parseFloat(
          (genreMovies.reduce((s, m) => s + m.rating, 0) / genreMovies.length).toFixed(2)
        ),
      };
    });

    const stats = {
      totalFilms: movies.length,
      availableFilms: movies.filter((m) => m.available).length,
      newFilms: movies.filter((m) => m.isNew).length,
      totalGenres: genres.length,
      averageRating: parseFloat(avgRating.toFixed(2)),
      averagePrice: parseFloat(avgPrice.toFixed(2)),
      topRated: movies.reduce((best, m) => (m.rating > best.rating ? m : best)).title,
      cheapest: movies.reduce((best, m) => (m.price < best.price ? m : best)).title,
      byGenre,
    };

    return NextResponse.json({ success: true, stats }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Erreur serveur interne" },
      { status: 500 }
    );
  }
}
