// lib/middleware.js
// Middleware réutilisable pour les routes d'API Next.js

/**
 * Journalise chaque requête API avec méthode, URL et timestamp
 */
export function logRequest(req) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.url;
  console.log(`[${timestamp}] ${method} ${url}`);
}

/**
 * Valide qu'un identifiant numérique est valide
 * Retourne un objet { valid: boolean, error?: string, id?: number }
 */
export function validateId(id) {
  const parsed = parseInt(id, 10);
  if (isNaN(parsed) || parsed <= 0) {
    return { valid: false, error: "Identifiant invalide. Doit être un entier positif." };
  }
  return { valid: true, id: parsed };
}

/**
 * Vérifie qu'un paramètre requis est présent dans la requête
 * Retourne un objet { valid: boolean, error?: string }
 */
export function requireParam(value, paramName) {
  if (value === undefined || value === null || value === "") {
    return { valid: false, error: `Paramètre manquant : ${paramName}` };
  }
  return { valid: true };
}

/**
 * Applique tous les middlewares courants à une requête API
 * Retourne null si tout est ok, ou une Response d'erreur
 */
export function applyMiddleware(req) {
  // 1. Journalisation
  logRequest(req);

  // 2. Vérification de la méthode (seulement GET accepté pour les routes de lecture)
  const allowedMethods = ["GET"];
  if (!allowedMethods.includes(req.method)) {
    return Response.json(
      { error: "Méthode non autorisée", allowed: allowedMethods },
      { status: 405 }
    );
  }

  return null; // Pas d'erreur
}
