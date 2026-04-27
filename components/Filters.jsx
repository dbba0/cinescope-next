"use client";

import styles from "./Filters.module.css";

export default function Filters({ filters, genres, onChange }) {
  function handleChange(field, value) {
    onChange({ ...filters, [field]: value });
  }

  function handleReset() {
    onChange({
      search: "",
      genre: "",
      isNew: "",
      available: "",
      minRating: 0,
      sortBy: "title",
    });
  }

  return (
    <aside className={styles.filters}>
      <div className={styles.header}>
        <h2 className={styles.title}>Filtres</h2>
        <button className={styles.reset} onClick={handleReset}>
          Réinitialiser
        </button>
      </div>

      {/* Recherche par titre */}
      <div className={styles.group}>
        <label className={styles.label}>Recherche</label>
        <input
          type="text"
          className={styles.input}
          placeholder="Titre du film..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
        />
      </div>

      {/* Genre */}
      <div className={styles.group}>
        <label className={styles.label}>Genre</label>
        <select
          className={styles.select}
          value={filters.genre}
          onChange={(e) => handleChange("genre", e.target.value)}
        >
          <option value="">Tous les genres</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      {/* Nouveauté */}
      <div className={styles.group}>
        <label className={styles.label}>Nouveauté</label>
        <div className={styles.radioGroup}>
          {[
            { value: "", label: "Tous" },
            { value: "true", label: "Nouveau" },
            { value: "false", label: "Classique" },
          ].map((opt) => (
            <label key={opt.value} className={styles.radio}>
              <input
                type="radio"
                name="isNew"
                value={opt.value}
                checked={filters.isNew === opt.value}
                onChange={(e) => handleChange("isNew", e.target.value)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Disponibilité */}
      <div className={styles.group}>
        <label className={styles.label}>Disponibilité</label>
        <div className={styles.radioGroup}>
          {[
            { value: "", label: "Tous" },
            { value: "true", label: "Disponible" },
            { value: "false", label: "Indisponible" },
          ].map((opt) => (
            <label key={opt.value} className={styles.radio}>
              <input
                type="radio"
                name="available"
                value={opt.value}
                checked={filters.available === opt.value}
                onChange={(e) => handleChange("available", e.target.value)}
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Note minimale */}
      <div className={styles.group}>
        <label className={styles.label}>
          Note minimale : <strong>{filters.minRating > 0 ? `★ ${filters.minRating}` : "Toutes"}</strong>
        </label>
        <input
          type="range"
          min={0}
          max={9}
          step={0.5}
          value={filters.minRating}
          onChange={(e) => handleChange("minRating", parseFloat(e.target.value))}
          className={styles.range}
        />
        <div className={styles.rangeLabels}>
          <span>0</span>
          <span>9</span>
        </div>
      </div>

      {/* Tri */}
      <div className={styles.group}>
        <label className={styles.label}>Trier par</label>
        <select
          className={styles.select}
          value={filters.sortBy}
          onChange={(e) => handleChange("sortBy", e.target.value)}
        >
          <option value="title">Titre (A → Z)</option>
          <option value="rating">Note (haute → basse)</option>
          <option value="price_asc">Prix (bas → haut)</option>
          <option value="price_desc">Prix (haut → bas)</option>
          <option value="year">Année (récente → ancienne)</option>
        </select>
      </div>
    </aside>
  );
}
