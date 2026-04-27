import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.brand}>
          <span className={styles.icon}>◈</span> CinéScope Next
        </p>
        <p className={styles.copy}>
          © {new Date().getFullYear()} — Projet final React / Next.js
        </p>
      </div>
    </footer>
  );
}
