import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Políticas comerciales", alternates: { canonical: "/politicas-comerciales" } };

export default function Page() {
  return (
    <LegalPage title="Políticas comerciales">
      <p>Estas políticas describen cómo funcionan las consultas y pedidos realizados a través de este sitio. Las condiciones particulares de cada operación (precios, cantidades mínimas, formas de pago, plazos y entrega) se informan y acuerdan al responder cada consulta.</p>
      <h2>Consultas y pedidos</h2>
      <ul>
        <li>El carrito de este sitio funciona como un carrito de consultas: enviar un pedido no constituye una compra ni una reserva de mercadería.</li>
        <li>Cada pedido es revisado por nuestro equipo, que responde con la información de precios, disponibilidad y condiciones vigentes.</li>
        <li>La operación se considera confirmada únicamente cuando ambas partes acuerdan sus condiciones.</li>
      </ul>
      <h2>Precios</h2>
      <p>Los precios no se publican en el sitio salvo indicación expresa. Los valores informados en una respuesta corresponden a la fecha de la cotización.</p>
      <h2>Disponibilidad</h2>
      <p>La publicación de un producto en el catálogo no garantiza su disponibilidad. La existencia de cada producto, variante y presentación se confirma al momento de la consulta.</p>
      <h2>Imágenes y colores</h2>
      <p>Las imágenes identificadas como ilustrativas no representan el diseño real del producto. Las muestras de color son referencias aproximadas y pueden variar según el lote y la pantalla.</p>
      <h2>Pago y entrega</h2>
      <p>Las formas de pago, los costos y los plazos de entrega se coordinan para cada pedido.</p>
      <h2>Cambios y devoluciones</h2>
      <p>Ante cualquier inconveniente con un pedido, comunicate con nosotros a través de los canales de contacto para analizar cada caso.</p>
    </LegalPage>
  );
}
