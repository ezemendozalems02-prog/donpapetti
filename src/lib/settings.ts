import type { SiteSettings } from "./types";

/**
 * Valores por defecto. Los datos de contacto quedan vacíos a propósito:
 * se completan desde el panel (/admin/configuracion) o con variables de entorno.
 * Nunca publicar datos de contacto ficticios.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  whatsapp: "5491152293006",
  email: "",
  phone: "",
  address: "",
  hours: "",
  instagram: "",
  facebook: "",
  tiktok: "",
  linkedin: "",
  logo_url: "",
  hero_image: "",
  about_image: "",
  topbar_message: "Papeles mayoristas · Cartulinas, afiches, sobres y más.",
  hero_title: "El arte de cada detalle.",
  hero_subtitle:
    "Cartulinas, papel afiche, papeles de regalo, texturizados, sobres y más, con venta mayorista para comercios y distribuidores.",
  company_intro:
    "En Don Armando creemos que los detalles hacen la diferencia. Por eso reunimos una amplia variedad de productos de papelería, regalería y soluciones gráficas para acompañar a comercios, profesionales y distribuidores.",
  footer_text:
    "Papelería, regalería, papeles texturizados y sobres para comercios, profesionales y distribuidores.",
  seo_title: "Don Armando — Papeles mayoristas",
  seo_description:
    "Papeles de regalo, sobres, cartulinas, papel afiche, papeles texturizados, metalizados y etiquetas. Catálogo mayorista con pedidos por WhatsApp.",
  site_url: "",
};

export const SETTINGS_FIELDS: { key: keyof SiteSettings; label: string; group: string; multiline?: boolean; hint?: string }[] = [
  { key: "whatsapp", label: "Número de WhatsApp", group: "Contacto", hint: "Formato internacional sin + ni espacios. Ej.: 5491100000000" },
  { key: "phone", label: "Teléfono", group: "Contacto" },
  { key: "email", label: "Email", group: "Contacto" },
  { key: "address", label: "Dirección", group: "Contacto", multiline: true },
  { key: "hours", label: "Horarios de atención", group: "Contacto", multiline: true },
  { key: "instagram", label: "Instagram (URL)", group: "Redes sociales" },
  { key: "facebook", label: "Facebook (URL)", group: "Redes sociales" },
  { key: "tiktok", label: "TikTok (URL)", group: "Redes sociales" },
  { key: "linkedin", label: "LinkedIn (URL)", group: "Redes sociales" },
  { key: "logo_url", label: "Logo (URL de imagen)", group: "Marca", hint: "Si queda vacío se usa el logotipo tipográfico." },
  { key: "hero_image", label: "Fotografía del hero (URL)", group: "Marca", hint: "Si queda vacío se usa la composición gráfica." },
  { key: "about_image", label: "Fotografía institucional (URL)", group: "Marca" },
  { key: "topbar_message", label: "Mensaje de la barra superior", group: "Textos" },
  { key: "hero_title", label: "Título principal", group: "Textos" },
  { key: "hero_subtitle", label: "Texto secundario del hero", group: "Textos", multiline: true },
  { key: "company_intro", label: "Presentación institucional", group: "Textos", multiline: true },
  { key: "footer_text", label: "Texto del footer", group: "Textos", multiline: true },
  { key: "seo_title", label: "Título SEO", group: "SEO" },
  { key: "seo_description", label: "Meta descripción", group: "SEO", multiline: true },
  { key: "site_url", label: "URL pública del sitio", group: "SEO", hint: "Ej.: https://www.tudominio.com" },
];
