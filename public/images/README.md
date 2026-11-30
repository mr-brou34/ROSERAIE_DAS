# Visuels du site

Tous les médias affichés par le site sont servis depuis ce dossier, en statique. Aucune image
n'est générée ni chargée depuis un service externe.

| Dossier | Fichiers | Usage |
|---|---|---|
| `bouquets/` | 23 | Catalogue des bouquets, une photo par pièce |
| `boutique/` | 5 | Réalisations et ambiance de l'atelier |
| `evenements/` | 31 | Portfolio événementiel, réparti en séries |
| `slide-flowers/` | 7 | Planches sources du hero d'accueil |
| `hero-cutouts/` | 4 | Bouquets détourés (WebP transparent) du hero, générés par `scripts/make-hero-cutouts.mjs` |
| `preloader/` | 7 | Séquences du preloader floral |
| `maison/` | 1 | Portrait de la maison |
| `logo/` | 1 | Logo ROSERAIE DAS |

Les fichiers sont référencés dans `src/lib/constants.ts` (catalogue, séries événementielles,
hero) et dans les composants de `src/components/`.

Les dossiers d'origine des photographies (exports bruts, animations et archives de recherche)
restent en local à la racine du projet et ne sont pas versionnés, voir `.gitignore`.
