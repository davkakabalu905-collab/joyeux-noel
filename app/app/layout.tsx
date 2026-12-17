import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { BASE_PATH, SITE_ORIGIN } from "@/lib/config";
import { BackgroundMusic } from "@/components/BackgroundMusic";

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--police-serif",
  display: "swap",
});

const sans = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--police-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "Étoile de Noël — La magie du partage",
  description:
    "Créez une carte de vœux de Noël personnalisée et envoyez-la à vos proches grâce à un simple lien.",
  icons: {
    icon: `${BASE_PATH}/images/amis.webp`,
  },
  openGraph: {
    title: "Étoile de Noël — La magie du partage",
    description:
      "Créez une carte de Noël personnalisée et envoyez-la à vos proches en un simple lien.",
    type: "website",
    locale: "fr_FR",
    images: [{ url: `${BASE_PATH}/images/enveloppe.webp`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Étoile de Noël — La magie du partage",
    description:
      "Créez une carte de Noël personnalisée et envoyez-la à vos proches en un simple lien.",
    images: [`${BASE_PATH}/images/enveloppe.webp`],
  },
};

export const viewport: Viewport = {
  themeColor: "#6e1318",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <BackgroundMusic />
      </body>
    </html>
  );
}
