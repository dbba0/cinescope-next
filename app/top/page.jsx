// Cette page est rendue côté serveur à chaque requête (SSR)
// Elle simule un contenu "du jour" qui change selon la date du serveur

import Link from "next/link";
import movies from "@/data/movies";
import MovieCard from "@/components/MovieCard";
import styles from "./page.module.css";

// Force le rendu serveur
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Top Films du Jour — CinéScope Next",
};

function getTopMoviesOfTheDay() {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();

  // Algorithme déterministe basé sur la date du serveur
  const shuffled = [...movies].sort((a, b) => {
    const hashA = (a.id * seed) % 997;
    const hashB = (b.id * seed) % 997;
    return hashA - hashB;
  });

  return shuffled.slice(0, 5);
}

export default function TopFilmsPage() {
  // Données calculées côté serveur — chaque requête obtient le résultat du jour
  const topMovies = getTopMoviesOfTheDay();
  const date = new Date().toLocaleDateString("fr-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const renderedAt = new Date().toLocaleTimeString("fr-CA");

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>◈ Rendu serveur · Mis à jour à {renderedAt}</p>
        <h1 className="section-title">
          Top Films<br />
          <span className={styles.subtitle}>du Jour</span>
        </h1>
        <p className={styles.date}>{date}</p>
        <p className={styles.hint}>
          Cette page est rendue côté serveur à chaque requête. La sélection change quotidiennement.
        </p>
      </header>

      <div className={styles.grid}>
        {topMovies.map((movie, index) => (
          <div key={movie.id} className={styles.ranked}>
            <span className={styles.rank}>#{index + 1}</span>
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>


    </div>
  );
}
