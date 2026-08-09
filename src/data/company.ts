// Données officielles Les Hauts de Palette
// Source : https://leshautsdepalette.com/ (contenu authentique)

export const company = {
  name: "Les Hauts de Palette",
  legalName: "SCEA Charles YUNG & Fils — HDP Les Hauts de Palette SARL",
  tagline: "L'art du terroir bordelais, depuis 1859.",
  subtitle: "Vente en ligne de Grands Vins de Bordeaux",
  since: 1859,
  description:
    "Avec une superficie de plus de 150 hectares de vignes, une production annuelle d'un million de bouteilles, une vingtaine de salariés, nous développons notre savoir-faire ancestral, depuis plus de 5 générations, avec toujours la même passion de la vigne et le même amour du vin.",
  shortDescription:
    "Producteur de vins bordelais depuis 1859. Découvrez nos vins uniques produits par l'ensemble de nos châteaux.",
  // Couleur de marque officielle (issue du logo/icon)
  brandColor: "#EB6732",
  // Coordonnées officielles
  address: {
    street: "4 bis Chemin de Palette",
    postalCode: "33410",
    city: "Béguey",
    region: "Gironde",
    country: "France",
  },
  phone: "05 56 62 94 85",
  phoneHref: "+33556629485",
  hours: "Du lundi au vendredi de 9h00 à 12h00 et de 13h30 à 17h00",
  email: "contact@leshautsdepalette.com",
  // Réseaux sociaux officiels
  social: {
    facebook: "https://www.facebook.com/leshautsdepalette",
    instagram: "https://www.instagram.com/leshautsdepalette",
    linkedin: "https://www.linkedin.com/company/leshautsdepalette",
  },
  website: "https://leshautsdepalette.com",
  // Famille
  family: [
    { name: "Charles YUNG", role: "Fondateur en Gironde, conseiller" },
    { name: "Jean-Christophe YUNG", role: "Vignobles & vinifications" },
    { name: "Rodolphe YUNG", role: "Commercial & administration" },
    { name: "Cécile YUNG", role: "Commercial & administration" },
  ],
  // Avantages commerciaux officiels
  benefits: [
    { title: "Livraison offerte", desc: "À partir de 12 cartons, en France." },
    { title: "Paiement sécurisé", desc: "Visa, Mastercard, American Express." },
    { title: "Conseil familial", desc: "Par téléphone, du lundi au vendredi." },
  ],
} as const;

export const stats = [
  { value: 1859, label: "Année de fondation", suffix: "" },
  { value: 150, label: "Hectares de vignes", suffix: "+" },
  { value: 1, label: "Million de bouteilles / an", suffix: "" },
  { value: 8, label: "Châteaux en bordelais", suffix: "" },
  { value: 5, label: "Générations", suffix: "+" },
] as const;

export const nav = [
  { label: "Accueil", href: "#accueil", page: "accueil" as const },
  { label: "La Maison", href: "#maison", page: "maison" as const },
  { label: "Vins", href: "#vins", page: "vins" as const },
  { label: "Châteaux", href: "#chateaux", page: "chateaux" as const },
  { label: "Contact", href: "#contact", page: "contact" as const },
] as const;
