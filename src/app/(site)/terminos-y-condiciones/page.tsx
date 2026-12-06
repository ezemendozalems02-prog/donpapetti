import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Términos y condiciones", alternates: { canonical: "/terminos-y-condiciones" } };

export default function Page() {
  return (
    <LegalPage title="Términos y condiciones">
      <p>El uso de este sitio implica la aceptación de los siguientes términos. Te recomendamos leerlos con atención.</p>
      <h2>Objeto del sitio</h2>
      <p>Este sitio tiene como finalidad presentar el catálogo de productos de Don Papetti y facilitar el envío de consultas y pedidos. No se realizan cobros ni transacciones en línea.</p>
      <h2>Información del catálogo</h2>
      <ul>
        <li>Procuramos que la información de los productos sea precisa y esté actualizada. Las especificaciones pueden modificarse sin previo aviso.</li>
        <li>Las imágenes ilustrativas y las muestras de color son referencias y no constituyen una representación exacta del producto.</li>
        <li>La disponibilidad, los precios y las condiciones se confirman al responder cada consulta, según las <Link href="/politicas-comerciales">políticas comerciales</Link>.</li>
      </ul>
      <h2>Uso del sitio</h2>
      <p>El usuario se compromete a utilizar el sitio de buena fe y a brindar información veraz en los formularios y consultas.</p>
      <h2>Propiedad intelectual</h2>
      <p>Los textos, la identidad visual y los contenidos del sitio pertenecen a Don Papetti o se utilizan con autorización. No pueden reproducirse sin consentimiento previo.</p>
      <h2>Enlaces a terceros</h2>
      <p>El envío de pedidos se realiza mediante WhatsApp, un servicio de terceros sujeto a sus propios términos y políticas.</p>
      <h2>Datos personales</h2>
      <p>El tratamiento de los datos que nos envíes se describe en la <Link href="/politica-de-privacidad">política de privacidad</Link>.</p>
      <h2>Modificaciones</h2>
      <p>Don Papetti puede actualizar estos términos. La versión vigente es la publicada en esta página.</p>
    </LegalPage>
  );
}
