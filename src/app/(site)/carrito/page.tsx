import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { CartView } from "@/components/cart/CartView";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Carrito de consultas",
  description: "Revisá los productos seleccionados y enviá tu pedido a Don Papetti por WhatsApp.",
  robots: { index: false },
};

export default async function CartPage() {
  const settings = await getSettings();
  return (
    <section className="paper-texture min-h-[70vh]">
      <div className="container-dp py-10 md:py-14">
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Carrito de consultas" }]} />
        <h1 className="mt-6 text-[2.6rem] leading-none text-bordo md:text-[3.8rem]">Carrito de consultas</h1>
        <p className="mt-4 max-w-2xl text-tinta-soft">Revisá tu selección, ajustá cantidades y envianos el pedido por WhatsApp. Te respondemos con precios, disponibilidad y condiciones.</p>
        <div className="mt-10">
          <CartView whatsapp={settings.whatsapp} />
        </div>
      </div>
    </section>
  );
}
