/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration pour l'exportation statique
  // Note : l'export statique complet est incompatible avec les routes SSR (force-dynamic)
  // et les routes d'API. Pour exporter, utiliser la commande : next build
  // Pour un export statique pur (sans SSR ni API), utiliser : output: 'export'
  // mais les pages SSR et API doivent alors être retirées ou converties.

  // Pour ce projet académique, nous laissons la configuration standard
  // qui supporte à la fois SSR, routes d'API et génération statique.
  
  images: {
    // Utilisation d'un loader non optimisé pour compatibilité avec l'export statique
    // En production réelle, on utiliserait un service d'images (Cloudinary, etc.)
    unoptimized: true,
  },
};

module.exports = nextConfig;
