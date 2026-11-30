# ROSERAIE DAS

Site vitrine de la maison florale **ROSERAIE DAS**, atelier d'art floral et de scénographie
végétale à Lomé (Togo). Le site présente les collections de bouquets, les réalisations
événementielles, la maison et le parcours de commande, dans une direction artistique éditoriale
ivoire et bordeaux.

Construit avec Next.js 15 (App Router), TypeScript et Tailwind CSS, et livré en export statique.

## Aperçu

| Page | Route | Contenu |
|---|---|---|
| Accueil | `/` | Hero en autoplay, sélection de bouquets, univers, appel à commander |
| Fleurs & Bouquets | `/fleurs-bouquets` | 23 bouquets filtrables par occasion et par gamme, prix en FCFA |
| Événementiel | `/evenementiel` | 31 photographies classées en séries (mariage, réception, cérémonie, boutique) |
| Notre Maison | `/maison` | Histoire, savoir-faire, atelier, livraison à Lomé |
| Commander | `/commander` | Formulaire de demande, envoi WhatsApp ou e-mail |
| Contact | `/contact` | Coordonnées, horaires, zones de livraison |

## Direction artistique

La palette et les polices sont strictes et centralisées.

- Ivoire `#F5F0E8`, bordeaux `#76283B` et `#5D1D2C`, rose poudré `#D9A8B0`, encre `#2A191D`
- Cormorant Garamond pour les titres, Plus Jakarta Sans et Source Serif 4 pour le texte
- Aucun fond blanc pur, aucun emoji, aucun dégradé décoratif
- Polices **auto-hébergées** dans `src/app/fonts/` : le build et l'export ne dépendent
  d'aucune requête vers Google Fonts

## Structure

```
src/
  app/               routes App Router, layout, styles globaux, polices locales
  components/
    layout/          navbar, footer
    home/            hero, sections d'accueil
    catalog/         catalogue des bouquets (filtres, skeletons)
    events/          portfolio événementiel (onglets par série)
    order/           formulaire de commande (double envoi)
    ui/              preloader floral, bandeau cookies, curseur, images éditoriales
  lib/
    constants.ts     contenu éditorial, catalogue, contacts, configuration
    utils.ts         helpers de classes et placeholders d'images
public/images/       visuels du site (bouquets, boutique, événementiel, hero, maison, logo)
tests/site.spec.ts   suite Playwright
```

Tout le contenu éditorial (bouquets, séries, coordonnées, zones de livraison) vit dans
`src/lib/constants.ts`, sans base de données.

## Démarrage

Prérequis : Node.js 20 ou supérieur.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build et export statique

```bash
npm run typecheck    # tsc --noEmit
npm run build        # génère out/ (output: "export")
```

Le dossier `out/` contient le site complet, prêt à être servi par n'importe quel hébergeur
statique (Netlify, Vercel, Cloudflare Pages, GitHub Pages, un simple serveur Nginx).

```bash
npx serve out -l 3100
```

## Tests

La suite Playwright tourne sur l'export statique servi en local, sur trois formats :
desktop 1440×900, tablette 768×1024 et mobile 375×812.

```bash
npm run test:e2e
```

Elle vérifie l'absence de débordement horizontal sur les six pages aux trois formats, le
preloader et son bouton « Passer », le bandeau cookies, la navigation desktop et mobile, les
filtres du catalogue, les onglets événementiels, et le parcours de commande complet
(validation des champs, ouverture de WhatsApp, envoi e-mail simulé).

## Commande

Le formulaire de `/commander` travaille sur un seul jeu de données et propose deux canaux :

- **WhatsApp** : ouverture de `wa.me` avec la demande préremplie
- **E-mail** : envoi via l'API AJAX de [FormSubmit](https://formsubmit.co), sans client mail

Les états de chargement, de succès et d'erreur sont gérés dans les deux cas.

> Le premier envoi réel déclenche un e-mail d'activation FormSubmit sur l'adresse configurée.
> Tant que ce lien n'est pas validé, les demandes suivantes n'arrivent pas.

Les coordonnées du portail de commande se règlent dans `SITE_CONFIG.orderTestAccount`
(`src/lib/constants.ts`). Le site public, lui, affiche les lignes de l'atelier :
`+228 97 01 73 72` et `+228 70 15 82 18`.

## Typographie

Cormorant Garamond, Plus Jakarta Sans et Source Serif 4 sont distribuées sous SIL Open Font
License. Les fichiers de licence accompagnent les polices dans `src/app/fonts/`.
