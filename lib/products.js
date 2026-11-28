// Precio único: $85.000 COP por camiseta
export const WHATSAPP = "573000000000"; // TODO: número real del cliente (sin +)

export const products = [
  {
    slug: "sol-y-luna-crop",
    name: "Sol y Luna Crop",
    tone: "light",
    color: "Marfil",
    swatch: "#efe6d6",
    price: 85000,
    tag: "Bordado",
    desc: "Crop tee en algodón peinado color marfil con bordado sol y luna a mano. Corte corto, hombro marcado y caída limpia.",
    images: ["/img/sol-1.webp", "/img/sol-2.webp", "/img/sol-3.webp", "/img/sol-wide.webp"],
  },
  {
    slug: "twin-stars-crop",
    name: "Twin Stars Crop",
    tone: "light",
    color: "Marfil",
    swatch: "#efe6d6",
    price: 85000,
    tag: "Nuevo",
    desc: "Crop tee marfil con doble estrella en relieve negro. El básico firma de DO48.",
    images: ["/img/stars-1.webp", "/img/stars-2.webp"],
  },
  {
    slug: "fresa-crop",
    name: "Fresa Crop",
    tone: "light",
    color: "Marfil",
    swatch: "#efe6d6",
    price: 85000,
    tag: "Bordado",
    desc: "Crop tee marfil con parche de fresa bordado. Fit ajustado, ideal con denim de tiro bajo.",
    images: ["/img/fresa-1.webp", "/img/fresa-2.webp"],
  },
  {
    slug: "lace-tee",
    name: "Lace Tee",
    tone: "dark",
    color: "Negro",
    swatch: "#0c0c0c",
    price: 85000,
    tag: "Estampado",
    desc: "Camiseta negra con estampado de encaje frontal en blanco. Un guiño lencero con actitud street.",
    images: ["/img/lace-1.webp", "/img/lace-2.webp"],
  },
  {
    slug: "angel-wings-tee",
    name: "Angel Wings Tee",
    tone: "dark",
    color: "Negro",
    swatch: "#0c0c0c",
    price: 85000,
    tag: "Lentejuela",
    desc: "Camiseta negra con alas de ángel en lentejuela en la espalda. Brilla bajo cualquier luz.",
    images: ["/img/wings-1.webp", "/img/wings-2.webp"],
  },
  {
    slug: "black-star-tee",
    name: "Black Star Tee",
    tone: "dark",
    color: "Negro",
    swatch: "#0c0c0c",
    price: 85000,
    tag: "Brillo",
    desc: "Camiseta negra con estrella en pedrería negra. Discreta de lejos, brillante de cerca.",
    images: ["/img/blackstar-1.webp", "/img/blackstar-2.webp"],
  },
  {
    slug: "silver-star-tee",
    name: "Silver Star Tee",
    tone: "dark",
    color: "Negro",
    swatch: "#0c0c0c",
    price: 85000,
    tag: "Firma",
    desc: "Camiseta negra con estrella plateada al frente. La pieza que define el universo DO48.",
    images: ["/img/silverstar-1.webp", "/img/silverstar-2.webp"],
  },
];

export const SIZES = ["XS", "S", "M", "L"];

export const formatCOP = (n) =>
  "$" + n.toLocaleString("es-CO", { maximumFractionDigits: 0 });

export const getProduct = (slug) => products.find((p) => p.slug === slug);
