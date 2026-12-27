import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Términos y condiciones", alternates: { canonical: "/terminos-y-condiciones" } };

export default function Page() {
  return (
    <LegalPage title="Términos y condiciones">
      <p><T>{"El uso de este sitio implica la aceptación de los siguientes términos. Te recomendamos leerlos con atención."}</T></p>
      <h2><T>{"Objeto del sitio"}</T></h2>
      <p><T>{"Este sitio tiene como finalidad presentar el catálogo de productos de Don Armando y facilitar el envío de consultas y pedidos. No se realizan cobros ni transacciones en línea."}</T></p>
      <h2><T>{"Información del catálogo"}</T></h2>
      <ul>
        <li><T>{"Procuramos que la información de los productos sea precisa y esté actualizada. Las especificaciones pueden modificarse sin previo aviso."}</T></li>
        <li><T>{"Las imágenes ilustrativas y las muestras de color son referencias y no constituyen una representación exacta del producto."}</T></li>
        <li><T>{"La disponibilidad, los precios y las condiciones se confirman al responder cada consulta, según las "}</T><Link href="/politicas-comerciales"><T>{"políticas comerciales"}</T></Link>.</li>
      </ul>
      <h2><T>{"Uso del sitio"}</T></h2>
      <p><T>{"El usuario se compromete a utilizar el sitio de buena fe y a brindar información veraz en los formularios y consultas."}</T></p>
      <h2><T>{"Propiedad intelectual"}</T></h2>
      <p><T>{"Los textos, la identidad visual y los contenidos del sitio pertenecen a Don Armando o se utilizan con autorización. No pueden reproducirse sin consentimiento previo."}</T></p>
      <h2><T>{"Enlaces a terceros"}</T></h2>
      <p><T>{"El envío de pedidos se realiza mediante WhatsApp, un servicio de terceros sujeto a sus propios términos y políticas."}</T></p>
      <h2><T>{"Datos personales"}</T></h2>
      <p><T>{"El tratamiento de los datos que nos envíes se describe en la "}</T><Link href="/politica-de-privacidad"><T>{"política de privacidad"}</T></Link>.</p>
      <h2><T>{"Modificaciones"}</T></h2>
      <p><T>{"Don Armando puede actualizar estos términos. La versión vigente es la publicada en esta página."}</T></p>
    </LegalPage>
  );
}
