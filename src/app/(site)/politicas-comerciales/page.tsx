import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Políticas comerciales", alternates: { canonical: "/politicas-comerciales" } };

export default function Page() {
  return (
    <LegalPage title="Políticas comerciales">
      <p><T>{"Estas políticas describen cómo funcionan las consultas y pedidos realizados a través de este sitio. Las condiciones particulares de cada operación (precios, cantidades mínimas, formas de pago, plazos y entrega) se informan y acuerdan al responder cada consulta."}</T></p>
      <h2><T>{"Consultas y pedidos"}</T></h2>
      <ul>
        <li><T>{"Enviar una consulta o un pedido por WhatsApp no constituye una compra ni una reserva de mercadería."}</T></li>
        <li><T>{"Cada pedido es revisado por nuestro equipo, que responde con la información de precios, disponibilidad y condiciones vigentes."}</T></li>
        <li><T>{"La operación se considera confirmada únicamente cuando ambas partes acuerdan sus condiciones."}</T></li>
      </ul>
      <h2><T>{"Precios"}</T></h2>
      <p><T>{"Los precios no se publican en el sitio salvo indicación expresa. Los valores informados en una respuesta corresponden a la fecha de la cotización."}</T></p>
      <h2><T>{"Disponibilidad"}</T></h2>
      <p><T>{"La publicación de un producto en el catálogo no garantiza su disponibilidad. La existencia de cada producto, variante y presentación se confirma al momento de la consulta."}</T></p>
      <h2><T>{"Imágenes y colores"}</T></h2>
      <p><T>{"Las imágenes identificadas como ilustrativas no representan el diseño real del producto. Las muestras de color son referencias aproximadas y pueden variar según el lote y la pantalla."}</T></p>
      <h2><T>{"Pago y entrega"}</T></h2>
      <p><T>{"Las formas de pago, los costos y los plazos de entrega se coordinan para cada pedido."}</T></p>
      <h2><T>{"Cambios y devoluciones"}</T></h2>
      <p><T>{"Ante cualquier inconveniente con un pedido, comunicate con nosotros a través de los canales de contacto para analizar cada caso."}</T></p>
    </LegalPage>
  );
}
