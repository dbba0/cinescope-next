import Link from "next/link";
import styles from "./MovieCard.module.css";
import PosterImage from "./PosterImage";

export default function MovieCard({ movie }) {
  const { id, title, genre, rating, price, available, isNew, year, director, image } = movie;

  return (
    <article className={styles.card}>
      <PosterImage
        src={`/images/${image.split("/").pop()}`}
        title={title}
        className={styles.poster}
        initialClassName={styles.posterInitial}
      >
        <div className={styles.posterOverlay} />
        {isNew && <span className={`badge badge-new ${styles.badgeNew}`}>Nouveau</span>}
        <div className={styles.ratingBadge}>★ {rating.toFixed(1)}</div>
      </PosterImage>

      <div className={styles.body}>
        <p className={styles.genre}>{genre}</p>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.meta}>{director} · {year}</p>

        <div className={styles.footer}>
          <div className={styles.info}>
            <span className={styles.price}>{price.toFixed(2)} $</span>
            <span className={`badge ${available ? "badge-available" : "badge-unavailable"}`}>
              {available ? "Disponible" : "Indisponible"}
            </span>
          </div>
          <Link href={`/films/${id}`} className={styles.btn}>
            Détails →
          </Link>
        </div>
      </div>
    </article>
  );
}
