import type { SiteSettings } from "@/lib/types";

const ICONS: Record<string, React.ReactNode> = {
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" /></svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5Z" /></svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.5" /></svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-4"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>
  ),
};

export function SocialLinks({ settings, className = "", dark = false }: { settings: SiteSettings; className?: string; dark?: boolean }) {
  const links = (["instagram", "facebook", "tiktok", "linkedin"] as const).filter((k) => settings[k]);
  if (!links.length) return null;
  return (
    <ul className={`flex gap-2 ${className}`}>
      {links.map((k) => (
        <li key={k}>
          <a href={settings[k]} target="_blank" rel="noopener noreferrer" aria-label={k} className={`grid size-10 place-items-center rounded-full border transition-colors ${dark ? "border-linea text-bordo hover:bg-bordo hover:text-crema" : "border-crema/25 hover:bg-crema hover:text-bordo"}`}>
            {ICONS[k]}
          </a>
        </li>
      ))}
    </ul>
  );
}
