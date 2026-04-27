import { notFound } from "next/navigation";
import Link from "next/link";
import movies from "@/data/movies";
import styles from "./page.module.css";
import PosterImage from "@/components/PosterImage";
import { getWatchProviders, getMovieVideos } from "@/lib/tmdb";
import { getMovieRatings } from "@/lib/omdb";

export const revalidate = 3600;

export async function generateStaticParams() {
  return movies.map((m) => ({ id: String(m.id) }));
}

export async function generateMetadata({ params }) {
  const movie = movies.find((m) => m.id === parseInt(params.id));
  if (!movie) return { title: "Film introuvable" };
  return {
    title: `${movie.title} — CinéScope Next`,
    description: movie.description,
  };
}

export default async function FilmDetailPage({ params }) {
  const movie = movies.find((m) => m.id === parseInt(params.id));

  if (!movie) {
    notFound();
  }

  const {
    title, genre, year, director, description,
    rating, price, available, isNew, duration, cast, image,
    tmdbId, imdbId,
  } = movie;

  const [providers, trailer, ratings] = await Promise.all([
    getWatchProviders(tmdbId),
    getMovieVideos(tmdbId),
    getMovieRatings(imdbId),
  ]);

  return (
    <div className={`container ${styles.page}`}>
      <Link href="/films" className={styles.back}>
        ← Retour au catalogue
      </Link>

      <div className={styles.layout}>
        {/* Poster */}
        <PosterImage
          src={`/images/${image.split("/").pop()}`}
          title={title}
          className={styles.poster}
          initialClassName={styles.posterInitial}
        >
          {isNew && <span className={`badge badge-new ${styles.badgePos}`}>Nouveau</span>}
        </PosterImage>

        {/* Infos */}
        <div className={styles.info}>
          <p className={styles.genre}>{genre}</p>
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.meta}>{director} · {year} · {duration}</p>

          <div className={styles.ratingRow}>
            <span className={styles.rating}>★ {rating.toFixed(1)}</span>
            <span className={`badge ${available ? "badge-available" : "badge-unavailable"}`}>
              {available ? "Disponible" : "Indisponible"}
            </span>
          </div>

          <p className={styles.description}>{description}</p>

          <div className={styles.castBlock}>
            <p className={styles.castLabel}>Distribution</p>
            <div className={styles.castList}>
              {cast.map((actor) => (
                <span key={actor} className={styles.actor}>{actor}</span>
              ))}
            </div>
          </div>

          <div className={styles.priceRow}>
            <span className={styles.price}>{price.toFixed(2)} $</span>
            <button
              className={styles.btn}
              disabled={!available}
              aria-disabled={!available}
            >
              {available ? "Louer ce film" : "Indisponible"}
            </button>
          </div>
        </div>
      </div>

      {/* ── SCORES CRITIQUES ── */}
      {ratings && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Scores critiques</h2>
          <div className={styles.scoresGrid}>
            {ratings.rottenTomatoes && (
              <div className={styles.scoreCard}>
                <span className={styles.scoreSource}>🍅 Rotten Tomatoes</span>
                <span
                  className={styles.scoreValue}
                  style={{
                    color: parseInt(ratings.rottenTomatoes) >= 60
                      ? "var(--color-success, #4caf50)"
                      : "var(--color-danger, #e53935)",
                  }}
                >
                  {ratings.rottenTomatoes}
                </span>
              </div>
            )}
            {ratings.metacritic && (
              <div className={styles.scoreCard}>
                <span className={styles.scoreSource}>🎬 Metacritic</span>
                <span
                  className={styles.scoreValue}
                  style={{
                    color: parseInt(ratings.metacritic) >= 60
                      ? "var(--color-success, #4caf50)"
                      : "var(--color-danger, #e53935)",
                  }}
                >
                  {ratings.metacritic}
                </span>
              </div>
            )}
            {ratings.imdbRating && (
              <div className={styles.scoreCard}>
                <span className={styles.scoreSource}>⭐ IMDb</span>
                <span className={styles.scoreValue}>{ratings.imdbRating}/10</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── BANDE-ANNONCE ── */}
      {trailer && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Bande-annonce</h2>
          <div className={styles.trailerWrapper}>
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title={trailer.name ?? `Bande-annonce — ${title}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className={styles.trailer}
            />
          </div>
        </section>
      )}

      {/* ── OÙ REGARDER ── */}
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Où regarder au Canada</h2>

        {providers && (providers.flatrate || providers.free || providers.rent || providers.buy) ? (
          <div className={styles.providersBlock}>
            <ProviderGroup label="Inclus dans l'abonnement" items={providers.flatrate} />
            <ProviderGroup label="Gratuit" items={providers.free} isFree />
            <ProviderGroup label="À louer" items={providers.rent} />
          </div>
        ) : (
          <p className={styles.noProviders}>Non disponible en streaming au Canada</p>
        )}
      </section>

      {/* ── FILMS SIMILAIRES ── */}
      <section className={styles.similar}>
        <h2 className={styles.similarTitle}>Du même genre</h2>
        <div className={styles.similarGrid}>
          {movies
            .filter((m) => m.genre === genre && m.id !== movie.id)
            .slice(0, 3)
            .map((m) => (
              <Link key={m.id} href={`/films/${m.id}`} className={styles.similarCard}>
                <span className={styles.similarName}>{m.title}</span>
                <span className={styles.similarRating}>★ {m.rating}</span>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}

/* ── Composant interne ── */
function ProviderGroup({ label, items, isFree = false }) {
  if (!items?.length) return null;
  return (
    <div className={styles.providerGroup}>
      <p className={styles.providerLabel}>{label}</p>
      <div className={styles.providerList}>
        {items.map((p) => (
          <div key={p.provider_id} className={styles.provider}>
            <img
              src={`https://image.tmdb.org/t/p/original${p.logo_path}`}
              alt={p.provider_name}
              className={styles.providerLogo}
            />
            <span className={styles.providerName}>{p.provider_name}</span>
            {isFree && <span className={styles.freeBadge}>GRATUIT</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
