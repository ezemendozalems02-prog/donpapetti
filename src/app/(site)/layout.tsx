import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { T } from "@/components/i18n/T";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { ToastProvider } from "@/components/ui/Toaster";
import { getCategories, getFamilies, getSettings } from "@/lib/data";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, allCategories] = await Promise.all([getSettings(), getCategories()]);
  // Las imágenes de opciones son pesadas de serializar: el menú y el footer no las necesitan.
  const categories = allCategories.map((c) => ({ ...c, options_image: null, options_images: undefined }));
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Don Armando",
    slogan: "El arte de cada detalle.",
    ...(settings.site_url ? { url: settings.site_url } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.phone ? { telephone: settings.phone } : {}),
    sameAs: [settings.instagram, settings.facebook, settings.tiktok, settings.linkedin].filter(Boolean),
  };
  return (
    <>
      <LanguageProvider>
      <ToastProvider>
        <Preloader />
        <a href="#contenido" className="sr-only z-[70] bg-bordo px-4 py-2 text-crema focus:not-sr-only focus:fixed focus:left-4 focus:top-4"><T>{"Saltar al contenido"}</T></a>
        <Header families={getFamilies()} categories={categories} topbar={settings.topbar_message} logoUrl={settings.logo_url} whatsapp={settings.whatsapp} />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer settings={settings} categories={categories} />
        <WhatsAppFloat number={settings.whatsapp} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </ToastProvider>
      </LanguageProvider>
    </>
  );
}
