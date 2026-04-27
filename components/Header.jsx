import Link from "next/link";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span className={styles.logoText}>CinéScope</span>
          <span className={styles.logoSub}>Next</span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>
            Accueil
          </Link>
          <Link href="/films" className={styles.navLink}>
            Catalogue
          </Link>
          <Link href="/genres" className={styles.navLink}>
            Genres
          </Link>
          <Link href="/top" className={styles.navLink}>
            Top Films
          </Link>
          <Link href="/stats" className={styles.navLink}>
            Stats
          </Link>
        </nav>
      </div>
    </header>
  );
}
