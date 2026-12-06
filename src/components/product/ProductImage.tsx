import Image from "next/image";
import type { ArtKind } from "@/lib/types";
import { ProductArt } from "./ProductArt";

type Props = {
  src?: string | null;
  alt: string;
  seed: string;
  kind: ArtKind;
  swatch?: string | null;
  palette?: string[];
  className?: string;
  sizes?: string;
  priority?: boolean;
  label?: boolean;
  view?: number;
};

/** Muestra la fotografía real si existe; si no, la ilustración de referencia. */
export function ProductImage({ src, alt, seed, kind, swatch, palette, className, sizes = "(min-width: 1024px) 25vw, 50vw", priority, label, view }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-crema-200 ${className ?? ""}`}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return <ProductArt kind={kind} seed={seed} swatch={swatch} palette={palette} className={className} label={label} view={view} />;
}
