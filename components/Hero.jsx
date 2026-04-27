import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.grain} />
        <div className={styles.gradient} />
      </div>

      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>◈ Votre cinémathèque en ligne</p>
        <h1 className={styles.title}>
          Explorez le<br />
          <span className={styles.accent}>Septième Art</span>
        </h1>
        <p className={styles.subtitle}>
          Plus de 12 films à découvrir. Filtrez par genre, note, disponibilité —
          et plongez dans chaque univers.
        </p>
        <div className={styles.actions}>
          <Link href="/films" className={styles.btnPrimary}>
            Voir le catalogue
          </Link>
          <Link href="/top" className={styles.btnSecondary}>
            Top films du jour
          </Link>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>12</span>
            <span className={styles.statLabel}>Films</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>6</span>
            <span className={styles.statLabel}>Genres</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>4</span>
            <span className={styles.statLabel}>Nouveautés</span>
          </div>
        </div>
      </div>

      <div className={styles.scroll}>
        <span>↓</span>
      </div>
    </section>
  );
}
