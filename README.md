# Don Armando

Sitio web corporativo y catálogo mayorista de **Don Armando** — papelería, regalería, papeles texturizados, sobres, cartulinas y etiquetas. *"El arte de cada detalle."*

## Qué incluye

- **Sitio institucional**: Inicio, Nosotros, Mayoristas (con formulario de cotización), Cómo comprar, Contacto, Preguntas frecuentes, Políticas comerciales, Términos y Privacidad, 404 propio.
- **Catálogo completo**: 16 categorías y 295 productos del relevamiento, cada uno con su propia URL (`/producto/papel-regalo-rococo-001`). Páginas por categoría (`/catalogo/papel-afiche`) y por familia (`/catalogo/sobres`, `/catalogo/cartulinas`).
- **Búsqueda y filtros**: buscador predictivo en el header; en el catálogo, filtros por categoría, formato, gramaje, color y presentación, orden alfabético o por código, solo destacados, contador de resultados y carga progresiva.
- **Fichas de producto**: galería con zoom, variantes con reglas de combinación (por ejemplo, gramaje → presentación en sobres blancos), otros colores de la línea, especificaciones, usos, presentaciones y productos relacionados.
- **Carrito de consultas**: se guarda en `localStorage` y arma el pedido para enviarlo por WhatsApp. Si Supabase está configurado, el pedido también queda registrado. No muestra precios inventados: si no hay precio cargado dice "Precio a consultar".
- **Panel administrativo** (`/admin`): productos (alta, edición, baja, activar, destacar, fotos, galería, especificaciones, variantes, precio y stock por variante), categorías (orden, activar, imagen), consultas y pedidos (estado y notas internas) y configuración (WhatsApp, contacto, redes, logo, fotos de marca, textos y SEO).
- **SEO**: metadata por página, Open Graph, sitemap, robots, JSON-LD (Organization, Product, BreadcrumbList, ItemList, FAQPage), páginas estáticas con ISR.
- **Preloader de marca** (CSS puro, una vez por sesión), animaciones al hacer scroll, toasts, skeletons, estados vacíos y diseño responsive.

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Supabase (Postgres, Auth, Storage, RLS) · listo para Vercel.

## Desarrollo local

```bash
npm install
npm run dev        # http://localhost:3000
```

Sin variables de entorno, el sitio funciona con el catálogo inicial (`src/lib/catalog/seed.ts`). El panel administrativo necesita Supabase.

## Configurar Supabase

1. Creá un proyecto en [Supabase](https://supabase.com).
2. En el **SQL Editor**, ejecutá `supabase/migrations/0001_schema.sql` (tablas, políticas RLS y bucket `catalog`).
3. Ejecutá `supabase/seed.sql` para cargar las 16 categorías y los 295 productos. Si cambiás `seed.ts`, regeneralo con `npm run db:seed-sql`.
4. Copiá `.env.example` a `.env.local` y completá `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
5. En **Authentication → Users**, creá el usuario administrador y dale permisos:
   ```sql
   insert into public.admins (user_id, email)
   select id, email from auth.users where email = 'TU_EMAIL';
   ```
6. Entrá a `/admin`, completá el número de WhatsApp y los datos de contacto en **Configuración**.

## Deploy en Vercel

Importá el repositorio en Vercel y cargá las mismas variables de entorno. Los cambios del panel se ven en el sitio al instante (revalidación on-demand) y, si no, cada 5 minutos como máximo.

## Pendiente de Don Armando

- **Datos de contacto** (WhatsApp, teléfono, email, dirección, horarios, redes): quedan vacíos a propósito y se cargan desde el panel. No se publicó información ficticia.
- **Fotografías**: hasta que se suba la foto real de cada producto se muestra una ilustración vectorial identificada como *imagen ilustrativa*. El hero y la página institucional aceptan fotos de campaña desde Configuración.
- **Precios y stock**: opcionales por variante. Si no se cargan, se muestra "Consultar precio" y "Disponibilidad a confirmar".
- Revisar los textos legales (son una base general) y confirmar los datos marcados como "Consultar" (por ejemplo, el formato de la cartulina bicolor y de los texturados).
