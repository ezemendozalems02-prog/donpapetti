/**
 * Inventario inicial de Don Papetti, tomado del relevamiento técnico.
 * Se usa como fuente de datos cuando Supabase no está configurado y
 * como origen del script de carga (`npm run db:seed`).
 *
 * Regla: no agregar aquí datos técnicos que no figuren en el relevamiento.
 */
import type { ArtKind, Category, OptionGroup, OptionRule, Product, Spec } from "../types";
import { colorHex } from "./colors";
import { FAMILIES } from "./families";
import { slugify } from "../slug";

export { FAMILIES };

export { slugify };

type CatInput = Omit<Category, "id" | "position" | "active" | "image">;

const CATEGORY_LIST: CatInput[] = [
  {
    number: 1,
    slug: "papel-regalo-navidad",
    name: "Papel de regalo Navidad",
    family: "regalo",
    tagline: "24 diseños temáticos para la temporada",
    description:
      "Papeles de regalo con diseños navideños en formato 100 x 70 cm, en papel obra de 70 g o ilustración de 90 g. Una colección pensada para que cada comercio llegue a diciembre con variedad de estilos: de lo clásico a lo nórdico, de lo tierno a lo divertido.",
    art: "wrap-xmas",
    accent: "#642C42",
  },
  {
    number: 2,
    slug: "papel-regalo",
    name: "Papel de regalo",
    family: "regalo",
    tagline: "76 diseños para todo el año",
    description:
      "La línea de papeles de regalo para todas las ocasiones: cumpleaños, nacimientos, celebraciones y regalos cotidianos. Formato 100 x 70 cm, en papel obra de 70 g o ilustración de 90 g, en paquetes de 25 unidades.",
    art: "wrap",
    accent: "#773B59",
  },
  {
    number: 3,
    slug: "preimpresos",
    name: "Preimpresos",
    family: "papeles",
    tagline: "Tramas impresas para invitaciones y diplomas",
    description:
      "Papeles y opalinas con tramas impresas, orientados a invitaciones, diplomas, certificados y trabajos gráficos. Disponibles en A4, A3 y tarjeta con estuche, en 90 g y 190 g.",
    art: "sheet-pattern",
    accent: "#A7AD99",
  },
  {
    number: 4,
    slug: "kraft",
    name: "Kraft",
    family: "papeles",
    tagline: "Sobres, papel y tarjetas de tono natural",
    description:
      "Sobres, papeles y tarjetas kraft para packaging, papelería de marca y presentaciones con estética natural.",
    art: "kraft",
    accent: "#B98B5E",
  },
  {
    number: 5,
    slug: "resmitas-notas",
    name: "Resmitas y notas",
    family: "papeles",
    tagline: "Resmas color y notas de papel",
    description:
      "Resmas de color en A4 y 22 x 34 cm, y notas de papel circulares y cuadradas en versiones blancas, NAT y color.",
    art: "ream",
    accent: "#D9B7BE",
  },
  {
    number: 6,
    slug: "papel-afiche",
    name: "Papel afiche",
    family: "papeles",
    tagline: "32 colores en 70 x 100 cm",
    description:
      "Papel afiche en formato 70 x 100 cm, en packs de 25 hojas. Una carta de colores amplia, con tonos clásicos, pasteles, oro, plata y Bandera Argentina.",
    art: "sheet",
    accent: "#45413F",
  },
  {
    number: 7,
    slug: "cartulina-lisa",
    name: "Cartulina lisa",
    family: "cartulinas",
    tagline: "34 colores y 10 combinaciones bicolor",
    description:
      "Cartulina lisa de 120 g en formato 44 x 63 cm. Blanca en paquetes de 50 hojas y colores en paquetes de 25 hojas por color. Incluye la línea bicolor diagonal.",
    art: "sheet",
    accent: "#773B59",
  },
  {
    number: 8,
    slug: "cartulina-bifaz",
    name: "Cartulina bifaz",
    family: "cartulinas",
    tagline: "Una cara color, otra estampada",
    description:
      "Cartulinas con una cara de color y la otra blanca con estampado, en formatos A4 y 44 x 63 cm. Modelos Lunar, Estrella, Piecitos y Corazón, en paquetes de 10 unidades por color.",
    art: "card-duo",
    accent: "#D9B7BE",
  },
  {
    number: 9,
    slug: "papel-forrar",
    name: "Papel de forrar",
    family: "papeles",
    tagline: "Lunares con acabado laqueado",
    description: "Papel de forrar en formato 50 x 70 cm con acabado con laca, en diseños de lunares de 12 colores.",
    art: "sheet-pattern",
    accent: "#A7AD99",
  },
  {
    number: 10,
    slug: "sobres-bolsa",
    name: "Sobres bolsa",
    family: "sobres",
    tagline: "Blanco 90 g y manila 80 g, 11 medidas",
    description:
      "Sobres tipo bolsa con solapa en el lado corto, en blanco 90 g y manila 80 g. Once medidas desde 125 x 190 mm hasta 370 x 450 mm, en paquetes x100 y cajas x250.",
    art: "envelope",
    accent: "#45413F",
  },
  {
    number: 11,
    slug: "sobres-bolsa-estampados",
    name: "Sobres bolsa estampados",
    family: "sobres",
    tagline: "7 grupos de estampas, 11 medidas",
    description:
      "Sobres bolsa con estampas, en paquetes de 100 unidades: 25 sobres por cada uno de los cuatro modelos del grupo, o 100 unidades de un mismo modelo.",
    art: "envelope-pattern",
    accent: "#773B59",
  },
  {
    number: 12,
    slug: "sobres-multicolor",
    name: "Sobres multicolor",
    family: "sobres",
    tagline: "25 colores en 90 g",
    description:
      "Sobres de color de 90 g en cinco formatos: Tarjeta, Cotillón, Comercial, Retrato y Participación. Packs x100 y cajas x600.",
    art: "envelope",
    accent: "#D9B7BE",
  },
  {
    number: 13,
    slug: "sobres-nat",
    name: "Sobres NAT",
    family: "sobres",
    tagline: "Papel de aspecto natural, 75 g",
    description:
      "Línea de sobres en papel de aspecto natural de 75 g, elaborado a partir de caña de azúcar. Sobres en caja x500 y sobres bolsa en pack x100 y caja x250.",
    art: "kraft",
    accent: "#A7AD99",
  },
  {
    number: 14,
    slug: "sobres-blancos",
    name: "Sobres blancos",
    family: "sobres",
    tagline: "8 formatos, de 70 g a 150 g",
    description:
      "Sobres blancos en formatos Tarjeta, Cotillón, Comercial, Retrato, CD, Participación, 16 x 16 y Oficio Inglés, con gramajes de 70 g a 150 g según el formato.",
    art: "envelope",
    accent: "#45413F",
  },
  {
    number: 15,
    slug: "metalizados",
    name: "Metalizados",
    family: "papeles",
    tagline: "Papeles, opalinas y sobres en 19 colores",
    description:
      "La línea premium de acabado metalizado: papeles de 120 g y opalinas de 240 g en A4 y A3, y sobres en cinco formatos, en 19 colores.",
    art: "metallic",
    accent: "#642C42",
  },
  {
    number: 16,
    slug: "etiquetas",
    name: "Etiquetas",
    family: "etiquetas",
    tagline: "Autoadhesivas A4 para inkjet y láser",
    description:
      "Hojas autoadhesivas A4 de papel extra blanco con adhesivo fuerte y medio corte en el reverso, para impresoras inkjet y láser. Disponibles también en versiones FLUO.",
    art: "labels",
    accent: "#773B59",
  },
];

export const SEED_CATEGORIES: Category[] = CATEGORY_LIST.map((c, i) => ({
  ...c,
  id: `cat-${String(c.number).padStart(2, "0")}`,
  image: null,
  position: i + 1,
  active: true,
}));

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

const PALETTES = [
  ["#642C42", "#F8F4EE", "#D9B7BE"],
  ["#A7AD99", "#F8F4EE", "#45413F"],
  ["#773B59", "#F3E8CF", "#C9A54C"],
  ["#20449A", "#F8F4EE", "#8CC8EC"],
  ["#C8232C", "#F8F4EE", "#2E8B45"],
  ["#EE9BB7", "#FFFFFF", "#F6D23B"],
  ["#1E5631", "#F3E8CF", "#C8232C"],
  ["#45413F", "#F8F4EE", "#C9A54C"],
  ["#22B2AE", "#FFFFFF", "#F08A24"],
  ["#6E3E9C", "#F8F4EE", "#F6CAD6"],
];

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function paletteFor(seed: string): string[] {
  return PALETTES[hash(seed) % PALETTES.length];
}

const opt = (name: string, values: string[], type?: "color"): OptionGroup => ({ name, values, ...(type ? { type } : {}) });

type Draft = {
  category: string;
  name: string;
  code?: string | null;
  slug?: string;
  short: string;
  description: string;
  highlights: string[];
  uses: string[];
  specs: Spec[];
  options?: OptionGroup[];
  rules?: OptionRule[];
  swatch?: string | null;
  palette?: string[];
  art?: ArtKind;
  tags?: string[];
  group?: string;
  featured?: boolean;
};

const drafts: Draft[] = [];

/* ------------------------------------------------------------------ */
/* Textos por tema para papeles de regalo                              */
/* ------------------------------------------------------------------ */

type Theme = { keys: string[]; mood: string; occasions: string[]; uses: string[] };

const THEMES: Theme[] = [
  {
    keys: ["bebé", "beba", "dinos bebé"],
    mood: "un diseño suave y delicado, pensado para la llegada de un bebé",
    occasions: ["nacimientos", "baby showers", "bautismos"],
    uses: ["Regalos de nacimiento y baby shower", "Envoltorios para tiendas de bebés", "Presentación de ajuares y canastas"],
  },
  {
    keys: ["cumpleaños", "happy birthday", "globos", "feliz día", "saludos", "love you", "corazones", "family", "frases"],
    mood: "un diseño celebratorio que pone el mensaje en primer plano",
    occasions: ["cumpleaños", "aniversarios", "celebraciones familiares"],
    uses: ["Regalos de cumpleaños y aniversarios", "Mostrador de regalería y librería", "Bolsas y paquetes de ocasión"],
  },
  {
    keys: ["flores", "magnolias", "amapolas", "margaritas", "flor", "decorose", "rococó", "mandalas", "plumas", "mariposas", "azulejos"],
    mood: "un diseño de estética ornamental y elegante",
    occasions: ["regalos para adultos", "fechas especiales", "detalles de boutique"],
    uses: ["Regalería y tiendas de decoración", "Envoltorio de perfumería y cosmética", "Presentación de regalos corporativos"],
  },
  {
    keys: ["rombos", "círculos", "cuadros", "rayas", "lunar", "pinceladas", "splash", "estampillas", "postales"],
    mood: "un diseño gráfico y versátil, fácil de combinar",
    occasions: ["regalos de todos los días", "ocasiones sin edad definida", "packaging de comercio"],
    uses: ["Envoltorio de uso general en mostrador", "Packaging de comercios y emprendimientos", "Forrado de cajas y presentaciones"],
  },
  {
    keys: ["unicornios", "sirenas", "hadas", "astronautas", "dinos", "safari", "juguetes", "monstruos", "chiquiheroes", "cohetes", "espacio", "galaxia", "comic", "indiecitos", "emojis", "mariquitas", "osos", "gnomo"],
    mood: "un diseño lúdico y colorido, con mucha llegada al público infantil",
    occasions: ["cumpleaños infantiles", "Día de las Infancias", "regalos para chicos"],
    uses: ["Jugueterías y librerías infantiles", "Regalos de cumpleaños infantiles", "Kits y sorpresas para chicos"],
  },
  {
    keys: ["búhos", "tucanes", "flamencos", "gatos", "capibara", "salchicha", "cebra", "leopardo", "animal", "cactus", "tropical"],
    mood: "un diseño con animales y naturaleza, simpático y lleno de personalidad",
    occasions: ["cumpleaños", "regalos informales", "detalles para amantes de los animales"],
    uses: ["Regalerías y tiendas de diseño", "Pet shops y tiendas temáticas", "Envoltorio de regalos informales"],
  },
  {
    keys: ["pelotas", "champion", "camuflado", "rock", "bigotes", "combis", "motos", "cerveza", "playstation", "vintage"],
    mood: "un diseño de impronta urbana y desenfadada",
    occasions: ["regalos para adolescentes y adultos", "Día del Padre", "cumpleaños"],
    uses: ["Regalos para hombres y adolescentes", "Tiendas de indumentaria y deportes", "Envoltorio de regalos temáticos"],
  },
];

const DEFAULT_THEME: Theme = {
  keys: [],
  mood: "un diseño con identidad propia",
  occasions: ["regalos de todo el año", "fechas especiales", "presentaciones de comercio"],
  uses: ["Envoltorio en mostrador", "Regalería y librería", "Presentación de productos"],
};

function themeFor(name: string): Theme {
  const n = name.toLowerCase();
  return THEMES.find((t) => t.keys.some((k) => n.includes(k))) ?? DEFAULT_THEME;
}

const XMAS_MOODS: Record<string, string> = {
  fun: "alegre y desenfadado",
  arbolitos: "clásico y luminoso",
  nórdica: "de inspiración escandinava, sobrio y cálido",
  escocés: "tradicional, con trama escocesa",
  belén: "con un enfoque tradicional y artesanal",
  federal: "con identidad local",
  michi: "tierno y divertido",
  tierna: "tierno, ideal para los más chicos",
  frases: "con mensajes que acompañan el regalo",
  estampillas: "de espíritu vintage",
  borlas: "decorativo y festivo",
};

function xmasMood(name: string): string {
  const n = name.toLowerCase();
  for (const [k, v] of Object.entries(XMAS_MOODS)) if (n.includes(k)) return v;
  return "festivo y fácil de combinar";
}

const WRAP_OPTIONS = [opt("Material", ["Obra 70 g", "Ilustración 90 g"]), opt("Presentación", ["Paquete x25"])];
const WRAP_SPECS: Spec[] = [
  { label: "Formato", value: "100 x 70 cm" },
  { label: "Presentación", value: "Paquete x25 unidades" },
  { label: "Material", value: "Papel obra o papel ilustración" },
  { label: "Gramajes disponibles", value: "70 g (obra) · 90 g (ilustración)" },
];

/* 01 — Navidad ------------------------------------------------------ */
const XMAS = [
  "Navidad Fun", "Navidad Arbolitos", "Navidad Círculos", "Navidad Cuadros", "Expreso Polar", "Renos",
  "Tierna Navidad", "Muérdagos", "Papá Noel", "Navidad Nórdica", "Frases", "Muñeco de Nieve", "Ho Ho Ho",
  "Navidad Estampillas", "Borlas", "Navidad Escocés", "Navidad Estrellas", "Rayas Rojo y Verde",
  "Navidad Feliz", "Belén Patchwork", "Borlas Azules", "Estrella Federal", "Pino y Eucalipto", "Michi Noel",
];
const XMAS_PALETTES = [
  ["#C8232C", "#F8F4EE", "#1E5631"],
  ["#1E5631", "#F3E8CF", "#C9A54C"],
  ["#642C42", "#F8F4EE", "#C9A54C"],
  ["#1C2C5B", "#F8F4EE", "#BFC3C7"],
];
XMAS.forEach((name, i) => {
  const code = `N${String(i + 1).padStart(2, "0")}`;
  const mood = xmasMood(name);
  const display = name.toLowerCase().startsWith("navidad") ? name : `Navidad ${name}`;
  drafts.push({
    category: "papel-regalo-navidad",
    name: `Papel de regalo ${display}`,
    code,
    slug: `papel-regalo-${slugify(name)}-${code.toLowerCase()}`,
    short: `Diseño navideño “${name}”, de estilo ${mood}. Pliego 100 x 70 cm en paquete x25.`,
    description: `“${name}” es uno de los 24 diseños de la colección navideña de Don Papetti: un papel de estilo ${mood} para envolver los regalos de la temporada. Se presenta en pliegos de 100 x 70 cm y en paquetes de 25 unidades, y puede elegirse en papel obra de 70 g, liviano y práctico para el mostrador, o en papel ilustración de 90 g, de mayor cuerpo y terminación.`,
    highlights: [
      "Diseño exclusivo de la colección navideña",
      "Pliego de 100 x 70 cm",
      "Dos opciones de papel: obra 70 g o ilustración 90 g",
      "Paquete x25 unidades",
    ],
    uses: ["Envoltorio de regalos navideños en mostrador", "Regalerías, jugueterías y librerías en temporada", "Presentación de canastas y regalos empresariales de fin de año"],
    specs: WRAP_SPECS,
    options: WRAP_OPTIONS,
    palette: XMAS_PALETTES[i % XMAS_PALETTES.length],
    art: "wrap-xmas",
    tags: ["navidad", "papel de regalo", "fiestas", name.toLowerCase()],
    featured: code === "N10",
  });
});

/* 02 — Papel de regalo ---------------------------------------------- */
const WRAPS = [
  "Rococó", "Pelotas", "Búhos", "Frases", "Mandalas", "Animal Print", "Lunar Arcoíris", "Emojis", "Mariquitas",
  "Mamushkas", "Globos", "Cumpleaños", "Happy Birthday", "Camuflado Verde", "Cactus", "Postales", "Tropical",
  "Flamencos", "Tucanes", "Rock", "Bigotes", "Estampillas", "Combis", "Family", "Camuflado Azul", "Champion",
  "Rayas Vintage", "Mariposas", "Donas", "Unicornios", "Motos Vespa", "Rombos", "Círculos", "Cuadros", "Flores",
  "Decorose", "Bebé Boho Celeste", "Beba Boho Rosa", "Dinos Bebé", "Safari", "Astronautas", "Sirenas",
  "Gatos y Perros", "Saludos", "Galaxia Noche", "Galaxia Pastel", "Comic", "Hadas", "Indiecitos Rosa",
  "Osos Winter", "Azulejos", "Cerveza", "Juguetes", "Monstruos", "Corazones", "Plumas", "Capibara", "Feliz Día",
  "Cebra", "Lady Leopardo", "Ojo Turco", "Magnolias", "Amapolas", "Pinceladas", "Flor Fucsia Oro",
  "Flor Azul Oro", "Margaritas", "Rayas LGTB", "Espacio", "Chiquiheroes", "Playstation", "Cohetes",
  "Gnomo Motoquero", "Splash", "Love You", "Salchicha",
];
const FEATURED_WRAPS = new Set(["001", "028", "062", "035", "030"]);
WRAPS.forEach((name, i) => {
  const code = String(i + 1).padStart(3, "0");
  const t = themeFor(name);
  drafts.push({
    category: "papel-regalo",
    name: `Papel de regalo ${name}`,
    code,
    slug: `papel-regalo-${slugify(name)}-${code}`,
    short: `Diseño “${name}”: ${t.mood}. Pliego 100 x 70 cm, paquete x25.`,
    description: `El diseño “${name}” (código ${code}) es ${t.mood}. Funciona especialmente bien para ${t.occasions.join(", ")}. Se comercializa en pliegos de 100 x 70 cm, en paquetes de 25 unidades, y puede pedirse en papel obra de 70 g o en papel ilustración de 90 g, según la terminación que busque tu comercio.`,
    highlights: [
      `Diseño ${name}, código ${code}`,
      "Pliego de 100 x 70 cm",
      "Papel obra 70 g o ilustración 90 g",
      "Paquete x25 unidades",
    ],
    uses: t.uses,
    specs: WRAP_SPECS,
    options: WRAP_OPTIONS,
    palette: paletteFor(name),
    art: "wrap",
    tags: ["papel de regalo", name.toLowerCase(), ...t.occasions],
    featured: FEATURED_WRAPS.has(code),
  });
});

/* 03 — Preimpresos -------------------------------------------------- */
const PRE_COLORS = ["Azul", "Rosa", "Lila", "Oliva", "Verde", "Marrón", "Gris"];
const PRE_TRAMAS = [
  "Nevada", "Sombras", "Nubes", "Melange", "Pliegues", "Animal", "Batik", "Plumas", "Cuore", "Sépalos", "Natura",
  "Pelitos Tiza", "Pelitos Maíz",
];
const PRE_FORMATS = ["A4 (210 x 297 mm)", "A3 (420 x 297 mm)", "Tarjeta con estuche (55 x 95 mm)"];
const PRE_RULES: OptionRule[] = [
  { if: { Formato: ["Tarjeta con estuche (55 x 95 mm)"] }, then: { Presentación: ["Caja x100"] } },
  { if: { Formato: ["A4 (210 x 297 mm)", "A3 (420 x 297 mm)"] }, then: { Presentación: ["Pack x10", "Pack x50", "Pack x100"] } },
];
PRE_TRAMAS.forEach((trama, i) => {
  drafts.push({
    category: "preimpresos",
    name: `Preimpreso trama ${trama}`,
    code: null,
    slug: `preimpreso-trama-${slugify(trama)}`,
    short: `Papel y opalina con trama ${trama} impresa, para invitaciones, diplomas y certificados.`,
    description: `La trama ${trama} aporta textura visual a invitaciones, diplomas, certificados y trabajos gráficos sin necesidad de imprimir fondos. Se ofrece sobre siete colores base (azul, rosa, lila, oliva, verde, marrón y gris), en formatos A4, A3 y tarjeta con estuche, y en gramajes de 90 g y 190 g. La disponibilidad de cada combinación de color, formato y gramaje se confirma al momento de la consulta.`,
    highlights: ["Trama impresa lista para personalizar", "7 colores base", "A4, A3 y tarjeta con estuche", "Gramajes de 90 g y 190 g"],
    uses: ["Invitaciones y tarjetas", "Diplomas y certificados", "Trabajos gráficos e imprentas"],
    specs: [
      { label: "Trama", value: trama },
      { label: "Formatos", value: "A4 210 x 297 mm · A3 420 x 297 mm · Tarjeta con estuche 55 x 95 mm" },
      { label: "Gramajes", value: "90 g · 190 g" },
      { label: "Presentaciones", value: "Packs de 10, 50 y 100 · Tarjeta con estuche: caja x100" },
      { label: "Colores base", value: PRE_COLORS.join(", ") },
    ],
    options: [
      opt("Color", PRE_COLORS, "color"),
      opt("Formato", PRE_FORMATS),
      opt("Gramaje", ["90 g", "190 g"]),
      opt("Presentación", ["Pack x10", "Pack x50", "Pack x100", "Caja x100"]),
    ],
    rules: PRE_RULES,
    palette: [colorHex(PRE_COLORS[i % PRE_COLORS.length])!, "#F8F4EE", "#FFFFFF"],
    art: "sheet-pattern",
    tags: ["preimpreso", "trama", trama.toLowerCase(), "invitaciones", "diplomas", "opalina"],
    group: "preimpresos-tramas",
    featured: trama === "Nubes",
  });
});
["Telado", "Foca", "Cuadrille", "Lineal"].forEach((tex, i) => {
  drafts.push({
    category: "preimpresos",
    name: `Preimpreso texturado ${tex} 190 g`,
    code: null,
    slug: `preimpreso-texturado-${slugify(tex)}`,
    short: `Papel texturado ${tex} de 190 g, con relieve visible al tacto.`,
    description: `El texturado ${tex} suma una superficie con carácter a piezas que necesitan presencia: tarjetas, invitaciones, diplomas y papelería institucional. Tiene un gramaje de 190 g. Consultá formatos, colores y presentaciones disponibles para esta textura.`,
    highlights: [`Textura ${tex}`, "Gramaje 190 g", "Terminación con relieve"],
    uses: ["Invitaciones y tarjetería fina", "Diplomas y certificados", "Papelería institucional"],
    specs: [
      { label: "Textura", value: tex },
      { label: "Gramaje", value: "190 g" },
      { label: "Formatos", value: "Consultar disponibilidad" },
    ],
    options: [opt("Formato", PRE_FORMATS.slice(0, 2))],
    palette: ["#F3E8CF", "#FFFFFF", PALETTES[i][0]],
    art: "sheet-pattern",
    tags: ["texturado", tex.toLowerCase(), "190 g", "preimpreso"],
    group: "preimpresos-texturados",
  });
});

/* 04 — Kraft -------------------------------------------------------- */
drafts.push(
  {
    category: "kraft",
    name: "Sobres kraft 120 g",
    code: null,
    slug: "sobres-kraft-120g",
    short: "Sobres kraft de 120 g en cuatro medidas, en pack x100 o caja x400.",
    description:
      "Sobres de papel kraft de 120 g, con el tono natural que distingue al packaging artesanal y a la papelería de marca. Se ofrecen en cuatro medidas, desde 7,5 x 10,5 cm hasta 12,5 x 19 cm, en packs de 100 o cajas de 400 unidades.",
    highlights: ["Papel kraft 120 g", "4 medidas", "Pack x100 o caja x400"],
    uses: ["Packaging de emprendimientos", "Tarjetas, semillas y pequeños productos", "Papelería de marca con estética natural"],
    specs: [
      { label: "Gramaje", value: "120 g" },
      { label: "Medidas", value: "7,5 x 10,5 · 9,5 x 12,5 · 11,4 x 16,2 · 12,5 x 19 cm" },
      { label: "Presentaciones", value: "Pack x100 · Caja x400" },
    ],
    options: [
      opt("Medida", ["7,5 x 10,5 cm", "9,5 x 12,5 cm", "11,4 x 16,2 cm", "12,5 x 19 cm"]),
      opt("Presentación", ["Pack x100", "Caja x400"]),
    ],
    swatch: "#B98B5E",
    art: "envelope",
    tags: ["kraft", "sobres", "natural", "packaging"],
    featured: true,
  },
  {
    category: "kraft",
    name: "Papel kraft",
    code: null,
    slug: "papel-kraft",
    short: "Papel kraft en A4, A3 y hoja de 85 x 120 cm, en 80, 125 y 220 g.",
    description:
      "Papel kraft para envolver, embalar, ilustrar o imprimir. Disponible en A4, A3 y en hoja de 85 x 120 cm, con gramajes de 80 g, 125 g y 220 g. Las cantidades por pack varían según el formato: indicá en tu consulta el formato y el gramaje que necesitás.",
    highlights: ["3 formatos: A4, A3 y 85 x 120 cm", "Gramajes 80, 125 y 220 g", "Packs según formato"],
    uses: ["Envoltorio y embalaje", "Packaging y etiquetado de marca", "Manualidades e ilustración"],
    specs: [
      { label: "Formatos", value: "A4 · A3 · Hoja 85 x 120 cm" },
      { label: "Gramajes", value: "80 g · 125 g · 220 g" },
      { label: "Presentación", value: "Packs de distintas cantidades según formato" },
    ],
    options: [opt("Formato", ["A4", "A3", "Hoja 85 x 120 cm"]), opt("Gramaje", ["80 g", "125 g", "220 g"])],
    swatch: "#B98B5E",
    art: "kraft",
    tags: ["kraft", "papel madera", "embalaje"],
  },
  {
    category: "kraft",
    name: "Tarjeta kraft con estuche",
    code: null,
    slug: "tarjeta-kraft-con-estuche",
    short: "Tarjetas kraft de 55 x 95 mm y 220 g en caja plástica x100.",
    description:
      "Tarjetas kraft de 55 x 95 mm y 220 g, presentadas en caja plástica de 100 unidades. Una base natural y resistente para tarjetas personales, etiquetas colgantes o tarjetas de agradecimiento.",
    highlights: ["Medida 55 x 95 mm", "Gramaje 220 g", "Caja plástica x100"],
    uses: ["Tarjetas personales y de agradecimiento", "Etiquetas colgantes para regalos", "Tarjetas de precio y packaging"],
    specs: [
      { label: "Medida", value: "55 x 95 mm" },
      { label: "Gramaje", value: "220 g" },
      { label: "Presentación", value: "Caja plástica x100" },
    ],
    options: [opt("Presentación", ["Caja plástica x100"])],
    swatch: "#B98B5E",
    art: "kraft",
    tags: ["kraft", "tarjetas", "estuche"],
  },
);

/* 05 — Resmitas y notas --------------------------------------------- */
drafts.push(
  {
    category: "resmitas-notas",
    name: "Notas de papel",
    code: null,
    slug: "notas-de-papel",
    short: "Notas circulares y cuadradas de 9 x 9 cm, en blanco, NAT, color clásico y color glam.",
    description:
      "Taquitos de notas de papel en dos formas: circulares y cuadradas de 9 x 9 cm. Se ofrecen en cuatro líneas: blancas, NAT de aspecto natural, color clásico y color glam, para escritorio, mostrador o kits de regalo.",
    highlights: ["Circulares o cuadradas 9 x 9 cm", "Líneas blanca, NAT, clásica y glam"],
    uses: ["Escritorio y oficina", "Venta en librerías", "Kits de regalo y merchandising"],
    specs: [
      { label: "Formas", value: "Circular · Cuadrada 9 x 9 cm" },
      { label: "Líneas", value: "Blancas · NAT · Color clásico · Color glam" },
    ],
    options: [opt("Forma", ["Circular", "Cuadrada 9 x 9 cm"]), opt("Línea", ["Blanca", "NAT", "Color clásico", "Color glam"])],
    palette: ["#F6D23B", "#EE9BB7", "#8CC8EC"],
    art: "notes",
    tags: ["notas", "taco", "papel", "escritorio"],
  },
  {
    category: "resmitas-notas",
    name: "Resma color clásica 80 g",
    code: null,
    slug: "resma-color-clasica",
    short: "Resma de color 80 g en rosa, celeste, amarillo y verde. A4 o 22 x 34 cm.",
    description:
      "Papel de color de 80 g en los tonos clásicos: rosa, celeste, amarillo y verde. Disponible en A4 y en 22 x 34 cm, en presentaciones de 500 y 100 hojas, para impresión, fotocopiado, folletería y trabajos escolares.",
    highlights: ["80 g", "4 colores clásicos", "A4 o 22 x 34 cm", "500 o 100 hojas"],
    uses: ["Impresión y fotocopiado", "Folletería y avisos", "Trabajos escolares"],
    specs: [
      { label: "Gramaje", value: "80 g" },
      { label: "Formatos", value: "A4 · 22 x 34 cm" },
      { label: "Presentaciones", value: "500 hojas · 100 hojas" },
    ],
    options: [
      opt("Color", ["Rosa", "Celeste", "Amarillo", "Verde"], "color"),
      opt("Formato", ["A4", "22 x 34 cm"]),
      opt("Presentación", ["500 hojas", "100 hojas"]),
    ],
    palette: ["#EE9BB7", "#8CC8EC", "#F6D23B"],
    art: "ream",
    tags: ["resma", "papel color", "a4", "oficio"],
    group: "resmas",
  },
  {
    category: "resmitas-notas",
    name: "Resma color glam 80 g",
    code: null,
    slug: "resma-color-glam",
    short: "Resma de color 80 g en naranja, lila, verde agua y verde manzana.",
    description:
      "La versión glam de la resma de color: naranja, lila, verde agua y verde manzana, en 80 g. Formatos A4 y 22 x 34 cm, en presentaciones de 500 y 100 hojas, para piezas que necesitan destacarse.",
    highlights: ["80 g", "4 colores glam", "A4 o 22 x 34 cm", "500 o 100 hojas"],
    uses: ["Folletería llamativa", "Señalética y avisos de comercio", "Manualidades"],
    specs: [
      { label: "Gramaje", value: "80 g" },
      { label: "Formatos", value: "A4 · 22 x 34 cm" },
      { label: "Presentaciones", value: "500 hojas · 100 hojas" },
    ],
    options: [
      opt("Color", ["Naranja", "Lila", "Verde Agua", "Manzana"], "color"),
      opt("Formato", ["A4", "22 x 34 cm"]),
      opt("Presentación", ["500 hojas", "100 hojas"]),
    ],
    palette: ["#EE7A2F", "#BBA2D6", "#7FCDBB"],
    art: "ream",
    tags: ["resma", "papel color", "glam", "a4"],
    group: "resmas",
  },
);

/* 06 — Papel afiche ------------------------------------------------- */
const AFICHE = [
  "Blanco", "Crema", "Piel", "Amarillo", "Naranja", "Rosa Bebé", "Rosa", "Fucsia", "Rojo", "Lila", "Violeta", "Azul",
  "Cyan", "Celeste", "Turquesa", "Manzana", "Verde", "Verde Inglés", "Bordó", "Negro", "Marrón", "Gris",
  "Marrón Claro", "Durazno", "Malva", "Menta", "Lima", "Cielo", "Pistacho",
];
const afiche = [...AFICHE.map((c, i) => ({ c, code: String(i + 1).padStart(2, "0") })), { c: "Oro", code: null }, { c: "Plata", code: null }, { c: "Bandera Argentina", code: null }];
afiche.forEach(({ c, code }) => {
  const special = code === null;
  drafts.push({
    category: "papel-afiche",
    name: `Papel afiche ${c}`,
    code,
    slug: `papel-afiche-${slugify(c)}`,
    short: `Papel afiche color ${c.toLowerCase()}, 70 x 100 cm, pack x25 hojas.`,
    description: special
      ? `El papel afiche ${c} es una de las opciones especiales de la carta, pensada para actos, fechas patrias, decoración y trabajos escolares que necesitan un acabado distintivo. Formato 70 x 100 cm, en packs de 25 hojas.`
      : `Papel afiche color ${c.toLowerCase()} (código ${code}), en formato 70 x 100 cm y packs de 25 hojas. Forma parte de una carta de 29 colores que permite resolver carteleras, láminas escolares, decoración y señalética con un mismo proveedor.`,
    highlights: ["Formato 70 x 100 cm", "Pack x25 hojas", special ? "Color especial" : `Código de color ${code}`],
    uses: ["Láminas y trabajos escolares", "Carteleras y señalética", "Decoración de eventos y vidrieras"],
    specs: [
      { label: "Color", value: c },
      { label: "Formato", value: "70 x 100 cm" },
      { label: "Presentación", value: "Pack x25 hojas" },
    ],
    options: [opt("Presentación", ["Pack x25 hojas"])],
    swatch: colorHex(c),
    art: "sheet",
    tags: ["afiche", "papel afiche", c.toLowerCase(), "escolar"],
    group: "papel-afiche",
    featured: c === "Bordó",
  });
});

/* 07 — Cartulina lisa ----------------------------------------------- */
const LISA = [
  "Blanco", "Crema Pastel", "Piel Pastel", "Amarillo", "Amapola", "Naranja", "Rosa Bebé Pastel", "Rosa", "Fucsia",
  "Coral", "Rojo", "Lila", "Violeta", "Azul", "Cyan", "Celeste", "Aqua Pastel", "Manzana", "Verde", "Verde Inglés",
  "Bordó", "Negro", "Marrón", "Gris", "Marrón Claro", "Durazno Pastel", "Malva Pastel", "Verde Menta Pastel",
  "Verde Lima Pastel", "Cielo Pastel", "Pistacho",
];
const lisa = [...LISA.map((c, i) => ({ c, code: String(i + 1).padStart(2, "0") })), { c: "Bandera Argentina", code: null }, { c: "Oro", code: null }, { c: "Plata", code: null }];
lisa.forEach(({ c, code }) => {
  const white = c === "Blanco";
  const pack = white ? "Paquete x50 hojas" : "Paquete x25 hojas";
  drafts.push({
    category: "cartulina-lisa",
    name: `Cartulina lisa ${c}`,
    code,
    slug: `cartulina-lisa-${slugify(c)}`,
    short: `Cartulina lisa ${c.toLowerCase()} de 120 g, 44 x 63 cm. ${pack}.`,
    description: `Cartulina lisa color ${c.toLowerCase()}${code ? ` (código ${code})` : ""}, de 120 g y formato 44 x 63 cm. ${white ? "La versión blanca se presenta en paquetes de 50 hojas." : "Se presenta en paquetes de 25 hojas del mismo color."} Una base firme para manualidades, trabajos escolares, tarjetería y decoración.`,
    highlights: ["Gramaje 120 g", "Formato 44 x 63 cm", pack],
    uses: ["Trabajos escolares y manualidades", "Tarjetería y souvenirs", "Decoración y carteleras"],
    specs: [
      { label: "Color", value: c },
      { label: "Formato", value: "44 x 63 cm" },
      { label: "Gramaje", value: "120 g" },
      { label: "Presentación", value: pack },
    ],
    options: [opt("Presentación", [pack])],
    swatch: colorHex(c),
    art: "sheet",
    tags: ["cartulina", "cartulina lisa", c.toLowerCase(), "120 g"],
    group: "cartulina-lisa",
    featured: c === "Rosa",
  });
});
const BICOLOR = [
  "Verde/Amarillo", "Manzana/Naranja", "Azul/Celeste", "Azul/Rojo", "Azul/Amarillo", "Rosa/Fucsia", "Aqua/Gris",
  "Salmón/Celeste", "Rosa/Amarillo", "Aqua/Lavanda",
];
BICOLOR.forEach((pair, i) => {
  const code = `C${String(i + 1).padStart(2, "0")}`;
  const [a, b] = pair.split("/");
  drafts.push({
    category: "cartulina-lisa",
    name: `Cartulina bicolor diagonal ${a} / ${b}`,
    code,
    slug: `cartulina-bicolor-${slugify(a)}-${slugify(b)}-${code.toLowerCase()}`,
    short: `Cartulina bicolor con división diagonal en ${a.toLowerCase()} y ${b.toLowerCase()}.`,
    description: `La cartulina bicolor diagonal combina ${a.toLowerCase()} y ${b.toLowerCase()} en una misma hoja, separados en diagonal. Resuelve en una sola pieza fondos, carteleras y trabajos que necesitan dos colores. Consultá formato y presentación disponibles.`,
    highlights: [`Combinación ${a} / ${b}`, "División diagonal", `Código ${code}`],
    uses: ["Carteleras y láminas", "Trabajos escolares", "Decoración"],
    specs: [
      { label: "Colores", value: `${a} / ${b}` },
      { label: "Diseño", value: "Bicolor diagonal" },
      { label: "Formato y presentación", value: "Consultar" },
    ],
    palette: [colorHex(a) ?? "#ccc", colorHex(b) ?? "#eee"],
    art: "card-duo",
    tags: ["cartulina", "bicolor", "diagonal", a.toLowerCase(), b.toLowerCase()],
    group: "cartulina-bicolor",
  });
});

/* 08 — Cartulina bifaz ---------------------------------------------- */
const BIFAZ: [string, string[]][] = [
  ["Lunar", ["Naranja", "Amarillo", "Manzana", "Verde", "Azul", "Celeste", "Violeta", "Fucsia", "Rosa", "Rojo", "Negro", "Plata", "Oro"]],
  ["Estrella", ["Naranja", "Amarillo", "Manzana", "Verde", "Azul", "Celeste", "Violeta", "Fucsia", "Rosa", "Rojo", "Negro", "Plata", "Oro"]],
  ["Piecitos", ["Violeta", "Manzana", "Celeste", "Rosa", "Plata", "Oro"]],
  ["Corazón", ["Violeta", "Fucsia", "Rosa", "Rojo"]],
];
let bifazN = 0;
BIFAZ.forEach(([model, colors]) => {
  colors.forEach((c) => {
    bifazN++;
    const code = String(bifazN).padStart(3, "0");
    drafts.push({
      category: "cartulina-bifaz",
      name: `Cartulina bifaz ${model} ${c}`,
      code,
      slug: `cartulina-bifaz-${slugify(model)}-${slugify(c)}-${code}`,
      short: `Cara ${c.toLowerCase()} y dorso blanco con estampa ${model.toLowerCase()}. A4 o 44 x 63 cm.`,
      description: `Cartulina bifaz del modelo ${model}: una cara en color ${c.toLowerCase()} y la otra blanca con estampado de ${model.toLowerCase() === "piecitos" ? "piecitos" : model.toLowerCase() === "corazón" ? "corazones" : model.toLowerCase() === "lunar" ? "lunares" : "estrellas"}. Permite trabajar las dos caras en tarjetas, souvenirs y manualidades. Formatos A4 y 44 x 63 cm, en paquetes de 10 unidades por color.`,
      highlights: [`Modelo ${model}`, `Cara color ${c}`, "A4 o 44 x 63 cm", "Paquete x10 por color"],
      uses: ["Tarjetas y souvenirs", "Manualidades y scrapbooking", "Decoración de eventos"],
      specs: [
        { label: "Modelo", value: model },
        { label: "Color", value: c },
        { label: "Formatos", value: "A4 · 44 x 63 cm" },
        { label: "Presentación", value: "Paquete x10 unidades por color" },
        { label: "Construcción", value: "Una cara color, otra blanca estampada" },
      ],
      options: [opt("Formato", ["A4", "44 x 63 cm"]), opt("Presentación", ["Paquete x10"])],
      swatch: colorHex(c),
      art: "card-duo",
      tags: ["cartulina", "bifaz", model.toLowerCase(), c.toLowerCase()],
      group: `bifaz-${slugify(model)}`,
      featured: code === "035",
    });
  });
});

/* 09 — Papel de forrar ---------------------------------------------- */
const FORRAR = ["Naranja", "Amarillo", "Manzana", "Verde", "Azul", "Celeste", "Lila", "Fucsia", "Rosa", "Rojo", "Negro", "Naranja fondo blanco"];
FORRAR.forEach((c, i) => {
  const code = String(i + 1).padStart(3, "0");
  drafts.push({
    category: "papel-forrar",
    name: `Papel de forrar lunares ${c}`,
    code,
    slug: `papel-forrar-lunares-${slugify(c)}-${code}`,
    short: `Papel de forrar con lunares ${c.toLowerCase()}, 50 x 70 cm, acabado con laca.`,
    description: `Papel de forrar con diseño de lunares en ${c.toLowerCase()}, en formato 50 x 70 cm y con acabado con laca. Una opción clásica y prolija para forrar cuadernos, carpetas y cajas.`,
    highlights: ["Formato 50 x 70 cm", "Acabado con laca", `Lunares ${c}`],
    uses: ["Forrado de cuadernos y libros", "Forrado de cajas y carpetas", "Temporada escolar en librerías"],
    specs: [
      { label: "Diseño", value: `Lunares ${c}` },
      { label: "Formato", value: "50 x 70 cm" },
      { label: "Acabado", value: "Con laca" },
    ],
    swatch: colorHex(c.split(" ")[0]),
    art: "sheet-pattern",
    tags: ["forrar", "lunares", "escolar", c.toLowerCase()],
    group: "papel-forrar",
  });
});

/* 10 — Sobres bolsa ------------------------------------------------- */
const BOLSA_SIZES = ["125 x 190 mm", "130 x 250 mm", "160 x 230 mm", "190 x 240 mm", "200 x 280 mm", "230 x 325 mm", "240 x 300 mm", "250 x 350 mm", "270 x 370 mm", "300 x 400 mm", "370 x 450 mm"];
(
  [
    ["Blanco", "90 g", "#FBFAF7"],
    ["Manila", "80 g", "#E3C98F"],
  ] as const
).forEach(([mat, g, sw]) => {
  drafts.push({
    category: "sobres-bolsa",
    name: `Sobre bolsa ${mat.toLowerCase()} ${g}`,
    code: null,
    slug: `sobre-bolsa-${slugify(mat)}-${slugify(g)}`,
    short: `Sobre tipo bolsa ${mat.toLowerCase()} ${g}, solapa en el lado corto. 11 medidas.`,
    description: `Sobre tipo bolsa en papel ${mat.toLowerCase()} de ${g}, con solapa en el lado corto. Se ofrece en once medidas, desde 125 x 190 mm hasta 370 x 450 mm, para documentación, envíos y archivo. Presentaciones en paquete x100 y caja x250.`,
    highlights: [`Papel ${mat.toLowerCase()} ${g}`, "Solapa en el lado corto", "11 medidas", "Paquete x100 o caja x250"],
    uses: ["Documentación y archivo", "Envíos y correspondencia", "Oficinas, estudios e instituciones"],
    specs: [
      { label: "Material", value: `${mat} ${g}` },
      { label: "Tipo", value: "Bolsa, solapa en el lado corto" },
      { label: "Medidas", value: BOLSA_SIZES.join(" · ") },
      { label: "Presentaciones", value: "Paquete x100 · Caja x250" },
    ],
    options: [opt("Medida", BOLSA_SIZES), opt("Presentación", ["Paquete x100", "Caja x250"])],
    swatch: sw,
    art: "envelope",
    tags: ["sobre", "bolsa", mat.toLowerCase(), "oficina"],
    group: "sobres-bolsa",
    featured: mat === "Manila",
  });
});

/* 11 — Sobres bolsa estampados -------------------------------------- */
const EST_SIZES = ["70 x 110 mm", "90 x 90 mm", "100 x 150 mm", "120 x 190 mm", "140 x 210 mm", "160 x 230 mm", "200 x 280 mm", "240 x 300 mm", "270 x 370 mm", "300 x 400 mm", "370 x 450 mm"];
const EST_GROUPS: [string, string[]][] = [
  ["H1", ["Camuflado", "Bigotes", "Camu Azul", "Pelotas"]],
  ["H2", ["Champion", "Rayas", "Estampillas", "Family"]],
  ["M1", ["Rococó", "Decorose", "Postales", "Mamushkas"]],
  ["M2", ["Búhos", "Tucanes", "Flamencos", "Mariposas"]],
  ["G1", ["Donas", "Plumas", "Motos Vespa", "Combis"]],
  ["G2", ["Mandalas", "Rombos", "Círculos", "Cuadros"]],
  ["G3", ["Tropical", "Mariquitas", "Animal Print", "Flores"]],
];
EST_GROUPS.forEach(([g, models], i) => {
  drafts.push({
    category: "sobres-bolsa-estampados",
    name: `Sobres bolsa estampados grupo ${g}`,
    code: g,
    slug: `sobres-bolsa-estampados-grupo-${g.toLowerCase()}`,
    short: `Estampas ${models.join(", ")}. Paquete x100 surtido o de un mismo modelo.`,
    description: `El grupo ${g} reúne las estampas ${models.slice(0, 3).join(", ")} y ${models[3]}. Cada paquete de 100 sobres se compone de 25 unidades por modelo; también es posible pedir las 100 unidades de un mismo modelo. Disponible en once medidas, desde 70 x 110 mm hasta 370 x 450 mm.`,
    highlights: [`Grupo ${g}: ${models.join(", ")}`, "Paquete x100 (25 por modelo)", "Opción de 100 de un mismo modelo", "11 medidas"],
    uses: ["Packaging de tiendas y emprendimientos", "Envío de productos pequeños", "Bolsitas de regalo y souvenirs"],
    specs: [
      { label: "Estampas del grupo", value: models.join(", ") },
      { label: "Presentación", value: "Paquete x100 (25 unidades por modelo o 100 de un mismo modelo)" },
      { label: "Medidas", value: EST_SIZES.join(" · ") },
    ],
    options: [opt("Medida", EST_SIZES), opt("Composición", ["Surtido: 25 de cada modelo", ...models.map((m) => `100 unidades ${m}`)])],
    palette: paletteFor(g),
    art: "envelope-pattern",
    tags: ["sobres", "estampados", "bolsa", g.toLowerCase(), ...models.map((m) => m.toLowerCase())],
    group: "sobres-estampados",
    featured: g === "M1",
  });
  void i;
});

/* 12 — Sobres multicolor -------------------------------------------- */
const MULTI = [
  "Crema", "Gris", "Celeste", "Aqua", "Rosa", "Lila", "Manzana", "Naranja", "Amarillo", "Rojo", "Verde", "Cyan",
  "Verde Marino", "Azul Marino", "Bordó", "Negro", "Violeta", "Fucsia", "Marrón", "Durazno", "Malva", "Menta",
  "Lima", "Cielo", "Pistacho",
];
const MULTI_FORMATS = ["Tarjeta 75 x 105 mm", "Cotillón 95 x 125 mm", "Comercial 114 x 162 mm", "Retrato 125 x 190 mm", "Participación 140 x 170 mm"];
MULTI.forEach((c, i) => {
  const code = String(i + 1).padStart(2, "0");
  const limited = i + 1 >= 20;
  const formats = limited ? [MULTI_FORMATS[0], MULTI_FORMATS[2]] : MULTI_FORMATS;
  drafts.push({
    category: "sobres-multicolor",
    name: `Sobre multicolor ${c}`,
    code,
    slug: `sobre-multicolor-${slugify(c)}-${code}`,
    short: `Sobre color ${c.toLowerCase()} de 90 g. ${limited ? "Formatos Tarjeta y Comercial." : "Cinco formatos."}`,
    description: `Sobre de color ${c.toLowerCase()} (código ${code}) en papel de 90 g. ${limited ? "Este color está disponible solamente en los formatos Tarjeta (75 x 105 mm) y Comercial (114 x 162 mm)." : "Se ofrece en cinco formatos: Tarjeta, Cotillón, Comercial, Retrato y Participación."} Presentaciones en pack x100 y caja x600.`,
    highlights: ["Papel 90 g", limited ? "Formatos Tarjeta y Comercial" : "5 formatos", "Pack x100 o caja x600"],
    uses: ["Invitaciones y participaciones", "Tarjetas y saludos", "Papelería de eventos"],
    specs: [
      { label: "Color", value: c },
      { label: "Gramaje", value: "90 g" },
      { label: "Formatos", value: formats.join(" · ") },
      { label: "Presentaciones", value: "Pack x100 · Caja x600" },
    ],
    options: [opt("Formato", formats), opt("Presentación", ["Pack x100", "Caja x600"])],
    swatch: colorHex(c),
    art: "envelope",
    tags: ["sobres", "color", "multicolor", c.toLowerCase(), "invitaciones"],
    group: "sobres-multicolor",
    featured: c === "Bordó",
  });
});

/* 13 — Sobres NAT --------------------------------------------------- */
const NAT_SPECS: Spec[] = [
  { label: "Papel", value: "75 g, color natural" },
  { label: "Origen de la fibra", value: "Papel de caña de azúcar" },
];
drafts.push(
  {
    category: "sobres-nat",
    name: "Sobres NAT caja x500",
    code: null,
    slug: "sobres-nat-caja-x500",
    short: "Sobres de papel natural 75 g: Tarjeta, Comercial y Oficio Inglés, con o sin ventana.",
    description:
      "Sobres de la línea NAT, en papel de aspecto natural de 75 g elaborado con fibra de caña de azúcar. Formatos Tarjeta (7,5 x 10,5 cm), Comercial (11,4 x 16,2 cm) y Oficio Inglés (12 x 23,5 cm), este último también con ventana. Se presentan en cajas de 500 unidades.",
    highlights: ["Papel de aspecto natural 75 g", "Fibra de caña de azúcar", "4 variantes de formato", "Caja x500"],
    uses: ["Correspondencia comercial", "Marcas con identidad natural", "Facturación y envíos"],
    specs: [...NAT_SPECS, { label: "Formatos", value: "Tarjeta 7,5 x 10,5 · Comercial 11,4 x 16,2 · Oficio Inglés 12 x 23,5 cm · Oficio Inglés con ventana" }, { label: "Presentación", value: "Caja x500" }],
    options: [opt("Formato", ["Tarjeta 7,5 x 10,5 cm", "Comercial 11,4 x 16,2 cm", "Oficio Inglés 12 x 23,5 cm", "Oficio Inglés con ventana"]), opt("Presentación", ["Caja x500"])],
    swatch: "#D9C6A3",
    art: "envelope",
    tags: ["nat", "natural", "sobres", "caña de azúcar", "ecológico"],
    group: "sobres-nat",
    featured: true,
  },
  {
    category: "sobres-nat",
    name: "Sobres bolsa NAT",
    code: null,
    slug: "sobres-bolsa-nat",
    short: "Sobres bolsa de papel natural 75 g en 7 medidas, pack x100 o caja x250.",
    description:
      "Sobres tipo bolsa de la línea NAT, en papel de aspecto natural de 75 g. Siete medidas, desde 6 x 8,5 cm para pequeños objetos hasta 27 x 37 cm para documentación, en packs de 100 o cajas de 250 unidades.",
    highlights: ["Papel natural 75 g", "7 medidas", "Pack x100 o caja x250"],
    uses: ["Packaging de productos pequeños", "Documentación y envíos", "Marcas con estética natural"],
    specs: [...NAT_SPECS, { label: "Medidas", value: "6 x 8,5 · 9 x 9 · 7 x 11 · 16 x 23 · 20 x 28 · 24 x 30 · 27 x 37 cm" }, { label: "Presentaciones", value: "Pack x100 · Caja x250" }],
    options: [opt("Medida", ["6 x 8,5 cm", "9 x 9 cm", "7 x 11 cm", "16 x 23 cm", "20 x 28 cm", "24 x 30 cm", "27 x 37 cm"]), opt("Presentación", ["Pack x100", "Caja x250"])],
    swatch: "#D9C6A3",
    art: "kraft",
    tags: ["nat", "natural", "sobres bolsa", "caña de azúcar"],
    group: "sobres-nat",
  },
);

/* 14 — Sobres blancos ----------------------------------------------- */
type Blanco = { name: string; size: string; rows: [string[], string][]; extra?: string };
const BLANCOS: Blanco[] = [
  { name: "Tarjeta", size: "75 x 105 mm", rows: [[["90 g"], "Caja x500"], [["120 g"], "Caja x250"]] },
  { name: "Cotillón", size: "95 x 125 mm", rows: [[["90 g"], "Caja x500"]] },
  { name: "Comercial", size: "114 x 162 mm", rows: [[["70 g", "80 g", "90 g"], "Caja x500"], [["120 g", "150 g"], "Caja x250"]] },
  { name: "Retrato", size: "125 x 190 mm", rows: [[["90 g"], "Caja x500"]] },
  { name: "CD", size: "125 x 125 mm", rows: [[["70 g", "90 g"], "Caja x500"], [["120 g"], "Caja x250"]] },
  { name: "Participación", size: "140 x 170 mm", rows: [[["120 g", "150 g"], "Caja x250"]] },
  { name: "16 x 16", size: "160 x 160 mm", rows: [[["120 g", "150 g"], "Caja x250"]] },
  { name: "Oficio Inglés", size: "120 x 235 mm", rows: [[["80 g", "90 g"], "Caja x500"]], extra: "Variantes de solapa y ventana según disponibilidad." },
];
BLANCOS.forEach((b) => {
  const weights = b.rows.flatMap((r) => r[0]);
  const presentations = [...new Set(b.rows.map((r) => r[1]))];
  const rules: OptionRule[] = presentations.length > 1 ? b.rows.map(([w, p]) => ({ if: { Gramaje: w }, then: { Presentación: [p] } })) : [];
  const breakdown = b.rows.map(([w, p]) => `${w.join(", ")}: ${p.toLowerCase()}`).join(" · ");
  drafts.push({
    category: "sobres-blancos",
    name: `Sobre blanco ${b.name}`,
    code: null,
    slug: `sobre-blanco-${slugify(b.name)}`,
    short: `Sobre blanco formato ${b.name} (${b.size}), en ${weights.join(", ")}.`,
    description: `Sobre blanco formato ${b.name}, de ${b.size}. Se ofrece en ${weights.length > 1 ? `gramajes de ${weights.join(", ")}` : `gramaje ${weights[0]}`}, con presentación según gramaje: ${breakdown}.${b.extra ? ` ${b.extra}` : ""}`,
    highlights: [`Formato ${b.name}: ${b.size}`, `Gramajes: ${weights.join(", ")}`, ...presentations],
    uses: b.name === "Oficio Inglés" || b.name === "Comercial" ? ["Correspondencia y facturación", "Oficinas y estudios", "Envíos comerciales"] : ["Invitaciones y tarjetas", "Eventos y participaciones", "Papelería institucional"],
    specs: [
      { label: "Formato", value: `${b.name} — ${b.size}` },
      { label: "Gramajes", value: weights.join(" · ") },
      { label: "Presentación según gramaje", value: breakdown },
      ...(b.extra ? [{ label: "Observaciones", value: b.extra }] : []),
    ],
    options: [opt("Gramaje", weights), opt("Presentación", presentations)],
    rules,
    swatch: "#FBFAF7",
    art: "envelope",
    tags: ["sobres", "blancos", b.name.toLowerCase(), ...weights],
    group: "sobres-blancos",
    featured: b.name === "Comercial",
  });
});

/* 15 — Metalizados -------------------------------------------------- */
const METAL = ["Blanco", "Crema", "Plata", "Rosa", "Uva", "Celeste", "Lavanda", "Coral", "Lila", "Azul", "Verde Agua", "Verde", "Oro", "Negro", "Naranja", "Fucsia", "Rojo", "Violeta", "Oro Viejo"];
const METAL_LABELS = METAL.map((c, i) => `${String(i + 1).padStart(2, "0")} ${c}`);
drafts.push(
  {
    category: "metalizados",
    name: "Papel metalizado 120 g",
    code: null,
    slug: "papel-metalizado-120g",
    short: "Papel con acabado metalizado de 120 g, A4 y A3, en 19 colores.",
    description:
      "Papel de 120 g con acabado metalizado, que suma brillo y distinción a invitaciones, tarjetas, menús y piezas de evento. Formatos A4 y A3, en 19 colores, desde blanco y crema hasta oro viejo.",
    highlights: ["Acabado metalizado", "120 g", "A4 y A3", "19 colores"],
    uses: ["Invitaciones y menús de eventos", "Tarjetería premium", "Papelería de bodas y celebraciones"],
    specs: [
      { label: "Gramaje", value: "120 g" },
      { label: "Formatos", value: "A4 · A3" },
      { label: "Presentaciones", value: "Paquetes de 10, 50 y 100 unidades según producto" },
      { label: "Colores", value: "19 colores" },
    ],
    options: [opt("Color", METAL_LABELS, "color"), opt("Formato", ["A4", "A3"]), opt("Presentación", ["Paquete x10", "Paquete x50", "Paquete x100"])],
    palette: ["#C9A54C", "#BFC3C7", "#6B2D5C"],
    art: "metallic",
    tags: ["metalizado", "papel", "premium", "invitaciones"],
    group: "metalizados",
    featured: true,
  },
  {
    category: "metalizados",
    name: "Opalina metalizada 240 g",
    code: null,
    slug: "opalina-metalizada-240g",
    short: "Opalina metalizada de 240 g, A4 y A3, en 19 colores.",
    description:
      "Opalina de 240 g con acabado metalizado: el cuerpo de una cartulina fina con el brillo de la línea premium. Ideal para tarjetas, invitaciones, diplomas y packaging de alto impacto. Formatos A4 y A3, en 19 colores.",
    highlights: ["Acabado metalizado", "240 g", "A4 y A3", "19 colores"],
    uses: ["Tarjetas e invitaciones de alto impacto", "Diplomas y certificados", "Packaging y etiquetas premium"],
    specs: [
      { label: "Gramaje", value: "240 g" },
      { label: "Formatos", value: "A4 · A3" },
      { label: "Presentaciones", value: "Paquetes de 10, 50 y 100 unidades según producto" },
      { label: "Colores", value: "19 colores" },
    ],
    options: [opt("Color", METAL_LABELS, "color"), opt("Formato", ["A4", "A3"]), opt("Presentación", ["Paquete x10", "Paquete x50", "Paquete x100"])],
    palette: ["#BFC3C7", "#C9A54C", "#1C2C5B"],
    art: "metallic",
    tags: ["metalizado", "opalina", "premium", "240 g"],
    group: "metalizados",
  },
  {
    category: "metalizados",
    name: "Sobres metalizados",
    code: null,
    slug: "sobres-metalizados",
    short: "Sobres con acabado metalizado en 5 formatos y 19 colores.",
    description:
      "Sobres metalizados para completar la línea premium: formatos Tarjeta (7,5 x 10,5 cm), Cotillón (9,5 x 12,5 cm), Comercial (11,4 x 16,2 cm), Retrato (12,5 x 19 cm) y 16 x 16 cm, en los 19 colores de la carta.",
    highlights: ["Acabado metalizado", "5 formatos", "19 colores"],
    uses: ["Invitaciones de bodas y 15 años", "Tarjetas corporativas", "Regalería premium"],
    specs: [
      { label: "Formatos", value: "Tarjeta 7,5 x 10,5 · Cotillón 9,5 x 12,5 · Comercial 11,4 x 16,2 · Retrato 12,5 x 19 · 16 x 16 cm" },
      { label: "Presentaciones", value: "Paquetes de 10, 50 y 100 unidades según producto" },
      { label: "Colores", value: "19 colores" },
    ],
    options: [
      opt("Color", METAL_LABELS, "color"),
      opt("Formato", ["Tarjeta 7,5 x 10,5 cm", "Cotillón 9,5 x 12,5 cm", "Comercial 11,4 x 16,2 cm", "Retrato 12,5 x 19 cm", "16 x 16 cm"]),
      opt("Presentación", ["Paquete x10", "Paquete x50", "Paquete x100"]),
    ],
    palette: ["#6B2D5C", "#C9A54C", "#F8F4EE"],
    art: "envelope",
    swatch: "#C9A54C",
    tags: ["metalizado", "sobres", "premium", "invitaciones"],
    group: "metalizados",
  },
);

/* 16 — Etiquetas ---------------------------------------------------- */
drafts.push({
  category: "etiquetas",
  name: "Etiquetas autoadhesivas A4",
  code: "E34101",
  slug: "etiquetas-autoadhesivas-a4-e34101",
  short: "Hojas autoadhesivas A4 extra blancas, adhesivo fuerte y medio corte. Inkjet y láser.",
  description:
    "Hojas autoadhesivas A4 (21 x 29,7 cm) de papel extra blanco con adhesivo fuerte y medio corte en el reverso, que facilita el despegado. Compatibles con impresoras inkjet y láser. Se presentan en pack de 25 hojas y caja de 100 hojas, y hay versiones FLUO disponibles.",
  highlights: ["A4 21 x 29,7 cm", "Papel extra blanco, adhesivo fuerte", "Medio corte en el reverso", "Inkjet y láser"],
  uses: ["Etiquetado de productos y envíos", "Rotulado de oficina y archivo", "Stickers y packaging de marca"],
  specs: [
    { label: "Modelo", value: "E34101" },
    { label: "Formato", value: "A4 — 21 x 29,7 cm" },
    { label: "Papel", value: "Autoadhesivo extra blanco" },
    { label: "Adhesivo", value: "Fuerte" },
    { label: "Reverso", value: "Medio corte" },
    { label: "Compatibilidad", value: "Impresoras inkjet y láser" },
    { label: "Presentaciones", value: "Pack x25 hojas · Caja x100 hojas" },
  ],
  options: [opt("Versión", ["Extra blanca", "FLUO"]), opt("Presentación", ["Pack x25 hojas", "Caja x100 hojas"])],
  swatch: "#FFFFFF",
  art: "labels",
  tags: ["etiquetas", "autoadhesivas", "a4", "inkjet", "láser", "fluo", "stickers"],
  featured: true,
});

/* ------------------------------------------------------------------ */

const catBySlug = new Map(SEED_CATEGORIES.map((c) => [c.slug, c]));
const positions = new Map<string, number>();

export const SEED_PRODUCTS: Product[] = drafts.map((d) => {
  const cat = catBySlug.get(d.category)!;
  const pos = (positions.get(d.category) ?? 0) + 1;
  positions.set(d.category, pos);
  const slug = d.slug ?? slugify(d.name);
  return {
    id: `prd-${slug}`,
    category_id: cat.id,
    category_slug: cat.slug,
    name: d.name,
    slug,
    code: d.code ?? null,
    short_description: d.short,
    description: d.description,
    highlights: d.highlights,
    uses: d.uses,
    specifications: d.specs,
    options: d.options ?? [],
    rules: d.rules ?? [],
    swatch: d.swatch ?? null,
    palette: d.palette ?? (d.swatch ? [d.swatch] : paletteFor(slug)),
    art: d.art ?? cat.art,
    image: null,
    gallery: [],
    tags: d.tags ?? [],
    group: d.group ?? null,
    featured: d.featured ?? false,
    active: true,
    position: pos,
    variants: [],
  };
});
