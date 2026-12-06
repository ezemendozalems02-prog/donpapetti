export const formatPrice = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2 }).format(n);

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
