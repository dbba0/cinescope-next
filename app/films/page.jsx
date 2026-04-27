import CatalogClient from "@/components/CatalogClient";
import movies, { genres } from "@/data/movies";
import styles from "./page.module.css";

// Rendu statique
export const dynamic = "force-static";

export const metadata = {
  title: "Catalogue — CinéScope Next",
  description: "Parcourez notre catalogue complet de films.",
};

export default function FilmsPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>◈ {movies.length} films disponibles</p>
        <h1 className="section-title">Catalogue</h1>
      </header>

      {/* CatalogClient gère les filtres côté client (hooks, états React) */}
      <CatalogClient movies={movies} genres={genres} />
    </div>
  );
}
