import Hero from "@/components/Hero";
import MovieCard from "@/components/MovieCard";
import Link from "next/link";
import movies from "@/data/movies";
import styles from "./page.module.css";

// Génération statique
export const dynamic = "force-static";

export default function HomePage() {
  // Films vedettes : les 3 mieux notés
  const featured = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <>
      <Hero />

      {/* Section films vedettes */}
      <section className={`container ${styles.featured}`}>
        <div className={styles.sectionHeader}>
          <h2 className="section-title">Films Vedettes</h2>
          <Link href="/films" className={styles.seeAll}>
            Voir tout →
          </Link>
        </div>
        <div className={styles.grid}>
          {featured.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Section genres */}
      <section className={`container ${styles.genresSection}`}>
        <h2 className="section-title">Explorer par genre</h2>
        <div className={styles.genreGrid}>
          {[
            { name: "Science-Fiction", icon: "SF" },
            { name: "Action", icon: "AK" },
            { name: "Drame", icon: "DR" },
            { name: "Thriller", icon: "TH" },
            { name: "Comédie", icon: "CO" },
          ].map((g) => (
            <Link
              key={g.name}
              href={`/genres/${encodeURIComponent(g.name)}`}
              className={styles.genreCard}
            >
              <span className={styles.genreIcon}>{g.icon}</span>
              <span className={styles.genreName}>{g.name}</span>
              <span className={styles.genreCount}>
                {movies.filter((m) => m.genre === g.name).length} films
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
