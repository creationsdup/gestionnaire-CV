# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## Commandes

```bash
npm run dev        # Démarre Vite sur http://localhost:5173
npm run build      # tsc puis vite build (sortie dans dist/)
npm run lint       # ESLint strict (0 warning autorisé)
npm run preview    # Prévisualise le build de prod
```

Il n'y a pas encore de suite de tests (Vitest prévu, non installé).

---

## État actuel du projet

Le scaffold Vite+React+TS est en place. La migration depuis le prototype HTML/JSX est en cours :

| Fichier / dossier | État |
|---|---|
| `src/components/layout/` | Implémenté (AppShell, Sidebar) |
| `src/components/ui/Icon.tsx` | Implémenté |
| `src/pages/DashboardPage.tsx` | Implémenté avec données mock |
| `src/pages/PlaceholderPage.tsx` | Utilisé pour toutes les autres routes |
| `src/store/uiStore.ts` | Implémenté (palette + lang persistés) |
| `src/lib/supabase.ts` | Client initialisé, aucun hook encore |
| `src/data/mock.ts` | Données statiques temporaires (types + constantes) |
| `src/hooks/` | Dossier non créé — aucun hook Supabase existant |
| `src/components/applications/`, `resume/`, etc. | Non créés |

**Référence d'implémentation** : le prototype complet est dans les fichiers JSX à la racine (`dashboard.jsx`, `cv.jsx`, `screens.jsx`, `calendar.jsx`, `sidebar.jsx`, `data.jsx`, `icons.jsx`, `styles.css`). Lire ces fichiers avant d'implémenter une fonctionnalité pour reproduire fidèlement le comportement et le design.

---

## Architecture

### Routing (`src/App.tsx`)

React Router v6. Toutes les routes sont enveloppées dans `<AppShell>` (layout sidebar + `<Outlet>`). Les routes non implémentées utilisent `<PlaceholderPage>`.

### Theming (CSS variables + Tailwind)

Le système de thème repose sur des variables CSS définies dans `src/index.css`, commutées via `data-palette` sur `<html>` (4 valeurs : `cream`, `sage`, `rose`, `denim`). `tailwind.config.ts` mappe toutes les couleurs Tailwind sur ces variables (`bg`, `ink`, `accent`, `line`, etc.), donc les classes Tailwind suivent automatiquement la palette active.

`uiStore` applique `data-palette` et `lang` au DOM à l'initialisation et à chaque changement. Seules ces deux valeurs sont persistées en localStorage (les états éphémères comme les modales ne le sont pas).

### Import alias

`@/` est un alias vers `src/`. À utiliser dans tous les imports.

### Données

`src/data/mock.ts` contient les types TypeScript (`Application`, `Experience`, etc.) et les données statiques du prototype. Quand on connecte Supabase, les hooks custom dans `src/hooks/` remplaceront les imports directs depuis `mock.ts` — ne pas appeler Supabase directement dans les composants.

### State management

- **Zustand** (`src/store/uiStore.ts`) : état UI global (palette, langue, sidebar)
- **TanStack Query** (installé, non utilisé) : sera utilisé pour tout le CRUD Supabase via hooks custom
- Ne pas faire de prop drilling au-delà de 2 niveaux — utiliser Zustand ou Context

---

## Conventions

- TypeScript strict — jamais de `any`
- Props avec `interface`, pas `type`
- Classes conditionnelles avec `cn()` (`src/lib/utils.ts`)
- Commentaires uniquement quand le WHY n'est pas évident — préfixe `// WHY:`
- Migrations SQL dans `supabase/migrations/`
- RLS activé sur toutes les tables Supabase — jamais de bypass
- Commits conventionnels : `feat:`, `fix:`, `refactor:`, `docs:`, `chore:`

---

## Vision produit

Plateforme SaaS de **gestion de candidatures et construction de CV dynamique** : suivi Kanban des candidatures (statuts, relances, timeline), CV Builder avec sélection d'expériences par pertinence, bibliothèque d'expériences réutilisables, calendrier d'entretiens.

**Stack cible** : React 18 + TypeScript + Vite · Tailwind CSS + Framer Motion · React Router v6 · Zustand + TanStack Query · Supabase (Auth + PostgreSQL + Storage) · @dnd-kit (Kanban) · @react-pdf/renderer (export PDF) · Vercel (deploy)

**Variables d'env requises** (`.env.local`) :
```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```
