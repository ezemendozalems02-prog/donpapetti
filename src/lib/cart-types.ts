import type { ArtKind, Spec } from "./types";

export type CartItem = {
  /** productId + clave de variante */
  key: string;
  productId: string;
  slug: string;
  name: string;
  code: string | null;
  category: string;
  variant: Record<string, string>;
  /** Datos fijos del producto que conviene incluir en el pedido (formato, etc.) */
  fixedSpecs?: Spec[];
  quantity: number;
  price: number | null;
  image: string | null;
  art: ArtKind;
  swatch: string | null;
  palette: string[];
};
