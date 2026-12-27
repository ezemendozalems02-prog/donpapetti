import Image from "next/image";

export function BowMark({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} aria-hidden="true" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 15 C18 4 6 4 6 11 C6 18 18 18 24 15Z" />
      <path d="M24 15 C30 4 42 4 42 11 C42 18 30 18 24 15Z" />
      <path d="M22 16 L15 29 M26 16 L33 29" />
      <circle cx="24" cy="15" r="2.4" fill={color} />
    </svg>
  );
}

export function Logo({ logoUrl, light = false, compact = false }: { logoUrl?: string; light?: boolean; compact?: boolean }) {
  if (logoUrl) {
    return <Image src={logoUrl} alt="Don Armando" width={180} height={56} className="h-10 w-auto object-contain md:h-12" unoptimized priority />;
  }
  return (
    <span className={`flex items-center gap-2 sm:gap-2.5 ${light ? "text-crema" : "text-bordo"}`}>
      <BowMark className={compact ? "h-6 w-9" : "h-6 w-8 sm:h-7 sm:w-10"} />
      <span className="flex flex-col leading-none">
        <span className={`font-serif ${compact ? "text-[1.35rem]" : "text-[1.1rem] sm:text-[1.55rem]"} whitespace-nowrap font-semibold tracking-[0.08em] sm:tracking-[0.12em]`}>DON ARMANDO</span>
        {!compact && <span className={`mt-1 whitespace-nowrap text-[0.5rem] font-semibold uppercase tracking-[0.22em] sm:text-[0.55rem] sm:tracking-[0.38em] ${light ? "text-rosa" : "text-ciruela/80"}`}>Papeles mayoristas</span>}
      </span>
    </span>
  );
}
