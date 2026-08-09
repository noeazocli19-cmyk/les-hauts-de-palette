// Châteaux officiels Les Hauts de Palette
// Source : https://leshautsdepalette.com/les-chateaux/ (descriptions authentiques)

export interface Chateau {
  id: string;
  name: string;
  aoc: string;
  location: string;
  area?: string;
  description: string;
  highlight?: string;
  certified?: string;
  /** Coordonnées GPS approximatives (commune) pour la carte interactive */
  lat: number;
  lng: number;
  /** Année d'acquisition si pertinente */
  since?: string;
}

export const chateaux: Chateau[] = [
  {
    id: "chateau-haut-mondain",
    name: "Château Haut Mondain",
    aoc: "AOC Bordeaux",
    location: "Mourens",
    area: "42 hectares",
    lat: 44.5306,
    lng: -0.1944,
    since: "1962",
    description:
      "Propriété historique de la famille, acquise en 1962 à la famille Limousin qui la possédait depuis plus d'un siècle. La qualité des vins provient de la variété des sols : argiles lourdes, argiles calcaires, terres douces et fine grave.",
    highlight: "Propriété fondatrice depuis 1962",
  },
  {
    id: "chateau-das",
    name: "Château d'As",
    aoc: "AOC Graves",
    location: "Portets (vallée de la Garonne)",
    lat: 44.6928,
    lng: -0.4119,
    since: "2001 (fermage)",
    description:
      "Au sommet d'une croupe dominant la vallée de la Garonne, où se trouvent d'anciens moulins à vent. Le sol, si caillouteux qu'après une forte pluie seuls les cailloux luisent au soleil, absorbe la chaleur et concentre les parfums. Un vin très bouqueté, très coulant.",
    highlight: "Terroir de graves caillouteuses",
  },
  {
    id: "chateau-les-hauts-de-palette",
    name: "Château Les Hauts de Palette",
    aoc: "AOC Côtes de Bordeaux",
    location: "Béguey",
    area: "30 000 pieds / 40 000 bouteilles",
    lat: 44.6792,
    lng: -0.3389,
    description:
      "Bien exposé sur un petit plateau éloigné des brouillards de la Garonne. Ce domaine familial compte parmi les meilleurs crus de la commune de Béguey depuis plus d'un siècle.",
    highlight: "Cru historique de Béguey",
  },
  {
    id: "chateau-bourdon-la-tour",
    name: "Château Bourdon La Tour",
    aoc: "AOC Côtes de Bordeaux",
    location: "Cadillac / Omet",
    area: "14 hectares",
    lat: 44.6431,
    lng: -0.3167,
    since: "2012",
    description:
      "Acquis en 2012 par la famille Yung, déjà propriétaire du Château Haut Mondain. Terroir argilo-calcaire et graveleux sur coteaux. Un chai ultramoderne a été réalisé en 2014 aux portes de Cadillac. Régulièrement récompensé de médailles d'or.",
    highlight: "Médailles d'or — concours internationaux",
    certified: "Haute Valeur Environnementale (2019)",
  },
  {
    id: "chateau-arnaud-jouan",
    name: "Château Arnaud Jouan",
    aoc: "AOC Côtes de Bordeaux",
    location: "Cadillac",
    lat: 44.6389,
    lng: -0.3211,
    since: "2001 (fermage)",
    description:
      "Situé en partie au pied des coteaux et en partie sur les pentes exposées au soleil. La situation, la nature du sol et la proportion des cépages fins donnent à l'ensemble de ces vins une race et un bouquet bien caractéristiques qui permettent un excellent vieillissement.",
    highlight: "Vins de garde caractéristiques",
  },
  {
    id: "chateau-du-barail",
    name: "Château du Barail",
    aoc: "AOC Bordeaux",
    location: "Mourens",
    area: "24 hectares",
    lat: 44.5317,
    lng: -0.1928,
    description:
      "Partie intégrante du Château Haut Mondain, le vignoble comprend certaines parcelles sur la croupe attenante, en majorité graveleuse.",
    highlight: "Ensemble avec Haut Mondain",
  },
  {
    id: "chateau-moulin-de-tassin",
    name: "Château Moulin de Tassin",
    aoc: "AOC Côtes de Bordeaux",
    location: "Béguey / Monprimblanc",
    area: "10 hectares",
    lat: 44.6708,
    lng: -0.3253,
    description:
      "Réunion de deux entités — le Château du Moulin et le Château de Tassin. Cette propriété bénéficie de deux types de terroirs bien différents et complémentaires.",
    highlight: "Double terroir complémentaire",
  },
  {
    id: "chateau-saintongey",
    name: "Château Saintongey",
    aoc: "AOC Bordeaux",
    location: "Haut Benauge",
    area: "15 hectares",
    lat: 44.5472,
    lng: -0.1764,
    since: "1993",
    description:
      "Propriété familiale acquise en 1993, entièrement restructurée depuis. Située en haut d'un vallon du Haut Benauge, le vignoble s'étend sur les hauteurs du Château Haut Mondain. 15 hectares produisant un Bordeaux de qualité.",
    highlight: "Acquis en 1993 par Jean-Christophe",
  },
];

// Timeline historique officielle
export const timeline = [
  {
    year: "1859",
    title: "Origines du vignoble",
    text: "Notre famille, originaire de Schönberg en Rhénanie, fuyant les conséquences de la défaite de Napoléon I, s'installe pour plus d'un siècle en Algérie. Début d'une tradition viticole familiale.",
  },
  {
    year: "1886",
    title: "Reconnaissance Féret",
    text: "La famille est répertoriée dans la première édition du Féret des Vins d'Oranie. Le vignoble se développe jusqu'à l'indépendance.",
  },
  {
    year: "1962",
    title: "Arrivée en Gironde",
    text: "Sous l'effet de la nationalisation décrétée par le gouvernement algérien, la famille abandonne ses domaines. Charles rejoint son frère aîné en Gironde et acquiert le Château Haut Mondain, 42 hectares en AOC Bordeaux.",
  },
  {
    year: "1982",
    title: "SCEA Charles YUNG & Fils",
    text: "Création de notre société de production. Récupération des Châteaux Haut Mondain, Barail, Les Hauts de Palette et Moulin de Tassin.",
  },
  {
    year: "1993",
    title: "Jean-Christophe s'installe",
    text: "Jean-Christophe Yung achète le Château Saintongey (AOC Bordeaux). Cécile, sa femme, rejoint les structures.",
  },
  {
    year: "1999",
    title: "HDP — Les Hauts de Palette SARL",
    text: "Création de notre société de distribution et de négoce, pour organiser la distribution et créer de nouvelles marques commerciales.",
  },
  {
    year: "2001",
    title: "Château d'As & Arnaud Jouan",
    text: "Michel Darriet nous confie en fermage le Château d'As (AOC Graves) et le Château Arnaud Jouan (AOC Côtes de Bordeaux).",
  },
  {
    year: "2006",
    title: "Rodolphe rejoint l'aventure",
    text: "Rodolphe intervient physiquement sur les structures. HDP distribue également les vins de Marie Hélène YUNG-Theron : Château de Portets et Château Port du Roy.",
  },
  {
    year: "2012",
    title: "Château Bourdon La Tour",
    text: "Acquisition du Château Bourdon La Tour (AOC Côtes de Bordeaux) sur Cadillac, entièrement restructuré.",
  },
];

// Étapes du savoir-faire (process réel viticole)
export const savoirFaire = [
  {
    num: "01",
    title: "La Terre",
    text: "Huit propriétés au cœur du terroir bordelais, des sols argilo-calcaires aux graves caillouteuses. Chaque parcelle est choisie pour l'expression qu'elle donne au cep.",
  },
  {
    num: "02",
    title: "La Vigne",
    text: "Un savoir-faire ancestral transmis sur cinq générations. Travail rigoureux du vignoble, respect des cépages fins Merlot et Cabernet Sauvignon, certification Haute Valeur Environnementale.",
  },
  {
    num: "03",
    title: "La Vendange",
    text: "L'observation du fruit, jour après jour, pour décider du moment juste. La maturité parfaite, cépage par cépage, parcelle par parcelle.",
  },
  {
    num: "04",
    title: "La Vinification",
    text: "Jean-Christophe veille sur les vinifications. Chais ultramodernes, comme celui de Bourdon La Tour en 2014, au service d'une tradition séculaire.",
  },
  {
    num: "05",
    title: "L'Élevage",
    text: "Le temps fait son œuvre. Des vins de race et de bouquet qui permettent un excellent vieillissement, signature des grands terroirs de Bordeaux.",
  },
  {
    num: "06",
    title: "La Bouteille",
    text: "Un million de bouteilles par an. De la cave au verre, la passion de la vigne et l'amour du vin se prolongent jusqu'à votre table.",
  },
];
