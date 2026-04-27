import Link from "next/link";
import movies, { genres } from "@/data/movies";
import styles from "./page.module.css";

export const dynamic = "force-static";

export const metadata = {
  title: "Genres — CinéScope Next",
};

const GENRE_ICONS = {
  "Science-Fiction": "SF",
  "Action": "AK",
  "Drame": "DR",
  "Thriller": "TH",
  "Comédie": "CO",
};

export default function GenresPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>◈ {genres.length} genres</p>
        <h1 className="section-title">Genres</h1>
      </header>

      <div className={styles.grid}>
        {genres.map((genre) => {
          const count = movies.filter((m) => m.genre === genre).length;
          const top = movies
            .filter((m) => m.genre === genre)
            .sort((a, b) => b.rating - a.rating)[0];

          return (
            <Link
              key={genre}
              href={`/genres/${encodeURIComponent(genre)}`}
              className={styles.card}
            >
              <span className={styles.icon}>{GENRE_ICONS[genre] || "🎬"}</span>
              <h2 className={styles.name}>{genre}</h2>
              <p className={styles.count}>{count} film{count > 1 ? "s" : ""}</p>
              {top && (
                <p className={styles.top}>
                  Meilleur : <em>{top.title}</em> ★{top.rating}
                </p>
              )}
              <span className={styles.arrow}>→</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
