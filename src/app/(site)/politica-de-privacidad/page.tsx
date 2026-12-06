import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Política de privacidad", alternates: { canonical: "/politica-de-privacidad" } };

export default function Page() {
  return (
    <LegalPage title="Política de privacidad">
      <p>En Don Papetti respetamos tu privacidad. Esta política explica qué datos recopilamos a través del sitio y cómo los usamos.</p>
      <h2>Datos que recopilamos</h2>
      <ul>
        <li>Los datos que ingresás voluntariamente en los formularios de contacto y consulta mayorista (nombre, comercio, localidad, teléfono, email y mensaje).</li>
        <li>El detalle de los productos incluidos en los pedidos que nos enviás.</li>
      </ul>
      <h2>Para qué los usamos</h2>
      <p>Utilizamos estos datos exclusivamente para responder tus consultas, preparar cotizaciones y coordinar pedidos. No los vendemos ni los cedemos a terceros con fines comerciales.</p>
      <h2>Almacenamiento local</h2>
      <p>El contenido del carrito se guarda en el almacenamiento local de tu navegador para que no se pierda al navegar o recargar la página. No utilizamos cookies publicitarias ni de seguimiento.</p>
      <h2>Tus derechos</h2>
      <p>Podés solicitar el acceso, la rectificación o la eliminación de tus datos escribiéndonos a través de la página de <Link href="/contacto">contacto</Link>. En la República Argentina, la Agencia de Acceso a la Información Pública es el órgano de control de la Ley 25.326 de Protección de Datos Personales.</p>
    </LegalPage>
  );
}
