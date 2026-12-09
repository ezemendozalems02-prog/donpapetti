import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/data";
import { PRELOADER_SCRIPT } from "@/components/layout/Preloader";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const base = s.site_url || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return {
    metadataBase: new URL(base),
    title: { default: s.seo_title, template: "%s | Don Armando" },
    description: s.seo_description,
    applicationName: "Don Armando",
    keywords: ["papelería mayorista", "papel de regalo", "sobres", "cartulinas", "papel afiche", "papeles texturizados", "metalizados", "etiquetas autoadhesivas", "regalería"],
    openGraph: {
      type: "website",
      locale: "es_AR",
      siteName: "Don Armando",
      title: s.seo_title,
      description: s.seo_description,
    },
    twitter: { card: "summary_large_image", title: s.seo_title, description: s.seo_description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: "#642C42",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className={`${cormorant.variable} ${manrope.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PRELOADER_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
