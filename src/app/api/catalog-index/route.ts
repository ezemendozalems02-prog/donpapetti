import { getCatalogIndex } from "@/lib/data";

export const revalidate = 300;

/** Índice liviano del catálogo para el buscador predictivo. */
export async function GET() {
  const index = await getCatalogIndex();
  return Response.json(index, { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" } });
}
