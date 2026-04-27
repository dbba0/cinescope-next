# CinéScope Next

> Plateforme de catalogue de films développée avec React et Next.js.

---

## Description

CinéScope Next est une application web complète permettant de consulter, filtrer et explorer un catalogue de films. Elle démontre l'utilisation des principales fonctionnalités de Next.js (App Router) : génération statique, rendu serveur, routes dynamiques, routes d'API et middleware.

---

## Installation

```bash
# Cloner ou décompresser le projet
cd cinescope-next

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

L'application sera disponible à l'adresse : **http://localhost:3000**

---

## Commandes

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement (hot reload) |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run lint` | Vérification ESLint |

---

## Structure du projet

```
cinescope-next/
├── app/
│   ├── layout.jsx              # Layout global (Header + Footer)
│   ├── page.jsx                # Page d'accueil (statique)
│   ├── page.module.css
│   ├── films/
│   │   ├── page.jsx            # Catalogue (statique + filtres client)
│   │   ├── page.module.css
│   │   └── [id]/
│   │       ├── page.jsx        # Fiche film (routes statiques dynamiques)
│   │       └── page.module.css
│   ├── genres/
│   │   ├── page.jsx            # Liste des genres (statique)
│   │   ├── page.module.css
│   │   └── [genre]/
│   │       ├── page.jsx        # Films par genre (route dynamique statique)
│   │       └── page.module.css
│   ├── top/
│   │   ├── page.jsx            # Top films du jour (SSR)
│   │   └── page.module.css
│   ├── stats/
│   │   ├── page.jsx            # Statistiques (statique)
│   │   └── page.module.css
│   └── api/
│       ├── films/
│       │   ├── route.js        # GET /api/films
│       │   └── [id]/
│       │       └── route.js    # GET /api/films/:id
│       ├── genres/
│       │   └── route.js        # GET /api/genres
│       └── stats/
│           └── route.js        # GET /api/stats
├── components/
│   ├── Header.jsx / .module.css
│   ├── Footer.jsx / .module.css
│   ├── Hero.jsx / .module.css
│   ├── MovieCard.jsx / .module.css
│   ├── MovieList.jsx / .module.css
│   ├── Filters.jsx / .module.css
│   └── CatalogClient.jsx / .module.css
├── data/
│   └── movies.js               # Tableau de 12 films + genres
├── lib/
│   ├── middleware.js           # Middleware réutilisable pour les API
│   ├── tmdb.js                 # Client TMDB (providers, trailer, similarités)
│   └── omdb.js                 # Client OMDB (scores critiques)
├── public/
│   └── images/                 # Posters téléchargés (12 films)
├── scripts/
│   └── download-images.js      # Script de téléchargement des posters TMDB
├── styles/
│   └── globals.css
├── .env.local                  # Variables d'environnement (non versionné)
├── .env.example                # Modèle de variables (versionné)
├── next.config.js
├── vercel.json                 # Configuration de déploiement Vercel
├── jsconfig.json
└── README.md
```

---

## Fonctionnalités

- ✅ Page d'accueil avec section héro, films vedettes et navigation par genre
- ✅ Catalogue complet de 12 films avec filtres multi-critères
- ✅ Recherche par titre (état React + rendu conditionnel)
- ✅ Filtres par genre, nouveauté, disponibilité et note minimale
- ✅ Tri par titre, note, prix et année
- ✅ Fiches films détaillées avec informations complètes
- ✅ Page genres avec navigation par catégorie
- ✅ Page "Top Films du Jour" avec SSR
- ✅ Page statistiques du catalogue
- ✅ Routes d'API REST complètes (`/api/films`, `/api/films/:id`, `/api/genres`, `/api/stats`)
- ✅ Middleware de journalisation, validation et contrôle d'accès
- ✅ Réponses JSON avec codes HTTP appropriés (200, 400, 404, 405, 500)
- ✅ Images configurées pour l'exportation statique
- ✅ Intégration TMDB : plateformes de streaming (Canada), bande-annonces YouTube, films similaires
- ✅ Intégration OMDB : scores Rotten Tomatoes, Metacritic et IMDb
- ✅ ISR (revalidation toutes les heures) sur les fiches films

---

## Rendu des pages

### Pages générées statiquement (SSG)
| Page | Route | Description |
|------|-------|-------------|
| Accueil | `/` | Héro + films vedettes |
| Catalogue | `/films` | Liste complète avec filtres client |
| Fiche film | `/films/[id]` | Générée pour chaque film via `generateStaticParams` |
| Genres | `/genres` | Liste des catégories |
| Genre | `/genres/[genre]` | Films par genre via `generateStaticParams` |
| Statistiques | `/stats` | Données agrégées du catalogue |

### Pages rendues par le serveur (SSR)
| Page | Route | Justification |
|------|-------|---------------|
| Top Films du Jour | `/top` | Contenu qui change quotidiennement selon la date du serveur |

---

## Routes d'API

| Méthode | Route | Description | Paramètres optionnels |
|---------|-------|-------------|----------------------|
| GET | `/api/films` | Tous les films | `genre`, `available`, `isNew`, `minRating` |
| GET | `/api/films/:id` | Un film par ID | — |
| GET | `/api/genres` | Genres avec stats | — |
| GET | `/api/stats` | Statistiques du catalogue | — |

### Exemples de requêtes

```
GET /api/films
GET /api/films?genre=Drame
GET /api/films?available=true&minRating=8
GET /api/films/1
GET /api/films/999          → 404
GET /api/films/abc          → 400 (identifiant invalide)
GET /api/genres
GET /api/stats
```

---

## Middleware

Le middleware (`lib/middleware.js`) est appliqué à toutes les routes d'API et fournit :

1. **Journalisation** — Log de chaque requête avec méthode, URL et horodatage
2. **Validation des méthodes** — Seul `GET` est accepté (retourne 405 sinon)
3. **Validation des identifiants** — Vérifie qu'un `id` est un entier positif valide
4. **Validation des paramètres** — Vérifie la présence de paramètres requis

---

## Déploiement sur Vercel

### Prérequis

Vérifier que le build passe localement avant de déployer :

```bash
npm run build
```

### Option 1 — Vercel CLI

```bash
# Installer la CLI Vercel (une seule fois)
npm i -g vercel

# Déployer (login demandé à la première utilisation)
vercel
```

### Option 2 — Via GitHub

1. Pousser le projet sur un dépôt GitHub (`main`)
2. Se connecter sur [vercel.com](https://vercel.com) et cliquer **Add New Project**
3. Importer le dépôt GitHub
4. Vercel détecte automatiquement Next.js — cliquer **Deploy**

### Variables d'environnement

À configurer dans **Vercel Dashboard → Settings → Environment Variables** :

| Variable | Description |
|----------|-------------|
| `TMDB_API_KEY` | Clé API The Movie Database |
| `OMDB_API_KEY` | Clé API Open Movie Database |

> `NEXT_PUBLIC_SITE_URL` est optionnelle en production (Vercel injecte automatiquement `VERCEL_URL`).

---

## Exportation

### Configuration

Le fichier `next.config.js` configure :
- `images.unoptimized: true` — nécessaire pour l'exportation statique, désactive le service d'optimisation d'images de Next.js (incompatible avec `output: 'export'`)

### Contrainte

L'exportation statique complète (`output: 'export'`) est **incompatible** avec :
- Les routes d'API (`/api/*`)
- Les pages SSR (`dynamic = "force-dynamic"`)

Pour exporter uniquement les pages statiques, il faudrait retirer la page `/top` et les routes API, puis ajouter `output: 'export'` dans `next.config.js`.

La configuration actuelle est optimale pour un déploiement sur **Vercel** ou un serveur Node.js, qui supporte tous les modes de rendu.

---

## Choix techniques

- **App Router** (Next.js 14) — Moderne, supporte React Server Components
- **CSS Modules** — Styles scopés par composant, pas de conflit de classes
- **Données locales** — Tableau JavaScript dans `data/movies.js`, pas de base de données externe requise
- **Polices Google Fonts** — `Bebas Neue` (titres) + `Inter` (corps) via `next/font`
- **Images `unoptimized`** — Compatibilité export statique sans service externe
- **Composants fonctionnels** — 100% hooks, pas de classes React
- **`"use client"`** — Uniquement sur les composants nécessitant état ou événements (`Filters`, `CatalogClient`)
