"use client";

import { T } from "@/components/i18n/T";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minus, Plus, X } from "lucide-react";

const MIN = 1;
const MAX = 5;

type Props = { images: string[]; alt: string };

/**
 * Muestra las imágenes de opciones de una categoría y abre un visor con zoom
 * (rueda, botones, doble clic, pellizco en el celular y arrastre para moverse).
 */
export function OptionsGallery({ images, alt }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="space-y-4 md:space-y-6">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Ampliar imagen ${i + 1} de ${images.length}`}
            className="group relative block w-full cursor-zoom-in overflow-hidden border border-linea bg-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${alt} (${i + 1} de ${images.length})`} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="mx-auto block h-auto w-full" />
            <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 bg-white/95 px-3 py-1.5 text-[0.7rem] font-bold tracking-[0.12em] text-bordo uppercase shadow transition-opacity md:opacity-0 md:group-hover:opacity-100">
              <Maximize2 size={13} /><T>{" Ampliar"}</T></span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-tinta-soft"><T>{"Tocá una imagen para ampliarla y hacer zoom. Los colores pueden variar levemente según la pantalla."}</T></p>
      {open !== null && <Lightbox images={images} alt={alt} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function Lightbox({ images, alt, start, onClose }: Props & { start: number; onClose: () => void }) {
  const [index, setIndex] = useState(start);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ dist: 0, scale: 1, moved: false });
  const view = useRef({ scale: 1, x: 0, y: 0 });

  const apply = useCallback((s: number, x: number, y: number) => {
    const ns = Math.min(MAX, Math.max(MIN, s));
    const box = stage.current?.getBoundingClientRect();
    // Limita el desplazamiento para que la imagen no se salga del todo.
    const lim = box ? { x: (box.width * (ns - 1)) / 2, y: (box.height * (ns - 1)) / 2 } : { x: 0, y: 0 };
    const nx = ns === 1 ? 0 : Math.min(lim.x, Math.max(-lim.x, x));
    const ny = ns === 1 ? 0 : Math.min(lim.y, Math.max(-lim.y, y));
    view.current = { scale: ns, x: nx, y: ny };
    setScale(ns);
    setPos({ x: nx, y: ny });
  }, []);

  const reset = useCallback(() => apply(1, 0, 0), [apply]);
  const go = useCallback(
    (d: number) => {
      setIndex((i) => (i + d + images.length) % images.length);
      reset();
    },
    [images.length, reset],
  );

  // Zoom centrado en un punto de la pantalla (para rueda, doble clic y pellizco).
  const zoomAt = useCallback(
    (factor: number, cx?: number, cy?: number) => {
      const { scale: s, x, y } = view.current;
      const ns = Math.min(MAX, Math.max(MIN, s * factor));
      const box = stage.current?.getBoundingClientRect();
      if (!box || cx === undefined || cy === undefined) return apply(ns, x * (ns / s), y * (ns / s));
      const ox = cx - (box.left + box.width / 2);
      const oy = cy - (box.top + box.height / 2);
      apply(ns, ox - ((ox - x) * ns) / s, oy - ((oy - y) * ns) / s);
    },
    [apply],
  );

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "+" || e.key === "=") zoomAt(1.5);
      else if (e.key === "-") zoomAt(1 / 1.5);
      else if (e.key === "0") reset();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, go, zoomAt, reset]);

  // La rueda necesita listener no pasivo para poder evitar el scroll de la página.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomAt(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX, e.clientY);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  const onPointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesture.current.moved = false;
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      gesture.current.dist = Math.hypot(a.x - b.x, a.y - b.y);
      gesture.current.scale = view.current.scale;
    }
    setDragging(true);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const p = pointers.current.get(e.pointerId);
    if (!p) return;
    const dx = e.clientX - p.x;
    const dy = e.clientY - p.y;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (gesture.current.dist) {
        const target = gesture.current.scale * (dist / gesture.current.dist);
        zoomAt(target / view.current.scale, (a.x + b.x) / 2, (a.y + b.y) / 2);
      }
      gesture.current.moved = true;
    } else if (view.current.scale > 1) {
      if (Math.abs(dx) + Math.abs(dy) > 1) gesture.current.moved = true;
      apply(view.current.scale, view.current.x + dx, view.current.y + dy);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size === 0) setDragging(false);
  };

  const onDoubleClick = (e: React.MouseEvent) => {
    if (view.current.scale > 1) reset();
    else zoomAt(2.5, e.clientX, e.clientY);
  };

  const btn = "grid size-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/25 disabled:opacity-30";

  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-black/90" role="dialog" aria-modal="true" aria-label={`${alt}, visor de imagen`}>
      <div className="flex items-center justify-between gap-3 p-3 text-white">
        <p className="px-2 text-sm">
          {index + 1} / {images.length} <span className="ml-2 hidden text-white/60 sm:inline"><T>{"Rueda, +/− o pellizco para zoom · arrastrá para moverte"}</T></span>
        </p>
        <div className="flex items-center gap-2">
          <button type="button" className={btn} onClick={() => zoomAt(1 / 1.5)} disabled={scale <= MIN} aria-label="Alejar"><Minus size={18} /></button>
          <span className="w-12 text-center text-sm tabular-nums">{Math.round(scale * 100)}%</span>
          <button type="button" className={btn} onClick={() => zoomAt(1.5)} disabled={scale >= MAX} aria-label="Acercar"><Plus size={18} /></button>
          <button type="button" className={btn} onClick={onClose} aria-label="Cerrar"><X size={20} /></button>
        </div>
      </div>

      <div
        ref={stage}
        className={`relative min-h-0 flex-1 touch-none select-none overflow-hidden ${scale > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={onDoubleClick}
        onClick={(e) => {
          if (gesture.current.moved) return;
          // Un clic fuera de la imagen cierra; sobre la imagen no hace nada (doble clic = zoom).
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[index]}
          alt={`${alt} (${index + 1} de ${images.length})`}
          draggable={false}
          className="absolute inset-0 m-auto max-h-full max-w-full object-contain"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})`, transition: dragging ? "none" : "transform 0.18s ease-out" }}
        />
      </div>

      {images.length > 1 && (
        <>
          <button type="button" className={`${btn} absolute left-3 top-1/2 -translate-y-1/2`} onClick={() => go(-1)} aria-label="Imagen anterior"><ChevronLeft size={22} /></button>
          <button type="button" className={`${btn} absolute right-3 top-1/2 -translate-y-1/2`} onClick={() => go(1)} aria-label="Imagen siguiente"><ChevronRight size={22} /></button>
        </>
      )}
    </div>
  );
}
