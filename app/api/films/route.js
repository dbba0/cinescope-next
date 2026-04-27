import movies from "@/data/movies";
import { applyMiddleware } from "@/lib/middleware";
import { NextResponse } from "next/server";

export async function GET(request) {
  // Application du middleware (log + validation méthode)
  const middlewareError = applyMiddleware(request);
  if (middlewareError) return middlewareError;

  try {
    const { searchParams } = new URL(request.url);

    let result = [...movies];

    // Filtres optionnels via query params
    const genre = searchParams.get("genre");
    const available = searchParams.get("available");
    const isNew = searchParams.get("isNew");
    const minRating = searchParams.get("minRating");

    if (genre) {
      result = result.filter(
        (m) => m.genre.toLowerCase() === genre.toLowerCase()
      );
    }

    if (available !== null && available !== undefined && available !== "") {
      result = result.filter((m) => m.available === (available === "true"));
    }

    if (isNew !== null && isNew !== undefined && isNew !== "") {
      result = result.filter((m) => m.isNew === (isNew === "true"));
    }

    if (minRating) {
      const min = parseFloat(minRating);
      if (!isNaN(min)) {
        result = result.filter((m) => m.rating >= min);
      }
    }

    return NextResponse.json(
      {
        success: true,
        count: result.length,
        films: result,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Erreur serveur interne" },
      { status: 500 }
    );
  }
}
