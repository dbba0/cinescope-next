import movies from "@/data/movies";
import { applyMiddleware, validateId } from "@/lib/middleware";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  // Application du middleware
  const middlewareError = applyMiddleware(request);
  if (middlewareError) return middlewareError;

  // Validation de l'identifiant (middleware de validation)
  const validation = validateId(params.id);
  if (!validation.valid) {
    return NextResponse.json(
      { success: false, error: validation.error },
      { status: 400 }
    );
  }

  const movie = movies.find((m) => m.id === validation.id);

  if (!movie) {
    return NextResponse.json(
      {
        success: false,
        error: `Film introuvable avec l'identifiant ${validation.id}`,
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { success: true, film: movie },
    { status: 200 }
  );
}
