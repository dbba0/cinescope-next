import Link from "next/link";
import movies, { genres } from "@/data/movies";
import styles from "./page.module.css";

export const dynamic = "force-static";

export const metadata = {
  title: "Statistiques — CinéScope Next",
};

export default function StatsPage() {
  const avgRating = (movies.reduce((s, m) => s + m.rating, 0) / movies.length).toFixed(2);
  const avgPrice = (movies.reduce((s, m) => s + m.price, 0) / movies.length).toFixed(2);
  const available = movies.filter((m) => m.available).length;
  const newest = movies.filter((m) => m.isNew).length;
  const topRated = [...movies].sort((a, b) => b.rating - a.rating)[0];
  const cheapest = [...movies].sort((a, b) => a.price - b.price)[0];

  const byGenre = genres.map((g) => ({
    genre: g,
    count: movies.filter((m) => m.genre === g).length,
  })).sort((a, b) => b.count - a.count);

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>◈ Données du catalogue</p>
        <h1 className="section-title">Statistiques</h1>
        <p className={styles.note}>
          Ces données sont générées statiquement depuis le tableau de données local.
        </p>
      </header>

      <div className={styles.kpiGrid}>
        {[
          { label: "Films au total", value: movies.length },
          { label: "Note moyenne", value: `★ ${avgRating}` },
          { label: "Prix moyen", value: `${avgPrice} $` },
          { label: "Films disponibles", value: `${available} / ${movies.length}` },
          { label: "Nouveautés", value: newest },
          { label: "Genres", value: genres.length },
        ].map((kpi) => (
          <div key={kpi.label} className={styles.kpi}>
            <span className={styles.kpiValue}>{kpi.value}</span>
            <span className={styles.kpiLabel}>{kpi.label}</span>
          </div>
        ))}
      </div>

      <div className={styles.row}>
        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Films par genre</h2>
          <div className={styles.barChart}>
            {byGenre.map((item) => (
              <div key={item.genre} className={styles.barRow}>
                <Link href={`/genres/${encodeURIComponent(item.genre)}`} className={styles.barLabel}>
                  {item.genre}
                </Link>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${(item.count / movies.length) * 100}%` }}
                  />
                </div>
                <span className={styles.barCount}>{item.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.block}>
          <h2 className={styles.blockTitle}>Highlights</h2>
          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <p className={styles.highlightLabel}>Mieux noté</p>
              <Link href={`/films/${topRated.id}`} className={styles.highlightValue}>
                {topRated.title} — ★ {topRated.rating}
              </Link>
            </div>
            <div className={styles.highlight}>
              <p className={styles.highlightLabel}>Prix le plus bas</p>
              <Link href={`/films/${cheapest.id}`} className={styles.highlightValue}>
                {cheapest.title} — {cheapest.price.toFixed(2)} $
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
