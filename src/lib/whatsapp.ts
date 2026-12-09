export function waLink(number: string, text: string): string {
  const n = (number || "").replace(/\D/g, "");
  const base = n ? `https://wa.me/${n}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}
