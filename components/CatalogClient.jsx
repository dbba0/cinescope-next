"use client";

import { useState, useMemo } from "react";
import Filters from "./Filters";
import MovieList from "./MovieList";
import styles from "./CatalogClient.module.css";

const DEFAULT_FILTERS = {
  search: "",
  genre: "",
  isNew: "",
  available: "",
  minRating: 0,
  sortBy: "title",
};

export default function CatalogClient({ movies, genres }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    let result = [...movies];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter((m) => m.title.toLowerCase().includes(q));
    }

    if (filters.genre) {
      result = result.filter((m) => m.genre === filters.genre);
    }

    if (filters.isNew !== "") {
      const val = filters.isNew === "true";
      result = result.filter((m) => m.isNew === val);
    }

    if (filters.available !== "") {
      const val = filters.available === "true";
      result = result.filter((m) => m.available === val);
    }

    if (filters.minRating > 0) {
      result = result.filter((m) => m.rating >= filters.minRating);
    }

    switch (filters.sortBy) {
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "year":
        result.sort((a, b) => b.year - a.year);
        break;
      default:
        result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [movies, filters]);

  return (
    <div className={styles.layout}>
      <Filters filters={filters} genres={genres} onChange={setFilters} />
      <div className={styles.results}>
        <p className={styles.count}>
          {filtered.length} film{filtered.length !== 1 ? "s" : ""} trouvé{filtered.length !== 1 ? "s" : ""}
        </p>
        <MovieList movies={filtered} />
      </div>
    </div>
  );
}
