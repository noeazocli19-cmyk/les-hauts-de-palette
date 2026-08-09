# Les Hauts de Palette — Site viticole & Espace Admin

Site vitrine premium (Next.js 16) pour **Les Hauts de Palette**, producteur de
vins bordelais depuis 1859 (8 châteaux, 26 cuvées en 5 couleurs), accompagné
d'un **espace d'administration** complet pour gérer le catalogue, les messages,
les favoris et les statistiques de visite.

---

## Stack technique

| Domaine | Technologie |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript 5 |
| Style | Tailwind CSS 4 + shadcn/ui (New York) |
| Base de données | PostgreSQL via **Neon** + Prisma ORM |
| 3D / animations | React Three Fiber, GSAP, Framer Motion, Lenis |
| Graphiques admin | Recharts |
| Auth admin | Cookie httpOnly + mot de passe (variable d'env) |

---

## Prérequis

- **Node.js 20+** — <https://nodejs.org>
- **pnpm** — `npm install -g pnpm` (ou via Corepack : `corepack enable`)
- Un compte **Neon** (PostgreSQL managé, gratuit) — <https://neon.tech>

---

## Installation (Windows — VS Code + pnpm)

### 1. Ouvrir le projet dans VS Code

Décompressez l'archive téléchargée, puis :

```bash
# dans le terminal VS Code (Terminal > New Terminal)
pnpm install
```

### 2. Configurer la base de données Neon

1. Créez un projet sur <https://console.neon.tech> (gratuit).
2. Copiez la **connection string** affichée (format `postgresql://...`).
3. À la racine du projet, copiez `.env.example` en `.env` :

```bash
cp .env.example .env
```

4. Ouvrez `.env` et renseignez vos valeurs :

```env
DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"
ADMIN_PASSWORD="votre-mot-de-passe-admin-robuste"
```

> ⚠️ Le `?sslmode=require` est **obligatoire** pour Neon.

### 3. Créer les tables et importer le catalogue

```bash
# Génère le client Prisma
pnpm db:generate

# Crée toutes les tables dans Neon
pnpm db:push

# Importe les 26 cuvées authentiques + le coffret Carré d'As
pnpm db:seed
```

### 4. Lancer le serveur de développement

```bash
pnpm dev
```

Le site est disponible sur <http://localhost:3000>.

---

## L'espace administration

### Accès

- URL : **<http://localhost:3000/admin/login>**
- Mot de passe : la valeur de `ADMIN_PASSWORD` dans `.env`
  (par défaut : `hauts-de-palette-2025` — **à changer** en production).

### Fonctionnalités

| Page | URL | Description |
|---|---|---|
| **Tableau de bord** | `/admin/dashboard` | Vue d'ensemble : nombre de vins, messages non lus, favoris, visites, inscrits newsletter. Indicateur d'état de la base. |
| **Vins** | `/admin/wines` | Gestion du catalogue : ajouter / modifier / supprimer des cuvées. **Compositeur de cépages** (assemblage % par cépage), **upload d'image** de bouteille, fiche détaillée (millésime, degré, température, garde, notes de dégustation, accords mets-vins). |
| **Messages** | `/admin/messages` | Boîte de réception des messages du formulaire de contact : marquer lu/non lu, archiver, supprimer. |
| **Favoris** | `/admin/favorites` | Vins les plus aimés par les visiteurs (cellier virtuel), avec classement et compteurs. |
| **Analyse** | `/admin/analytics` | Statistiques de visite par page (7/30/90 jours), graphique sur 7 jours, pages les plus consultées. |

### Ajouter un vin

1. Allez dans **Vins** → bouton **« Ajouter un vin »**.
2. Renseignez : nom, château, **couleur** (Rouge, Blanc, Rosé, Moelleux, Crémant),
   appellation (AOC), prix.
3. **Image** : téléversez une photo de bouteille (JPG/PNG/WebP, max 8 Mo)
   ou collez une URL d'image.
4. **Assemblage (cépages)** : ajoutez chaque cépage avec son pourcentage
   (ex. Merlot 80%, Cabernet Sauvignon 20%). Le total est affiché en temps réel.
5. **Fiche détaillée** (optionnel) : millésime, degré, température de service,
   potentiel de garde, notes de dégustation (œil / nez / bouche), accords mets-vins.
6. Activez **« Mis en avant »** pour afficher le vin sur la page d'accueil.
7. **Enregistrer**.

Le vin apparaît immédiatement sur le site public (page Vins, accords, cellier).

---

## Le site public

Le site public est une expérience immersive multi-pages (routeur par hash) :

| Page | Hash | Contenu |
|---|---|---|
| Accueil | `#accueil` | Hero 3D, intro, chiffres clés, vins phares, CTA |
| La Maison | `#maison` | Histoire familiale (1859–2012), savoir-faire, démarche HVE |
| Vins | `#vins` | Catalogue filtrable par couleur/AOC/prix, comparateur, fiches détaillées |
| Châteaux | `#chateaux` | Carte interactive des 8 propriétés (SVG Gironde, GPS) |
| Accords | `#accords` | Accords mets-vins interactifs (10 plats → suggestions) |
| Cellier | `#cellier` | Cave virtuelle personnelle (favoris, sauvegarde locale) |
| Blog | `#blog` | Actualités & conseils + newsletter |
| FAQ | `#faq` | Questions fréquentes + tarifs de livraison |
| Pros | `#pros` | Espace professionnels (BtoB) |
| Contact | `#contact` | Formulaire (messages reçus dans l'admin) |
| Mentions légales | `#legal` | Éditeur, hébergement, propriété intellectuelle |
| CGV | `#cgv` | Conditions générales de vente |

**Fonctionnalités notables :**
- Portail 18+ (âge gate cinématique, mémorisé)
- Bandeau « Livraison offerte dès 12 cartons »
- Toile de fond 3D globale (particules, orbes, wireframe, parallaxe souris)
- Curseur premium, smooth scroll Lenis, animations GSAP/Framer Motion
- Thème cinématique sombre (vin profond / crème / terracotta `#EB6732`)
- Responsive 320px → 1920px, accessibilité (prefers-reduced-motion, ARIA)

---

## Scripts disponibles

| Commande | Description |
|---|---|
| `pnpm dev` | Serveur de développement (port 3000) |
| `pnpm build` | Build de production |
| `pnpm start` | Serveur de production (après build) |
| `pnpm lint` | Vérification ESLint |
| `pnpm db:generate` | Génère le client Prisma |
| `pnpm db:push` | Synchronise le schéma avec la base Neon |
| `pnpm db:seed` | Importe les 26 cuvées + coffret |
| `pnpm db:migrate` | Crée une migration (dev) |
| `pnpm db:reset` | Réinitialise la base (⚠️ efface les données) |

---

## Structure du projet

```
les-hauts-de-palette/
├── prisma/
│   ├── schema.prisma        # Schéma PostgreSQL (Wine, Message, Favorite, Visit…)
│   └── seed.ts              # Import des 26 cuvées authentiques
├── public/
│   ├── ldp/                 # Logo, photos de bouteilles, images de catégories
│   └── uploads/wines/       # Images téléversées depuis l'admin (git-ignoré)
├── src/
│   ├── app/
│   │   ├── page.tsx         # Site public (route unique)
│   │   ├── admin/           # Espace administration
│   │   │   ├── login/       # Connexion (public)
│   │   │   └── (protected)/ # Pages protégées (dashboard, wines, messages…)
│   │   └── api/             # API routes (admin + publiques)
│   ├── components/
│   │   ├── ui/              # shadcn/ui (composants de base)
│   │   ├── ldp/             # Composants du site public
│   │   ├── admin/           # Composants de l'espace admin
│   │   └── three/           # Scène 3D d'arrière-plan
│   ├── data/                # Données statiques (catalogue de fallback)
│   ├── hooks/               # Hooks React (cellier, vins, session…)
│   └── lib/                 # db, auth, helpers API
├── .env.example             # Modèle de configuration
└── package.json
```

---

## Déploiement en production

### Vercel (recommandé)

1. Poussez le projet sur GitHub.
2. Importez le dépôt sur <https://vercel.com>.
3. Variables d'environnement à définir :
   - `DATABASE_URL` — votre chaîne Neon
   - `ADMIN_PASSWORD` — un mot de passe robuste
4. Vercel détecte Next.js automatiquement.
5. Après le premier déploiement, lancez le seed une fois :
   ```bash
   pnpm db:seed
   ```
   (avec `DATABASE_URL` pointant vers Neon en production).

### Autre hébergeur (Node.js)

```bash
pnpm build
pnpm start
```

Assurez-vous que les variables `DATABASE_URL` et `ADMIN_PASSWORD` sont définies.

---

## Données authentiques

Ce site préserve l'identité réelle de **Les Hauts de Palette** :
- Coordonnées officielles : 4 bis Chemin de Palette, 33410 Béguey — 05 56 62 94 85
- 8 châteaux réels avec leurs AOC et coordonnées GPS
- 26 cuvées authentiques avec prix, appellations et visuels officiels
- Histoire familiale YUNG (1859–2012)
- Certification HVE (Château Bourdon La Tour, 2019)

---

## Sécurité — remarques

- L'authentification admin repose sur un mot de passe partagé (cookie httpOnly).
  Pour une sécurité renforcée en production, envisagez **NextAuth.js**
  (déjà installé) avec un fournisseur d'identité (Credentials, GitHub, etc.).
- Les images téléversées sont stockées localement dans `public/uploads/wines/`.
  Pour un déploiement multi-instances, migrez vers un stockage objet (S3, Vercel Blob).
- Changez `ADMIN_PASSWORD` avant toute mise en ligne.

---

## Support

Pour toute question : contactez le développeur ou consultez le code source
commenté (en français) dans `src/`.

**Bonne dégustation ! 🍷**
