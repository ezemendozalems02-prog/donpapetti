"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ZoomIn } from "lucide-react";
import type { ArtKind } from "@/lib/types";
import { ProductArt } from "./ProductArt";

type Props = { name: string; slug: string; images: string[]; art: ArtKind; swatch: string | null; palette: string[]; overrideSwatch?: string | null };

/** Galería con miniaturas y zoom que sigue al cursor (o tap para ampliar en móvil). */
export function ProductGallery({ name, slug, images, art, swatch, palette, overrideSwatch }: Props) {
  const slides = images.length ? images.map((src) => ({ src })) : [0, 1, 2].map((view) => ({ view }));
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const ref = useRef<HTMLDivElement>(null);
  const current = slides[Math.min(active, slides.length - 1)];
  const sw = overrideSwatch ?? swatch;

  const onMove = (e: React.PointerEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row md:gap-4">
      <div className="flex gap-3 overflow-x-auto no-scrollbar md:flex-col">
        {slides.map((s, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Ver imagen ${i + 1}`}
            aria-current={active === i}
            className={`relative size-20 shrink-0 overflow-hidden transition-all md:size-24 ${active === i ? "ring-2 ring-bordo ring-offset-2 ring-offset-crema" : "opacity-70 hover:opacity-100"}`}
          >
            {"src" in s && s.src ? (
              <Image src={s.src} alt="" fill sizes="96px" className="object-cover" />
            ) : (
              <ProductArt kind={art} seed={slug} swatch={sw} palette={palette} view={"view" in s ? s.view : 0} className="size-full" />
            )}
          </button>
        ))}
      </div>
      <div
        ref={ref}
        className="relative aspect-square flex-1 cursor-zoom-in overflow-hidden bg-white"
        onPointerEnter={(e) => e.pointerType === "mouse" && setZoom(true)}
        onPointerLeave={() => setZoom(false)}
        onPointerMove={onMove}
        onClick={(e) => {
          if ((e.nativeEvent as PointerEvent).pointerType !== "mouse") setZoom((z) => !z);
        }}
      >
        <div className="size-full transition-transform duration-300 ease-out" style={{ transform: zoom ? "scale(2)" : "scale(1)", transformOrigin: origin }}>
          {"src" in current && current.src ? (
            <Image src={current.src} alt={name} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          ) : (
            <ProductArt kind={art} seed={slug} swatch={sw} palette={palette} view={"view" in current ? current.view : 0} className="size-full" />
          )}
        </div>
        <span className="pointer-events-none absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/85 text-tinta">
          <ZoomIn size={16} />
        </span>
        {!images.length && (
          <span className="pointer-events-none absolute bottom-3 left-3 bg-white/85 px-2.5 py-1.5 text-[0.62rem] font-semibold tracking-[0.14em] text-tinta-soft uppercase">
            Imagen ilustrativa · no representa el diseño real
          </span>
        )}
      </div>
    </div>
  );
}
