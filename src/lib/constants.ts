export const SITE_CONFIG = {
  name: "ROSERAIE DAS",
  tagline: "Maison florale d'art et scénographie végétale",
  city: "Lomé, Togo",
  address: "Quartier Tokoin Casablanca, Avenue de la Libération, Lomé, Togo",
  phones: ["+228 97 01 73 72", "+228 70 15 82 18"] as const,
  /** Coordonnées de test vendeur pour le portail /commander */
  orderTestAccount: {
    email: "yvesamavi34@gmail.com",
    formSubmitEndpoint: "https://formsubmit.co/ajax/yvesamavi34@gmail.com",
    whatsappNumber: "22871303912",
    whatsappDisplay: "+228 71 30 39 12",
  },
  hours: [
    { days: "Lundi au Samedi", time: "08h00 à 19h30" },
    { days: "Dimanche et Jours fériés", time: "09h00 à 15h00" },
  ],
  deliveryZones: [
    "Tokoin, Nyékonakpoè, Kodjoviakopé",
    "Bè, Amoutivé, Hanoukopé",
    "Agoè, Cacavéli, Adidogomé",
    "Baguida, Kégué, Aéroport & Zone Portuaire",
  ],
  logoPath: "/images/logo/roseraie-das-logo.jpg",
  maisonPhotoPath: "/images/maison/florist-home.jpg",
} as const;

export const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "Fleurs & Bouquets", href: "/fleurs-bouquets" },
  { label: "Événementiel", href: "/evenementiel" },
  { label: "Notre Maison", href: "/maison" },
  { label: "Contact", href: "/contact" },
] as const;

/**
 * Planches du hero : bouquets détourés (WebP à fond transparent) présentés
 * dans le disque bordeaux, avec la légende synchronisée de la colonne gauche.
 */
export const HERO_SLIDES = [
  {
    src: "/images/hero-cutouts/slide-02.webp",
    name: "Velours écarlate",
    detail:
      "Roses rouges à boutons serrés, choisies une à une pour les déclarations, les anniversaires et les grands rendez-vous.",
    alt: "Bouquet de roses rouges veloutées détouré sur fond transparent",
    width: 548,
    height: 541,
  },
  {
    src: "/images/hero-cutouts/slide-01.webp",
    name: "Matin de tulle",
    detail:
      "Roses poudrées, alstroemerias et baies fraîches composées en bouquet rond, comme une brassée cueillie à l'aube.",
    alt: "Composition de roses poudrées, alstroemerias et baies fraîches détourée sur fond transparent",
    width: 680,
    height: 586,
  },
  {
    src: "/images/hero-cutouts/slide-03.webp",
    name: "Brume rose",
    detail:
      "Roses lilas et gypsophile vaporeux, pour les remerciements, les fiançailles et les tables de fête.",
    alt: "Bouquet de roses lilas et de gypsophile détouré sur fond transparent",
    width: 568,
    height: 544,
  },
  {
    src: "/images/hero-cutouts/slide-06.webp",
    name: "Soleil pêche",
    detail:
      "Gerberas pêche, chrysanthèmes bordeaux et eucalyptus argenté : une composition chaleureuse pour les réceptions.",
    alt: "Bouquet de gerberas pêche et chrysanthèmes bordeaux détouré sur fond transparent",
    width: 578,
    height: 589,
  },
] as const;

export const TICKER_ITEMS = [
  "Fleurs fraîches coupées",
  "Compositions d'art",
  "Scénographies de mariage",
  "Livraisons Lomé & environs",
  "Créations sur-mesure",
] as const;

export type BouquetCategory =
  | "Fleurs à la tige"
  | "Bouquets signatures"
  | "Créations sur mesure";

export type BouquetOccasion =
  | "Amour"
  | "Anniversaire"
  | "Remerciements"
  | "Félicitations";

export interface BouquetItem {
  id: string;
  name: string;
  category: BouquetCategory;
  occasions: BouquetOccasion[];
  composition: string;
  priceFcfa: number;
  image: string;
  alt: string;
  aspect: "portrait" | "square" | "tall";
}

export const BOUQUET_CATEGORIES: ReadonlyArray<"Toutes" | BouquetCategory> = [
  "Toutes",
  "Fleurs à la tige",
  "Bouquets signatures",
  "Créations sur mesure",
];

export const BOUQUET_OCCASIONS: ReadonlyArray<"Toutes" | BouquetOccasion> = [
  "Toutes",
  "Amour",
  "Anniversaire",
  "Remerciements",
  "Félicitations",
];

export const BOUQUET_CATALOG: BouquetItem[] = [
  {
    id: "roseraie-signature-atelier",
    name: "Collection des Matins de Lomé",
    category: "Bouquets signatures",
    occasions: ["Amour", "Anniversaire", "Remerciements"],
    composition: "Roses carmin, roses crème, roses dragée et brins d'eucalyptus noués au lin brut.",
    priceFcfa: 35000,
    image: "/images/bouquets/bouquet-signature-atelier.jpg",
    alt: "Série de bouquets de roses blanches, roses et rouges enveloppés de papier kraft blanc sur bois brut",
    aspect: "tall",
  },
  {
    id: "bouquet-01",
    name: "Éclat de Tokoin",
    category: "Bouquets signatures",
    occasions: ["Anniversaire", "Félicitations"],
    composition: "Roses carmin et jaune soleil, alpinias roses, matricaire champêtre et ruban satin.",
    priceFcfa: 28000,
    image: "/images/bouquets/bouquet-01.jpg",
    alt: "Bouquet lumineux Roseraie Das tenu en plein air devant un feuillage tropical",
    aspect: "portrait",
  },
  {
    id: "bouquet-02",
    name: "Velours Pourpre",
    category: "Bouquets signatures",
    occasions: ["Amour", "Anniversaire"],
    composition: "Roses grand cru rouge profond, gypsophile nuageux et feuillage lustré.",
    priceFcfa: 42000,
    image: "/images/bouquets/bouquet-02.jpg",
    alt: "Composition de roses rouges sélectionnées par Roseraie Das",
    aspect: "square",
  },
  {
    id: "bouquet-03",
    name: "Brume d'Alabaster",
    category: "Fleurs à la tige",
    occasions: ["Remerciements", "Félicitations"],
    composition: "Tiges choisies de roses ivoire, lisianthus blanc et feuillage d'eucalyptus.",
    priceFcfa: 22000,
    image: "/images/bouquets/bouquet-03.jpg",
    alt: "Bouquet raffiné aux teintes ivoire et rosées préparé à l'atelier",
    aspect: "portrait",
  },
  {
    id: "bouquet-04",
    name: "Soleil du Golfe",
    category: "Bouquets signatures",
    occasions: ["Anniversaire", "Félicitations"],
    composition: "Roses ambrées, gerberas lumineux et verdure tropicale fraîchement coupée.",
    priceFcfa: 30000,
    image: "/images/bouquets/bouquet-04.jpg",
    alt: "Création florale chaleureuse réalisée à Lomé par Roseraie Das",
    aspect: "tall",
  },
  {
    id: "bouquet-05",
    name: "Jardin Secret",
    category: "Créations sur mesure",
    occasions: ["Amour", "Remerciements"],
    composition: "Assemblage asymétrique de roses de jardin, oeillets anciens et baies décoratives.",
    priceFcfa: 48000,
    image: "/images/bouquets/bouquet-05.jpg",
    alt: "Composition botanique sur mesure signée Roseraie Das",
    aspect: "portrait",
  },
  {
    id: "bouquet-06",
    name: "Tendresse Pastel",
    category: "Bouquets signatures",
    occasions: ["Amour", "Anniversaire", "Remerciements"],
    composition: "Roses poudrées, camomille blanche et papier soie sauge noué à la main.",
    priceFcfa: 32000,
    image: "/images/bouquets/bouquet-06.jpg",
    alt: "Bouquet tendre aux nuances roses et blanches de l'atelier",
    aspect: "square",
  },
  {
    id: "bouquet-07",
    name: "Aurore Tropicale",
    category: "Créations sur mesure",
    occasions: ["Félicitations", "Anniversaire"],
    composition: "Fleurs exotiques de saison, roses corail et feuillage palmé sculptural.",
    priceFcfa: 45000,
    image: "/images/bouquets/bouquet-07.jpg",
    alt: "Bouquet sculptural mêlant roses et fleurs tropicales du Togo",
    aspect: "portrait",
  },
  {
    id: "bouquet-08",
    name: "Rubis d'Été",
    category: "Bouquets signatures",
    occasions: ["Amour", "Félicitations"],
    composition: "Vingt-quatre roses rouges calibrées, fleurettes blanches et ruban bordeaux.",
    priceFcfa: 38000,
    image: "/images/bouquets/bouquet-08.jpg",
    alt: "Bouquet de roses rouges noué d'un ruban satiné à Lomé",
    aspect: "tall",
  },
  {
    id: "bouquet-10",
    name: "Sérénade Blanche",
    category: "Fleurs à la tige",
    occasions: ["Remerciements", "Amour"],
    composition: "Botte généreuse de roses blanches à longue tige et branchages parfumés.",
    priceFcfa: 26000,
    image: "/images/bouquets/bouquet-10.jpg",
    alt: "Composition épurée de fleurs blanches à la tige",
    aspect: "portrait",
  },
  {
    id: "bouquet-11",
    name: "Romance de Bè",
    category: "Bouquets signatures",
    occasions: ["Amour", "Anniversaire"],
    composition: "Roses framboise, oeillets bicolores et finitions papier parchemin.",
    priceFcfa: 34000,
    image: "/images/bouquets/bouquet-11.jpg",
    alt: "Bouquet romantique dans les tons framboise et crème",
    aspect: "square",
  },
  {
    id: "bouquet-12",
    name: "Couronne d'Or",
    category: "Créations sur mesure",
    occasions: ["Félicitations", "Anniversaire"],
    composition: "Roses jaunes d'or, lys blancs et feuilles de monstera sélectionnées.",
    priceFcfa: 52000,
    image: "/images/bouquets/bouquet-12.jpg",
    alt: "Grande composition dorée et blanche pour célébrations",
    aspect: "portrait",
  },
  {
    id: "bouquet-13",
    name: "Bouton de Rose",
    category: "Fleurs à la tige",
    occasions: ["Amour", "Remerciements"],
    composition: "Sélection de tiges nobles de roses roses et gypsophile aérien.",
    priceFcfa: 20000,
    image: "/images/bouquets/bouquet-13.jpg",
    alt: "Fleurs roses à la tige préparées avec délicatesse",
    aspect: "portrait",
  },
  {
    id: "bouquet-14",
    name: "Symphonie Bordeaux",
    category: "Créations sur mesure",
    occasions: ["Amour", "Félicitations"],
    composition: "Roses lie-de-vin, dahlias de saison et feuillage pourpre structuré.",
    priceFcfa: 55000,
    image: "/images/bouquets/bouquet-14.jpg",
    alt: "Création florale bordeaux profonde signée Roseraie Das",
    aspect: "tall",
  },
  {
    id: "bouquet-15",
    name: "Douceur d'Ivoire",
    category: "Bouquets signatures",
    occasions: ["Remerciements", "Anniversaire"],
    composition: "Roses champagne, camomille sauvage et feuillage olive mat.",
    priceFcfa: 31000,
    image: "/images/bouquets/bouquet-15.jpg",
    alt: "Bouquet doux aux teintes champagne et ivoire",
    aspect: "square",
  },
  {
    id: "bouquet-16",
    name: "Harmonie Royale",
    category: "Créations sur mesure",
    occasions: ["Félicitations", "Amour"],
    composition: "Trente-six roses panachées, orchidées et enveloppement satiné.",
    priceFcfa: 65000,
    image: "/images/bouquets/bouquet-16.jpg",
    alt: "Grand bouquet prestigieux composé pour les grandes occasions",
    aspect: "portrait",
  },
  {
    id: "bouquet-17",
    name: "Nectar de Lomé",
    category: "Bouquets signatures",
    occasions: ["Anniversaire", "Remerciements"],
    composition: "Roses pêche, chrysanthèmes cuivrés et jeunes pousses d'eucalyptus.",
    priceFcfa: 29000,
    image: "/images/bouquets/bouquet-17.jpg",
    alt: "Bouquet chaleureux aux notes pêche et cuivrées",
    aspect: "portrait",
  },
  {
    id: "bouquet-18",
    name: "Poème Végétal",
    category: "Fleurs à la tige",
    occasions: ["Remerciements", "Amour"],
    composition: "Assortiment de tiges choisies du matin selon l'arrivage de l'atelier.",
    priceFcfa: 24000,
    image: "/images/bouquets/bouquet-18.jpg",
    alt: "Tiges fraîches assemblées en bouquet naturel",
    aspect: "square",
  },
  {
    id: "bouquet-19",
    name: "Flamme Carmin",
    category: "Bouquets signatures",
    occasions: ["Amour"],
    composition: "Roses rouges à bouton serré, feuilles de laurier et ruban de velours.",
    priceFcfa: 40000,
    image: "/images/bouquets/bouquet-19.jpg",
    alt: "Bouquet de roses carmin pour déclaration",
    aspect: "tall",
  },
  {
    id: "bouquet-20",
    name: "Matin d'Hivernage",
    category: "Créations sur mesure",
    occasions: ["Félicitations", "Remerciements"],
    composition: "Fleurs blanches architecturelles, alpinias et feuillages sculptés.",
    priceFcfa: 46000,
    image: "/images/bouquets/bouquet-20.jpg",
    alt: "Composition blanche et verte aux lignes contemporaines",
    aspect: "portrait",
  },
  {
    id: "bouquet-21",
    name: "Corolle d'Émotion",
    category: "Bouquets signatures",
    occasions: ["Anniversaire", "Amour"],
    composition: "Roses magenta, lisianthus mauves et gypsophile léger.",
    priceFcfa: 36000,
    image: "/images/bouquets/bouquet-21.jpg",
    alt: "Bouquet contrasté magenta et mauve de Roseraie Das",
    aspect: "square",
  },
  {
    id: "bouquet-22",
    name: "Sillage de Soie",
    category: "Fleurs à la tige",
    occasions: ["Anniversaire", "Remerciements"],
    composition: "Bouquet lié main de roses saumonées et feuillage de jardin.",
    priceFcfa: 25000,
    image: "/images/bouquets/bouquet-22.jpg",
    alt: "Bouquet lié main aux nuances saumon et crème",
    aspect: "portrait",
  },
  {
    id: "bouquet-23",
    name: "Grand Millésime",
    category: "Créations sur mesure",
    occasions: ["Amour", "Félicitations", "Anniversaire"],
    composition: "Pièce maîtresse de quarante tiges nobles, roses bordeaux et fleurs de saison.",
    priceFcfa: 75000,
    image: "/images/bouquets/bouquet-23.jpg",
    alt: "Grande création florale sur mesure de la maison Roseraie Das",
    aspect: "tall",
  },
];

export const BOUTIQUE_REALIZATIONS = [
  {
    id: "boutique-01",
    title: "Bouquet de roses carmin sur marbre",
    caption: "Enveloppe céladon et sceau Roseraie Das, prêt pour remise en main propre.",
    image: "/images/boutique/boutique-01.jpg",
    alt: "Bouquet de roses rouges et camomille présenté sur le comptoir en marbre de la boutique",
  },
  {
    id: "boutique-02",
    title: "Composition d'atelier du matin",
    caption: "Préparation quotidienne à la fraîcheur contrôlée avant départ en livraison.",
    image: "/images/boutique/boutique-02.jpg",
    alt: "Bouquet retouché exposé dans le décor lumineux de la boutique",
  },
  {
    id: "boutique-03",
    title: "Accord floral pour réception privée",
    caption: "Sélection rigoureuse des pétales et harmonie des papiers de soie.",
    image: "/images/boutique/boutique-03.jpg",
    alt: "Composition florale soignée posée sur l'établi de l'atelier",
  },
  {
    id: "boutique-04",
    title: "Édition prestige en boutique",
    caption: "Conditionnement artisanal pour offrir à Lomé le jour même.",
    image: "/images/boutique/boutique-04.jpg",
    alt: "Bouquet de cérémonie préparé dans l'espace boutique Roseraie Das",
  },
  {
    id: "boutique-05",
    title: "Finition ruban et cachet de la Maison",
    caption: "Chaque bouquet porte l'estampille Roseraie Das avant son départ.",
    image: "/images/boutique/boutique-05.jpg",
    alt: "Bouquet fini dans le décor de la boutique avec étiquette Roseraie Das",
  },
] as const;

export type EventSeriesKey =
  | "Mariages & Romances"
  | "Galas & Réceptions"
  | "Célébrations de Saison"
  | "Hommages & Cérémonies";

export interface EventPhoto {
  id: string;
  series: EventSeriesKey;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const EVENT_SERIES: ReadonlyArray<{
  key: EventSeriesKey;
  label: string;
  description: string;
}> = [
  {
    key: "Mariages & Romances",
    label: "Mariages & Romances",
    description:
      "Arches monumentales, allées fleuries et autels végétaux pour cérémonies en plein air ou réceptions de prestige.",
  },
  {
    key: "Galas & Réceptions",
    label: "Galas & Réceptions",
    description:
      "Scénographies institutionnelles, dîners officiels, réceptions privées et célébrations familiales.",
  },
  {
    key: "Célébrations de Saison",
    label: "Célébrations de Saison",
    description:
      "Décors festifs de Noël, Nouvel An et créations passionnées pour la Saint-Valentin.",
  },
  {
    key: "Hommages & Cérémonies",
    label: "Hommages & Cérémonies",
    description:
      "Couronnes cérémonielles, compositions de recueillement et accompagnement floral empreint de dignité.",
  },
];

export const EVENT_GALLERY: EventPhoto[] = [
  // Mariages & Romances (5)
  {
    id: "ev-mariage-1",
    series: "Mariages & Romances",
    title: "Cérémonie panoramique face à l'océan",
    subtitle: "Arche circulaire polychrome et allée nuptiale continue",
    image: "/images/evenements/mariage1.jpg",
    alt: "Installation florale circulaire face à la mer avec allée de fleurs",
  },
  {
    id: "ev-mariage-2",
    series: "Mariages & Romances",
    title: "Allée royale sous tonnelle végétale",
    subtitle: "Suspension dense de roses blanches et feuillage",
    image: "/images/evenements/mariage2.jpg",
    alt: "Décoration de mariage avec profusion de fleurs blanches et lumière naturelle",
  },
  {
    id: "ev-mariage-4",
    series: "Mariages & Romances",
    title: "Scénographie d'union en plein air",
    subtitle: "Massifs bas et compositions sur colonnes",
    image: "/images/evenements/mariage4.jpg",
    alt: "Cérémonie de mariage ornée de compositions florales structurées",
  },
  {
    id: "ev-mariage-13",
    series: "Mariages & Romances",
    title: "Autel de cérémonie ivoire et rose",
    subtitle: "Architecture florale enveloppante pour voeux solennels",
    image: "/images/evenements/mariage13.jpg",
    alt: "Décor nuptial élégant aux tons ivoire et rose tendre",
  },
  {
    id: "ev-wedding-decor",
    series: "Mariages & Romances",
    title: "Table d'honneur et voilages floraux",
    subtitle: "Chemins de table abondants et candélabres fleuris",
    image: "/images/evenements/wedding-decor.jpg",
    alt: "Salle de réception de mariage décorée de guirlandes florales",
  },

  // Galas & Réceptions (11)
  {
    id: "ev-entreprise-1",
    series: "Galas & Réceptions",
    title: "Réception institutionnelle à Lomé",
    subtitle: "Scénographie d'accueil pour sommet et événement d'entreprise",
    image: "/images/evenements/evenement-entrepire1.jpg",
    alt: "Mise en scène florale pour événement d'entreprise",
  },
  {
    id: "ev-entreprise-2",
    series: "Galas & Réceptions",
    title: "Espace d'honneur corporatif",
    subtitle: "Podium végétalisé et compositions protocolaires",
    image: "/images/evenements/evenement-entrepire2.jpg",
    alt: "Décor floral structuré pour gala professionnel",
  },
  {
    id: "ev-entreprise-3",
    series: "Galas & Réceptions",
    title: "Accueil floral de congrès",
    subtitle: "Végétalisation d'espaces et lignes graphiques épurées",
    image: "/images/evenements/evenement-entrepire3.jpg",
    alt: "Aménagement végétal d'un hall de réception professionnelle",
  },
  {
    id: "ev-reception-1",
    series: "Galas & Réceptions",
    title: "Montage d'une voûte fleurie monumentale",
    subtitle: "Savoir-faire technique de nos équipes sur site",
    image: "/images/evenements/reception1.png",
    alt: "Équipe Roseraie Das érigeant une canopée florale monumentale",
  },
  {
    id: "ev-reception-2",
    series: "Galas & Réceptions",
    title: "Banquet de gala sous verrière",
    subtitle: "Centres de table aériens et jeu de hauteurs",
    image: "/images/evenements/reception2.png",
    alt: "Dîner de gala habillé de compositions florales élevées",
  },
  {
    id: "ev-reception-3",
    series: "Galas & Réceptions",
    title: "Salon de réception privé",
    subtitle: "Accords botaniques et mise en lumière chaleureuse",
    image: "/images/evenements/reception3.png",
    alt: "Salon de réception orné de bouquets architecturés",
  },
  {
    id: "ev-reception-4",
    series: "Galas & Réceptions",
    title: "Dîner d'apparat et art de la table",
    subtitle: "Compositions basses en coupe pour conversations fluides",
    image: "/images/evenements/reception4.png",
    alt: "Table de réception dressée avec centres de table fleuris",
  },
  {
    id: "ev-reception-5",
    series: "Galas & Réceptions",
    title: "Pavillon floral de soirée",
    subtitle: "Colonnes habillées et cascades de fleurs fraîches",
    image: "/images/evenements/reception5.png",
    alt: "Espace de soirée illuminé par des installations florales",
  },
  {
    id: "ev-reception-6",
    series: "Galas & Réceptions",
    title: "Scène d'honneur et arrière-plan botanique",
    subtitle: "Mur végétal sur mesure pour prises de parole et portraits",
    image: "/images/evenements/reception6.png",
    alt: "Mur floral conçu pour une réception de prestige",
  },
  {
    id: "ev-reception-7",
    series: "Galas & Réceptions",
    title: "Cocktail en jardin privé",
    subtitle: "Îlots floraux et compositions naturelles en plein air",
    image: "/images/evenements/reception7.jpg",
    alt: "Réception en extérieur décorée de fleurs de saison",
  },
  {
    id: "ev-baby-shower",
    series: "Galas & Réceptions",
    title: "Célébration de naissance",
    subtitle: "Palette pastel délicate et nuages floraux aériens",
    image: "/images/evenements/baby-shower.jpg",
    alt: "Décoration florale douce pour célébration familiale",
  },

  // Célébrations de Saison (13)
  {
    id: "ev-valentin-1",
    series: "Célébrations de Saison",
    title: "Écrin Saint-Valentin",
    subtitle: "Roses écarlates et mise en scène romantique",
    image: "/images/evenements/saint-valentin1.jpg",
    alt: "Composition de Saint-Valentin en roses rouges",
  },
  {
    id: "ev-valentin-2",
    series: "Célébrations de Saison",
    title: "Déclaration en velours rouge",
    subtitle: "Profusion de roses choisies pour la fête des amoureux",
    image: "/images/evenements/saint-valentin2.jpg",
    alt: "Bouquet signature de Saint-Valentin",
  },
  {
    id: "ev-valentin-3",
    series: "Célébrations de Saison",
    title: "Salon d'intimité florale",
    subtitle: "Scénographie romantique privée à Lomé",
    image: "/images/evenements/saint-valentin3.jpg",
    alt: "Décor romantique de Saint-Valentin aux pétales rouges",
  },
  {
    id: "ev-valentin-4",
    series: "Célébrations de Saison",
    title: "Coffret d'exception carmin",
    subtitle: "Roses calibrées présentées avec ruban de soie",
    image: "/images/evenements/saint-valentin4.jpg",
    alt: "Arrangements de roses pour la Saint-Valentin",
  },
  {
    id: "ev-valentin-5",
    series: "Célébrations de Saison",
    title: "Célébration passionnée",
    subtitle: "Architecture florale en dégradé de bordeaux et rose",
    image: "/images/evenements/saint-valentin5.jpg",
    alt: "Composition florale romantique de Saint-Valentin",
  },
  {
    id: "ev-valentin-6",
    series: "Célébrations de Saison",
    title: "Dîner aux chandelles et roses",
    subtitle: "Chemin floral intimiste pour soirée à deux",
    image: "/images/evenements/saint-valentin6.jpg",
    alt: "Décor de table romantique de Saint-Valentin",
  },
  {
    id: "ev-valentin-7",
    series: "Célébrations de Saison",
    title: "Bouquet d'offrande écarlate",
    subtitle: "Édition limitée du 14 février",
    image: "/images/evenements/saint-valentin7.jpg",
    alt: "Création spéciale Saint-Valentin Roseraie Das",
  },
  {
    id: "ev-noel-1",
    series: "Célébrations de Saison",
    title: "Magie d'hiver à l'atelier",
    subtitle: "Couronnes festives, conifères et roses hivernales",
    image: "/images/evenements/merry-christmas1.jpg",
    alt: "Décoration de Noël florale par Roseraie Das",
  },
  {
    id: "ev-noel-2",
    series: "Célébrations de Saison",
    title: "Table de réveillon habillée",
    subtitle: "Fleurs blanches, feuillages dorés et bougies",
    image: "/images/evenements/merry-christmas2.jpg",
    alt: "Mise en scène florale de Noël",
  },
  {
    id: "ev-noel-3",
    series: "Célébrations de Saison",
    title: "Hall de fête de fin d'année",
    subtitle: "Installation monumentale pour hôtel et résidence",
    image: "/images/evenements/merry-christmas3.jpg",
    alt: "Décor festif de Noël avec feuillages et fleurs rouges",
  },
  {
    id: "ev-noel-4",
    series: "Célébrations de Saison",
    title: "Guirlande de Noël botanique",
    subtitle: "Composition naturelle de saison et éclats pourpres",
    image: "/images/evenements/merry-christmas4.jpg",
    alt: "Arrangement floral de Noël élégant",
  },
  {
    id: "ev-nouvel-an-1",
    series: "Célébrations de Saison",
    title: "Soirée du Nouvel An",
    subtitle: "Compositions éclatantes pour accueillir la nouvelle année",
    image: "/images/evenements/happy-new-year1.jpg",
    alt: "Scénographie florale de Nouvel An",
  },
  {
    id: "ev-nouvel-an-2",
    series: "Célébrations de Saison",
    title: "Gala de la Saint-Sylvestre",
    subtitle: "Fleurs blanches et touches dorées pour réceptions festives",
    image: "/images/evenements/happy-new-year2.jpg",
    alt: "Décoration de Nouvel An par Roseraie Das",
  },

  // Hommages & Cérémonies (2)
  {
    id: "ev-hommage-1",
    series: "Hommages & Cérémonies",
    title: "Recueillement en fleurs blanches",
    subtitle: "Couronnes cérémonielles et gerbes d'hommage solennel",
    image: "/images/evenements/funeral-decor.jpg",
    alt: "Décoration florale solennelle pour cérémonie d'hommage",
  },
  {
    id: "ev-hommage-2",
    series: "Hommages & Cérémonies",
    title: "Dernier hommage floral",
    subtitle: "Tapis de roses blanches et compositions d'église",
    image: "/images/evenements/funeral-decor1.png",
    alt: "Installation florale d'hommage et de recueillement",
  },
];

export const EVENT_TYPOLOGIES = [
  {
    title: "Mariages de prestige",
    description:
      "Direction artistique florale complète, du bouquet de la mariée à la scénographie de l'espace de cérémonie et de réception.",
  },
  {
    title: "Fiançailles traditionnelles",
    description:
      "Compositions respectueuses des traditions togolaises alliées à une esthétique contemporaine d'atelier.",
  },
  {
    title: "Réceptions privées",
    description:
      "Dîners intimes, anniversaires marquants et célébrations familiales sublimés par des accords végétaux sur mesure.",
  },
  {
    title: "Galas d'entreprise",
    description:
      "Habillage floral d'institutions, lancements de marque, congrès et dîners officiels à Lomé.",
  },
  {
    title: "Cérémonies officielles et hommages funéraires",
    description:
      "Couronnes, gerbes d'honneur et décors d'église réalisés avec sobriété, justesse et respect.",
  },
] as const;

export const SCENOGRAPHY_SERVICES = [
  {
    name: "Arches monumentales",
    detail: "Structures autoportantes ou suspendues garnies de fleurs fraîches abondantes.",
  },
  {
    name: "Centres de table artistiques",
    detail: "Pièces basses en céramique ou élancées sur pied fin pour préserver le dialogue des convives.",
  },
  {
    name: "Allées florales",
    detail: "Bordures continues de pétales, massifs au sol et jalons fleuris guidant la marche.",
  },
  {
    name: "Couronnes cérémonielles",
    detail: "Tressages végétaux denses dédiés aux moments solennels et aux hommages.",
  },
  {
    name: "Végétalisation d'espaces",
    detail: "Transformation complète de salles, terrasses, hôtels et jardins privés à Lomé.",
  },
] as const;
