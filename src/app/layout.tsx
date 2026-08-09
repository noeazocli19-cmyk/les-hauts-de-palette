import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme/theme-provider";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const heading = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leshautsdepalette.com"),
  title: {
    default: "Les Hauts de Palette — Grands Vins de Bordeaux depuis 1859",
    template: "%s | Les Hauts de Palette",
  },
  description:
    "Les Hauts de Palette est un producteur de vins bordelais depuis 1859. Découvrez nos vins uniques produits par l'ensemble de nos 8 châteaux, au cœur du terroir bordelais.",
  keywords: [
    "Les Hauts de Palette",
    "vin Bordeaux",
    "Graves",
    "Côtes de Bordeaux",
    "Saint-Émilion",
    "château",
    "vignoble bordelais",
    "YUNG",
    "vente vin en ligne",
  ],
  authors: [{ name: "Les Hauts de Palette" }],
  creator: "Les Hauts de Palette",
  icons: {
    icon: "/ldp/icon.svg",
    apple: "/ldp/icon.svg",
  },
  openGraph: {
    title: "Les Hauts de Palette — Grands Vins de Bordeaux depuis 1859",
    description:
      "Producteur de vins bordelais depuis 1859. 150 hectares de vignes, 8 châteaux, 5 générations de passion.",
    url: "https://leshautsdepalette.com",
    siteName: "Les Hauts de Palette",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Les Hauts de Palette — Grands Vins de Bordeaux",
    description:
      "Producteur de vins bordelais depuis 1859. 8 châteaux au cœur du terroir bordelais.",
  },
  alternates: {
    canonical: "https://leshautsdepalette.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Winery",
  name: "Les Hauts de Palette",
  description:
    "Producteur de vins bordelais depuis 1859. 8 châteaux au cœur du terroir bordelais.",
  url: "https://leshautsdepalette.com",
  telephone: "+33556629485",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4 bis Chemin de Palette",
    postalCode: "33410",
    addressLocality: "Béguey",
    addressRegion: "Gironde",
    addressCountry: "FR",
  },
  foundingDate: "1859",
  knowsAbout: ["Vins de Bordeaux", "Graves", "Côtes de Bordeaux", "Saint-Émilion"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* No-flash : applique le thème choisi avant la première frame.
            next-themes lirait localStorage ; on duplique ici la même logique
            pour éviter tout clignotement de thème au chargement. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches;var d=t? t==='dark' : true; if(d){document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`,
          }}
        />
      </head>
      <body
        className={`${body.variable} ${heading.variable} antialiased bg-background text-foreground`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
