/** Tipo de ilustración que se usa cuando un producto no tiene fotografía cargada. */
export type ArtKind =
  | "wrap"
  | "wrap-xmas"
  | "sheet"
  | "sheet-pattern"
  | "card-duo"
  | "envelope"
  | "envelope-pattern"
  | "kraft"
  | "notes"
  | "ream"
  | "metallic"
  | "labels";

export type OptionGroup = {
  /** Nombre visible, p. ej. "Gramaje" */
  name: string;
  /** "color" muestra swatches; "default" muestra chips */
  type?: "color" | "default";
  values: string[];
};

/**
 * Restricción de combinaciones: si la selección coincide con `if`,
 * los grupos listados en `then` quedan limitados a esos valores.
 */
export type OptionRule = {
  if: Record<string, string[]>;
  then: Record<string, string[]>;
};

export type Spec = { label: string; value: string };

export type Category = {
  id: string;
  slug: string;
  name: string;
  /** Familia comercial para el mega menú */
  family: FamilySlug;
  number: number;
  tagline: string;
  description: string;
  image?: string | null;
  /** Imagen con todas las opciones de la categoría (se muestra al entrar en ella). */
  options_image?: string | null;
  /** Todas las imágenes de opciones de la categoría, en orden. */
  options_images?: string[];
  art: ArtKind;
  accent: string;
  position: number;
  active: boolean;
};

export type ProductVariant = {
  id: string;
  product_id: string;
  name: string;
  attributes: Record<string, string>;
  price: number | null;
  stock: number | null;
  active: boolean;
};

export type Product = {
  id: string;
  category_id: string;
  category_slug: string;
  name: string;
  slug: string;
  code: string | null;
  short_description: string;
  description: string;
  highlights: string[];
  uses: string[];
  specifications: Spec[];
  options: OptionGroup[];
  rules: OptionRule[];
  /** Color principal para la ilustración (hex) */
  swatch?: string | null;
  /** Colores secundarios para ilustraciones */
  palette?: string[];
  art: ArtKind;
  image?: string | null;
  gallery: string[];
  tags: string[];
  /** Productos que comparten grupo se muestran como "otros colores / modelos" */
  group?: string | null;
  featured: boolean;
  active: boolean;
  position: number;
  variants: ProductVariant[];
  created_at?: string;
};

export type FamilySlug = "regalo" | "papeles" | "cartulinas" | "sobres" | "etiquetas";

export type Family = { slug: FamilySlug; name: string; description: string };

export type SiteSettings = {
  whatsapp: string;
  email: string;
  phone: string;
  address: string;
  hours: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  linkedin: string;
  logo_url: string;
  hero_image: string;
  about_image: string;
  topbar_message: string;
  hero_title: string;
  hero_subtitle: string;
  company_intro: string;
  footer_text: string;
  seo_title: string;
  seo_description: string;
  site_url: string;
};

export type InquiryItem = {
  name: string;
  code: string | null;
  variant: Record<string, string>;
  quantity: number;
};

export type Inquiry = {
  id: string;
  type: "pedido" | "mayorista" | "contacto";
  customer_name: string | null;
  business_name: string | null;
  location: string | null;
  phone: string | null;
  email: string | null;
  business_type: string | null;
  products: InquiryItem[] | null;
  message: string | null;
  notes: string | null;
  status: "nuevo" | "en_proceso" | "respondido" | "cerrado";
  created_at: string;
};

/** Versión liviana de producto para el catálogo y buscador del cliente. */
export type ProductCard = {
  id: string;
  slug: string;
  name: string;
  code: string | null;
  category_slug: string;
  category_name: string;
  family: FamilySlug;
  short_description: string;
  presentation: string;
  formats: string[];
  weights: string[];
  colors: string[];
  presentations: string[];
  tags: string[];
  swatch: string | null;
  palette: string[];
  art: ArtKind;
  image: string | null;
  featured: boolean;
  position: number;
  options: OptionGroup[];
  rules: OptionRule[];
  /** Datos fijos que viajan con el pedido (formato, color, etc.) */
  fixed: Spec[];
};
