import { T } from "@/components/i18n/T";
import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Política de privacidad", alternates: { canonical: "/politica-de-privacidad" } };

export default function Page() {
  return (
    <LegalPage title="Política de privacidad">
      <p><T>{"En Don Armando respetamos tu privacidad. Esta política explica qué datos recopilamos a través del sitio y cómo los usamos."}</T></p>
      <h2><T>{"Datos que recopilamos"}</T></h2>
      <ul>
        <li><T>{"Los datos que ingresás voluntariamente en los formularios de contacto y consulta mayorista (nombre, comercio, localidad, teléfono, email y mensaje)."}</T></li>
        <li><T>{"El detalle de los productos incluidos en los pedidos que nos enviás."}</T></li>
      </ul>
      <h2><T>{"Para qué los usamos"}</T></h2>
      <p><T>{"Utilizamos estos datos exclusivamente para responder tus consultas, preparar cotizaciones y coordinar pedidos. No los vendemos ni los cedemos a terceros con fines comerciales."}</T></p>
      <h2><T>{"Cookies"}</T></h2>
      <p><T>{"No utilizamos cookies publicitarias ni de seguimiento."}</T></p>
      <h2><T>{"Tus derechos"}</T></h2>
      <p><T>{"Podés solicitar el acceso, la rectificación o la eliminación de tus datos escribiéndonos a través de la página de "}</T><Link href="/contacto"><T>{"contacto"}</T></Link><T>{". En la República Argentina, la Agencia de Acceso a la Información Pública es el órgano de control de la Ley 25.326 de Protección de Datos Personales."}</T></p>
    </LegalPage>
  );
}
