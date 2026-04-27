import { notFound } from "next/navigation";
import Link from "next/link";
import movies, { genres } from "@/data/movies";
import MovieCard from "@/components/MovieCard";
import styles from "./page.module.css";

// Génération statique des routes de genre
export async function generateStaticParams() {
  return genres.map((genre) => ({ genre: encodeURIComponent(genre) }));
}

export async function generateMetadata({ params }) {
  const genre = decodeURIComponent(params.genre);
  return { title: `${genre} — CinéScope Next` };
}

export default function GenreDetailPage({ params }) {
  const genre = decodeURIComponent(params.genre);

  if (!genres.includes(genre)) {
    notFound();
  }

  const genreMovies = movies
    .filter((m) => m.genre === genre)
    .sort((a, b) => b.rating - a.rating);

  return (
    <div className={`container ${styles.page}`}>
      <Link href="/genres" className={styles.back}>← Tous les genres</Link>

      <header className={styles.header}>
        <p className={styles.eyebrow}>Genre</p>
        <h1 className="section-title">{genre}</h1>
        <p className={styles.count}>{genreMovies.length} film{genreMovies.length > 1 ? "s" : ""}</p>
      </header>

      <div className={styles.grid}>
        {genreMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}
