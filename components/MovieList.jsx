import MovieCard from "./MovieCard";
import styles from "./MovieList.module.css";

export default function MovieList({ movies }) {
  if (movies.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.emptyIcon}>◈</span>
        <p className={styles.emptyText}>Aucun film ne correspond à vos critères.</p>
        <p className={styles.emptyHint}>Essayez de modifier vos filtres.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
