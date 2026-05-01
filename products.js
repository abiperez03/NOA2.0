/**
 * NOA JEWELRY — products.js
 * ─────────────────────────────────────────────────────────
 * Este archivo define los productos BASE (los que se cargan
 * la primera vez o cuando reseteas el catálogo desde admin).
 *
 * Los cambios que hagas desde el panel admin SE GUARDAN en
 * localStorage del navegador y persisten entre sesiones.
 *
 * Acceso admin: index.html?admin  |  Ctrl+Shift+A
 * ─────────────────────────────────────────────────────────
 */

const ADMIN_PASSWORD = "noa2026";

const STORE_INFO = {
  name: "NOA JEWELRY",
  tagline: "Joyería en acero inoxidable — Teopisca, Chiapas",
  whatsapp: "529921046910",
  email: "noajewelry777@outlook.com",
  instagram: "@noajewelry_777",
  bank: "Spin by OXXO",
  holder: "Ester Abigail Pérez Moreno",
  clabe: "728969000165831320",
  card: "4217 4702 8365 0139",
  city: "Teopisca, Chiapas",
  shipping: "Entregas en Teopisca, Chiapas · Envío siempre gratis",
};

// ── Catálogo BASE ──────────────────────────────────────────
// Estos productos se usan como punto de partida.
// Una vez que agregues/edites productos desde el admin,
// los cambios quedan guardados en el navegador.
//
// Campos:
//   id          — número único
//   name        — nombre del producto
//   price       — precio en MXN
//   category    — 'aretes' | 'anillos' | 'pulseras' | 'collares' | 'caballero' | 'relojes'
//   material    — 'acero-316l' | 'acero-316' | 'acero-304'
//   description — descripción completa
//   images      — array de URLs (mínimo 1, se muestran en carrusel)
//   colors      — colores disponibles, ej: ['Dorado', 'Plateado']
//   sizes       — tallas (solo anillos/relojes), null para el resto
//   trending    — true = aparece en sección Tendencias
//   active      — true = visible en la tienda

const PRODUCTS_BASE = [
  {
    id: 1,
    name: "NC1 - Collar de perlas",
    price: 85,
    category: "collares",
    material: "acero-316",
    description:
      "Gargantilla Para Mujer De Acero Inoxidable 316 Con Chapado En Oro 18K, Perla Y Corazón, Cadena Hipoalergénica Con Recubrimiento PVD",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037798713635770368/Gargantilla-Para-Mujer-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18K-Perla-Y-Coraz-n-Cadena-Hipoalerg-nica-Con-Recubrimiento-PVD-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037798713753210880/NH51338312.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 2,
    name: "NP1 - Pulsera de trébol blanco",
    price: 80,
    category: "pulseras",
    material: "acero-316",
    description:
      "Pulsera Para Mujer De Acero Inoxidable 316 Con Chapado En Oro De 18 Quilates, Flores Y Concha De Nácar, Resistente Al Agua",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037766013881290752/Pulsera-Para-Mujer-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-De-18-Quilates-Flores-Y-Concha-De-N-car-Resistente-Al-Agua.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037766013965176832/Pulsera-Para-Mujer-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-De-18-Quilates-Flores-Y-Concha-De-N-car-Resistente-Al-Agua-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 3,
    name: "NA1 - Aretes con blanco",
    price: 140,
    category: "aretes",
    material: "acero-316",
    description: "Geométrico Acero Inoxidable 316 Pendientes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/3/6/1897475314813112320/Geom-trico-Acero-Inoxidable-316-Pendientes-Para-Mujeres-display-picture-19.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/3/6/1897475315559698432/Geom-trico-Acero-Inoxidable-316-Pendientes-Para-Mujeres-display-picture-20.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/6/1897474621419163648/NH42820119.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 4,
    name: "NAN1 - Anillo abierto de corazón",
    price: 80,
    category: "anillos",
    material: "acero-316",
    description:
      "Anillo Abierto Asimétrico En Forma De Corazón De Acero Inoxidable 316, Joyería Que No Se Decolora, Sensación De Lujo Ligero, Anillo De Acero Inoxidable 316",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/28/1982982980448161792/Anillo-Abierto-Asim-trico-En-Forma-De-Coraz-n-De-Acero-Inoxidable-316-Joyer-a-Que-No-Se-Decolora-Sensaci-n-De-Lujo-Ligero-Anillo-De-Acero-Inoxidable-316-Joyer-a-De-Zirconia-Chapada-En-Oro-Real-De-18K-Elegante-Y-Rom-ntico-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/28/1982985397667500032/Anillo-Abierto-Asim-trico-En-Forma-De-Coraz-n-De-Acero-Inoxidable-316-Joyer-a-Que-No-Se-Decolora-Sensaci-n-De-Lujo-Ligero-Anillo-De-Acero-Inoxidable-316-Joyer-a-De-Zirconia-Chapada-En-Oro-Real-De-18K-Elegante-Y-Rom-ntico.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/28/1982986226646519808/NH48368219.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 5,
    name: "NP2 - Pulsera dorada",
    price: 80,
    category: "pulseras",
    material: "acero-316",
    description:
      "Pulsera Para Mujer Con Patrón De Sandía En Acero Inoxidable 316 Chapado En Oro 18 Quilates Resistente Al Agua",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037759791014744064/Pulsera-Para-Mujer-Con-Patr-n-De-Sand-a-En-Acero-Inoxidable-316-Chapado-En-Oro-18-Quilates-Resistente-Al-Agua.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037759791610335232/Pulsera-Para-Mujer-Con-Patr-n-De-Sand-a-En-Acero-Inoxidable-316-Chapado-En-Oro-18-Quilates-Resistente-Al-Agua-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037759791165739008/Pulsera-Para-Mujer-Con-Patr-n-De-Sand-a-En-Acero-Inoxidable-316-Chapado-En-Oro-18-Quilates-Resistente-Al-Agua-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 6,
    name: "NP3 - Pulsera con piedras blancas",
    price: 90,
    category: "pulseras",
    material: "acero-316",
    description:
      "Pulsera Para Mujer De Acero Inoxidable 316 Con Chapado En Oro Auténtico De 18 Quilates, Diseño Asimétrico Y Cadena Figaro Con Circón",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/19/2034611728611938304/Pulsera-Para-Mujer-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Dise-o-Asim-trico-Y-Cadena-Figaro-Con-Circ-n.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014516832966414336/Pulsera-Para-Mujer-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Dise-o-Asim-trico-Y-Cadena-Figaro-Con-Circ-n-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014516832542789632/Pulsera-Para-Mujer-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Dise-o-Asim-trico-Y-Cadena-Figaro-Con-Circ-n-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 7,
    name: "NC2 - Collar de mar",
    price: 215,
    category: "collares",
    material: "acero-316l",
    description:
      "Collar Colgante De Acero Inoxidable 316 Con Estrella De Mar, Chapado En Oro De 18 Quilates Con Recubrimiento PVD",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/6/2029792153479286784/Collar-Colgante-De-Acero-Inoxidable-316-Con-Estrella-De-Mar-Chapado-En-Oro-De-18-Quilates-Con-Recubrimiento-PVD-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/6/2029792159665885184/Collar-Colgante-De-Acero-Inoxidable-316-Con-Estrella-De-Mar-Chapado-En-Oro-De-18-Quilates-Con-Recubrimiento-PVD-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/11/1954787444356419584/Collar-Colgante-De-Acero-Inoxidable-316-Con-Estrella-De-Mar-Chapado-En-Oro-De-18-Quilates-Con-Recubrimiento-PVD-6.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 8,
    name: "NP4 - Pulseras con brillos",
    price: 110,
    category: "pulseras",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Geométrico Acero Inoxidable Retro Resistente Al Agua Y Al Deslustre Brazalete",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/27/1772946571432955904/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Geom-trico-Acero-Inoxidable-Retro-Resistente-Al-Agua-Y-Al-Deslustre-Brazalete.jpg",
    ],
    colors: ["Dorado", "Plateado", "Rosa"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 9,
    name: "NP5 - Pulseras cadena y cruz",
    price: 90,
    category: "pulseras",
    material: "acero-316",
    description:
      "Pulsera Para Adultos De Acero Inoxidable 316 Con Perla, Diseño Asimétrico Y Patrón Cruzar, Chapado En Oro 18K Con Cadena Figaro",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/19/2034620957993340928/Pulsera-Para-Adultos-De-Acero-Inoxidable-316-Con-Perla-Dise-o-Asim-trico-Y-Patr-n-Cruzar-Chapado-En-Oro-18K-Con-Cadena-Figaro.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/19/2034619747810807808/Pulsera-Para-Adultos-De-Acero-Inoxidable-316-Con-Perla-Dise-o-Asim-trico-Y-Patr-n-Cruzar-Chapado-En-Oro-18K-Con-Cadena-Figaro-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 10,
    name: "NAN2 - Anillo con perla café",
    price: 50,
    category: "anillos",
    material: "acero-316",
    description:
      "Anillo De Acero Inoxidable Con Piedra Ojo De Tigre Nuevo De Otoño E Invierno, Anillo Vintage De Alta Gama Chapado En Oro De 18k, Joyería De Acero De Titanio Con Piedra Natural",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/6/1986262444447764480/NH48559052.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 11,
    name: "NC3 - Collar con perlas pequeñas",
    price: 110,
    category: "collares",
    material: "acero-316",
    description:
      "Collar Unisex Acero Inoxidable 316 Con Chapado En Oro 14K, Perlas De Agua Dulce Y Cadena Caja Con Recubrimiento PVD",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037736304707506176/Collar-Unisex-Acero-Inoxidable-316-Con-Chapado-En-Oro-14K-Perlas-De-Agua-Dulce-Y-Cadena-Caja-Con-Recubrimiento-PVD.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037736305621864448/Collar-Unisex-Acero-Inoxidable-316-Con-Chapado-En-Oro-14K-Perlas-De-Agua-Dulce-Y-Cadena-Caja-Con-Recubrimiento-PVD-2.jpg",
    ],
    colors: ["Dorado", "Plata"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 12,
    name: "NC4 - Collar de corazón",
    price: 85,
    category: "collares",
    material: "acero-316",
    description:
      "Collar De Acero Inoxidable 316 Con Chapado En Oro 18K, Recubrimiento PVD, Diseño Corazón Con Circonita, Cadena Figaro",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/12/2032093074901045248/Collar-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18K-Recubrimiento-PVD-Dise-o-Coraz-n-Con-Circonita-Cadena-Figaro-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/12/2032093132459479040/Collar-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18K-Recubrimiento-PVD-Dise-o-Coraz-n-Con-Circonita-Cadena-Figaro-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/12/2032093075018485760/NH50918705.jpg",
    ],
    colors: ["Blanco", "Rosa"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 13,
    name: "NA2 - Aretes de perla",
    price: 95,
    category: "aretes",
    material: "acero-316",
    description:
      "Aretes Unisex De Acero Inoxidable 316 Con Chapado En Oro Auténtico De 18 Quilates Y Perlas De Agua Dulce En Diseño Animal",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037821896187318272/Aretes-Unisex-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Y-Perlas-De-Agua-Dulce-En-Dise-o-Animal.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037821897164591104/Aretes-Unisex-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Y-Perlas-De-Agua-Dulce-En-Dise-o-Animal-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037821895235211264/Aretes-Unisex-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Y-Perlas-De-Agua-Dulce-En-Dise-o-Animal-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 14,
    name: "NC5 - Collar con inicial ",
    price: 55,
    category: "collares",
    material: "acero-304",
    description:
      "Nota: Al realizar su compra, en Datos de Entrega, en la sección de 'Notas adicionales', por favor indique la inicial que desea para su collar.",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839206265297965056/-Oferta-Collar-De-Serpiente-De-Acero-Inoxidable-Con-Colgante-De-26-Letras-Peque-as-De-Lat-n-18K-De-Para-Mujer.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839206255655260160/-Oferta-Collar-De-Serpiente-De-Acero-Inoxidable-Con-Colgante-De-26-Letras-Peque-as-De-Lat-n-18K-De-Para-Mujer-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/17/1912781607123685376/NH43496315.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839206272558305280/-Oferta-Collar-De-Serpiente-De-Acero-Inoxidable-Con-Colgante-De-26-Letras-Peque-as-De-Lat-n-18K-De-Para-Mujer-2.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 15,
    name: "NC6 - Collar de cangrejo",
    price: 110,
    category: "collares",
    material: "acero-316l",
    description:
      "Mujeres Acero Inoxidable 316L. Perla De Imitación Resistente Al Agua Y Al Deslustre Acero Quirúrgico Cangrejo ",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/25/1838749313665208320/Mujeres-Acero-Inoxidable-316L-Perla-De-Imitaci-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Cangrejo-Collar-Colgante-Joyer-a-De-Perlas-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/25/1838749304454516736/Mujeres-Acero-Inoxidable-316L-Perla-De-Imitaci-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Cangrejo-Collar-Colgante-Joyer-a-De-Perlas-De-Imitaci-n.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 16,
    name: "NC7 - Collar largo",
    price: 140,
    category: "collares",
    material: "acero-304",
    description:
      "Collar En Forma De Y De Acero Inoxidable 304 Con Chapado En Oro 18 Quilates, Engaste De Bisel Y Diamantes De Imitación",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030921433848352768/Collar-En-Forma-De-Y-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Engaste-De-Bisel-Y-Diamantes-De-Imitaci-n.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030921433982570496/Collar-En-Forma-De-Y-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Engaste-De-Bisel-Y-Diamantes-De-Imitaci-n-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 17,
    name: "NAN3 - Anillos varios",
    price: 50,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo Geométrico Redondo De Acero Inoxidable Con Enamel Unisex Casual Moda Joyería Antiguo No Desvanecido Y No Pegajoso",
    images: ["img/1.png"],
    colors: ["A", "B", "C", "D", "E"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 18,
    name: "NAN4 - Anillos varios",
    price: 50,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo Geométrico Redondo De Acero Inoxidable Con Enamel Unisex Casual Moda Joyería Antiguo No Desvanecido Y No Pegajoso",
    images: ["img/2.png"],
    colors: ["A", "B", "C", "D"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 19,
    name: "NAN5 - Anillos varios",
    price: 50,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo Geométrico Redondo De Acero Inoxidable Con Enamel Unisex Casual Moda Joyería Antiguo No Desvanecido Y No Pegajoso",
    images: ["img/3.png"],
    colors: ["A", "B", "C", "D", "E", "F"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 20,
    name: "NP6 - Pulsera",
    price: 85,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera Para Mujer De Acero Inoxidable 304 Con Chapado En Oro 18K, Trébol De Cuatro Hojas E Incrustación De Circón",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/23/2035983593926430720/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Tr-bol-De-Cuatro-Hojas-E-Incrustaci-n-De-Circ-n.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/23/2035983596010999808/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Tr-bol-De-Cuatro-Hojas-E-Incrustaci-n-De-Circ-n-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/23/2035983593884487680/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Tr-bol-De-Cuatro-Hojas-E-Incrustaci-n-De-Circ-n-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/23/2035983593934819328/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Tr-bol-De-Cuatro-Hojas-E-Incrustaci-n-De-Circ-n-4.jpg",
    ],
    colors: ["Blanco", "Colores"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 21,
    name: "NAN6 - Anillos varios",
    price: 65,
    category: "anillos",
    material: "acero-304",
    description:
      "Joyería Estilo Simple Geométrico Acero Inoxidable 304 Circón Enchapado Embutido Anillos",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/14/1890234810543247360/Joyer-a-Al-Por-Mayor-Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Circ-n-Enchapado-Embutido-Anillos-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/14/1890234877266235392/Joyer-a-Al-Por-Mayor-Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Circ-n-Enchapado-Embutido-Anillos-9999.jpg",
    ],
    colors: ["Doarado"],
    sizes: ["#6", "#8", "#9"],
    trending: false,
    active: true,
  },

  {
    id: 22,
    name: "NC8 - Collar con pulsera estrella de mar",
    price: 120,
    category: "collares",
    material: "acero-304",
    description:
      "Joyería Dulce Estrella De Mar Acero Inoxidable 304 Perla De Imitación Enchapado Conjuntos De Joyas De Acero Inoxidable",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/19/1836605542144020480/Joyer-a-Al-Por-Mayor-Dulce-Estrella-De-Mar-Acero-Inoxidable-304-Perla-De-Imitaci-n-Enchapado-Conjuntos-De-Joyas-De-Acero-Inoxidable.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/19/1836605545780482048/Joyer-a-Al-Por-Mayor-Dulce-Estrella-De-Mar-Acero-Inoxidable-304-Perla-De-Imitaci-n-Enchapado-Conjuntos-De-Joyas-De-Acero-Inoxidable-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/19/1836605543926599680/Joyer-a-Al-Por-Mayor-Dulce-Estrella-De-Mar-Acero-Inoxidable-304-Perla-De-Imitaci-n-Enchapado-Conjuntos-De-Joyas-De-Acero-Inoxidable-2.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 23,
    name: "NC9 - Collar con aretes",
    price: 70,
    category: "collares",
    material: "acero-304",
    description:
      "Joyería Dulce Estrella De Mar Acero Inoxidable 304 Perla De Imitación Enchapado Conjuntos De Joyas De Acero Inoxidable",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/28/1972221467093504000/3-Piezas-De-Joyer-a-De-Acero-Inoxidable-Impermeable-Y-Que-No-Se-Desvanece-Elegante-Juego-De-Aretes-De-Aro-De-Perla-En-Forma-De-Gota-De-Agua-En-Oro-plata-Adecuado-Para-El-Uso-Diario-De-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/28/1972221467450019840/3-Piezas-De-Joyer-a-De-Acero-Inoxidable-Impermeable-Y-Que-No-Se-Desvanece-Elegante-Juego-De-Aretes-De-Aro-De-Perla-En-Forma-De-Gota-De-Agua-En-Oro-plata-Adecuado-Para-El-Uso-Diario-De-Mujeres-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 24,
    name: "NC10 - Collar dorado con bolitas",
    price: 40,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/5/25/1661620650458091520/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Forma-De-U-Forma-De-Coraz-n-Acero-Inoxidable-304-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-304-Cierre-Con-Gatillo-De-Langosta-Collar-Colgante-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 25,
    name: "NC11 - Collar cadena",
    price: 45,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/5/25/1661620652983062528/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Forma-De-U-Forma-De-Coraz-n-Acero-Inoxidable-304-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-304-Cierre-Con-Gatillo-De-Langosta-Collar-Colgante-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 26,
    name: "NC12 - Collar cuadrado",
    price: 50,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/6/9/1667095449254891520/NH33169374.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 27,
    name: "NC13 - Collar corazón",
    price: 50,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/21/1715577174712520704/NH34779817.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 28,
    name: "NC14 - Collar berenjena",
    price: 50,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/5/25/1661620619701260288/NH33000024.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 29,
    name: "NC15 - Collar perla en forma de U",
    price: 55,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/9/3/1698135729781215232/NH34161320.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 30,
    name: "NC16 - Collar corazón rosa",
    price: 60,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/21/1715577172690866176/NH34779810.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 31,
    name: "NC17 - Collar blanco",
    price: 60,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/5/25/1661620635262128128/NH33457215.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 32,
    name: "NC18 - Collar doble",
    price: 70,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/9/5/1698885488703836160/NH34175262.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 33,
    name: "NC19 - Collar cuadrado",
    price: 70,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/21/1715577172221104128/NH34779813.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 34,
    name: "NC20 - Collar brillante",
    price: 70,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/19/1892069535763271680/NH42521790.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 35,
    name: "NA3 - Aretes corazón dorado",
    price: 70,
    category: "aretes",
    material: "acero-304",
    description:
      "Acero Inoxidable 304, Electrochapado Al Vacío (en Horno), Chapado En Oro Real De 18K, Corazón Geométrico Con Engaste De Garra De Diamantes De Imitación, Adecuado Para Mujeres, Aretes De Diamantes",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/25/1993251066585681920/Acero-Inoxidable-304-Electrochapado-Al-Vac-o-en-Horno-Chapado-En-Oro-Real-De-18K-Coraz-n-Geom-trico-Con-Engaste-De-Garra-De-Diamantes-De-Imitaci-n-Adecuado-Para-Mujeres-Aretes-De-Diamantes-De-Imitaci-n.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/25/1993251571311448064/NH49056203.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 36,
    name: "NA4 - Aretes varios",
    price: 50,
    category: "aretes",
    material: "acero-304",
    description:
      "Pendientes De Acero Inoxidable 304 Con Diseño Irregular En Forma De Corazón Y Flor Estilo Moderno Y Casual Para Mujer Uso Diario",
    images: ["img/aretes_varios.png"],
    colors: ["A", "B", "C", "D", "E"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 37,
    name: "NC21 - Collar dúo",
    price: 90,
    category: "collares",
    material: "acero-304",
    description:
      "Collar De Doble Capa Para Mujer En Acero Inoxidable 304 Con Chapado En Oro 18K, Cadena De Serpiente Y Diseño De Flores",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030855549805006848/Collar-De-Doble-Capa-Para-Mujer-En-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Cadena-De-Serpiente-Y-Dise-o-De-Flores.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030855549553348608/Collar-De-Doble-Capa-Para-Mujer-En-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Cadena-De-Serpiente-Y-Dise-o-De-Flores-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 38,
    name: "NC22 - Collares varios",
    price: 60,
    category: "collares",
    material: "acero-304",
    description:
      "Collar De Doble Capa Para Mujer En Acero Inoxidable 304 Con Chapado En Oro 18K, Cadena De Serpiente Y Diseño De Flores",
    images: ["img/collar_varios.png"],
    colors: ["A", "B", "C", "D"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 39,
    name: "NAN7 - Anillos varios",
    price: 80,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo De Acero Inoxidable 304 Con Chapado En Oro 18 Quilates, Patrón Geométrico Y Diamantes De Imitación",
    images: [
      "img/anillos_varios.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031209907155505152_2/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Patr-n-Geom-trico-Y-Diamantes-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031209907155505152/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Patr-n-Geom-trico-Y-Diamantes-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031209907163893760/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Patr-n-Geom-trico-Y-Diamantes-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031209907147116544/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Patr-n-Geom-trico-Y-Diamantes-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031209907390386176/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Patr-n-Geom-trico-Y-Diamantes-De-Imitaci-n-9999.jpg",
    ],
    colors: ["A", "B", "C", "D", "E"],
    sizes: ["#6", "#7", "#8"],
    trending: false,
    active: true,
  },

  {
    id: 40,
    name: "NAN8 - Anillos varios",
    price: 80,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo De Acero Inoxidable 304 Con Chapado En Oro 18 Quilates, Diseño Geométrico Con Diamantes De Imitación",
    images: [
      "img/anillos_varios2.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030851153532686336/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Dise-o-Geom-trico-Con-Diamantes-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030851153977282560/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Dise-o-Geom-trico-Con-Diamantes-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030851153905979392/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Dise-o-Geom-trico-Con-Diamantes-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030851154367352832/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Dise-o-Geom-trico-Con-Diamantes-De-Imitaci-n-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030851153947922432/Anillo-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Dise-o-Geom-trico-Con-Diamantes-De-Imitaci-n-9999.jpg",
    ],
    colors: ["A", "B", "C", "D", "E"],
    sizes: ["#6", "#7", "#8"],
    trending: false,
    active: true,
  },

  {
    id: 41,
    name: "NAN9 - Anillo de estrellas",
    price: 55,
    category: "anillos",
    material: "acero-304",
    description:
      "Estilo Simple Estrella Acero Titanio Anillo Abierto Enchapado Anillos De Acero Inoxidable",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/8/23/1561892762285117440/Estilo-Simple-Estrella-Acero-Titanio-Anillo-Abierto-Enchapado-Anillos-De-Acero-Inoxidable.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/8/23/1561892754211082240/Estilo-Simple-Estrella-Acero-Titanio-Anillo-Abierto-Enchapado-Anillos-De-Acero-Inoxidable-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 42,
    name: "NAN10 - Anillos varios",
    price: 75,
    category: "anillos",
    material: "acero-304",
    description: "NOTA: El anillo E solo está disponible en tamaño #7",

    images: [
      "img/anillos_varios3.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/28/2027553761924354048/Anillo-De-Acero-Inoxidable-304-Con-Patr-n-De-Serpiente-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-E-Incrustaci-n-De-Concha-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/28/2027553761832079360/Anillo-De-Acero-Inoxidable-304-Con-Patr-n-De-Serpiente-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-E-Incrustaci-n-De-Concha-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/28/2027553761924354049/Anillo-De-Acero-Inoxidable-304-Con-Patr-n-De-Serpiente-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-E-Incrustaci-n-De-Concha-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/28/2027553761794330624/Anillo-De-Acero-Inoxidable-304-Con-Patr-n-De-Serpiente-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-E-Incrustaci-n-De-Concha-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/28/2027553761894993920/Anillo-De-Acero-Inoxidable-304-Con-Patr-n-De-Serpiente-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-E-Incrustaci-n-De-Concha-9999.jpg",
    ],
    colors: ["A", "B", "C", "D", "E"],
    sizes: ["#6", "#7", "#8"],
    trending: false,
    active: true,
  },

  {
    id: 43,
    name: "NAN11 - Anillos varios",
    price: 50,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo De Acero Inoxidable 304 Con Chapado En Oro 18 Quilates Y Recubrimiento PVD, Patrón Círculo",

    images: ["img/anillos_varios4.png"],
    colors: ["A", "B", "C", "D"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 44,
    name: "NAN12 - Anillos varios",
    price: 50,
    category: "anillos",
    material: "acero-304",
    description:
      "Serie De Anillos Estrella, Pulsera Abierta De Zirconia De Girasol, Adecuada Para Fiestas, Anillo De Acero Inoxidable",

    images: ["img/anillos_varios5.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 45,
    name: "NAN13 - Anillos varios",
    price: 40,
    category: "anillos",
    material: "acero-304",
    description:
      "Moda Geométrico Acero Inoxidable 304 Chapados en oro de 18k Enchapado Anillos De Acero Inoxidable",

    images: ["img/anillos_varios6.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 46,
    name: "NAN14 - Anillos varios",
    price: 60,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo De Acero Inoxidable Con Lazo De Flor Geométrica, Anillo Ajustable De Gota De Aceite, Unisex",

    images: ["img/anillos_varios7.png"],
    colors: [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "Ñ",
      "O",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 47,
    name: "NAN15 - Anillos asimétricos",
    price: 70,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillos De Acero Inoxidable 304 Con Patrón De Concha, Electrochapado Y Diseño Asimétrico",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031259060552208384/Anillos-De-Acero-Inoxidable-304-Con-Patr-n-De-Concha-Electrochapado-Y-Dise-o-Asim-trico.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031259060426379264/Anillos-De-Acero-Inoxidable-304-Con-Patr-n-De-Concha-Electrochapado-Y-Dise-o-Asim-trico-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031259060413796352/Anillos-De-Acero-Inoxidable-304-Con-Patr-n-De-Concha-Electrochapado-Y-Dise-o-Asim-trico-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 48,
    name: "NAN16 - Anillos simples",
    price: 35,
    category: "anillos",
    material: "acero-304",
    description:
      "Estilo Simple Color Sólido Acero Inoxidable 304 Enchapado Anillos De Acero Inoxidable",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/11/22/1594932089353015296/Joyer-a-Al-Por-Mayor-Estilo-Simple-Color-S-lido-Acero-Inoxidable-304-Enchapado-Anillos-De-Acero-Inoxidable.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/11/22/1594932948992397312/NH31141566.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/11/22/1594932939504881664/NH31141565.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 49,
    name: "NA5 - Aretes mariposa",
    price: 110,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Sin Incrustaciones Mariposa Resistente Al Agua Y Al Deslustre Básico Estilo Moderno Estilo Clásico Pendientes Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/5/1776136924390625280/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Sin-Incrustaciones-Mariposa-Resistente-Al-Agua-Y-Al-Deslustre-B-sico-Estilo-Moderno-Estilo-Cl-sico-Pendientes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/5/1776137543482478592/NH36580540.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/5/1776137536045977600/NH36580539.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/5/1776136922402525184/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Sin-Incrustaciones-Mariposa-Resistente-Al-Agua-Y-Al-Deslustre-B-sico-Estilo-Moderno-Estilo-Cl-sico-Pendientes-Para-Mujeres-4.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 50,
    name: "NA6 - Aretes elegantes",
    price: 90,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento De Iones (IP) Geométrico Resistente Al Agua Y Al Deslustre Elegante Romántico Pendientes Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/17/1923634244752642048/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Elegante-Rom-ntico-Pendientes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/17/1923634241208455168/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Elegante-Rom-ntico-Pendientes-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/17/1923634678846328832/NH43917132.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 51,
    name: "NA7 - Aretes dorados",
    price: 90,
    category: "aretes",
    material: "acero-316",
    description:
      "1 Par De Pendientes Geométricos Elegantes De Moda Casual Retro Modernos Para Uso Diario",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/9/1877166225197502464/1-Par-De-Pendientes-Geom-tricos-Elegantes-De-Moda-Casual-Retro-Modernos-Para-Uso-Diario-En-Fiestas-Callejeras-Y-Festivales-Regalo-Para-Ti-O-Para-Tus-Seres-Queridos-Empaquetado-En-Bolsa-OPP-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/9/1877166829705760768/1-Par-De-Pendientes-Geom-tricos-Elegantes-De-Moda-Casual-Retro-Modernos-Para-Uso-Diario-En-Fiestas-Callejeras-Y-Festivales-Regalo-Para-Ti-O-Para-Tus-Seres-Queridos-Empaquetado-En-Bolsa-OPP-3.jpeg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 52,
    name: "NP7 - Pulsera con brillos",
    price: 95,
    category: "pulseras",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Color Sólido Acero Inoxidable Romántico Resistente Al Agua Y Al Deslustre Brazalete",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/25/1728410137212882944/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Color-S-lido-Acero-Inoxidable-Rom-ntico-Resistente-Al-Agua-Y-Al-Deslustre-Brazalete.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/25/1728410141398798336/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Color-S-lido-Acero-Inoxidable-Rom-ntico-Resistente-Al-Agua-Y-Al-Deslustre-Brazalete-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/25/1728410144229953536/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Color-S-lido-Acero-Inoxidable-Rom-ntico-Resistente-Al-Agua-Y-Al-Deslustre-Brazalete-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/25/1728410147161772032/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Color-S-lido-Acero-Inoxidable-Rom-ntico-Resistente-Al-Agua-Y-Al-Deslustre-Brazalete-3.jpg",
    ],
    colors: ["Dorado", "Plateado", "Rosado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 53,
    name: "NA8 - Aretes en forma de C",
    price: 89,
    category: "aretes",
    material: "acero-316",
    description:
      "Aretes De Acero Inoxidable 316 Con Forma De C, Chapado En Oro 18 Quilates Con Recubrimiento PVD Resistente Al Agua Y Deslustre",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/7/2030155064181657600/Aretes-De-Acero-Inoxidable-316-Con-Forma-De-C-Chapado-En-Oro-18-Quilates-Con-Recubrimiento-PVD-Resistente-Al-Agua-Y-Deslustre.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/7/2030155057382690816/Aretes-De-Acero-Inoxidable-316-Con-Forma-De-C-Chapado-En-Oro-18-Quilates-Con-Recubrimiento-PVD-Resistente-Al-Agua-Y-Deslustre-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/7/2030155039535927296/Aretes-De-Acero-Inoxidable-316-Con-Forma-De-C-Chapado-En-Oro-18-Quilates-Con-Recubrimiento-PVD-Resistente-Al-Agua-Y-Deslustre-7.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 54,
    name: "NP8 - Pulsera combinada",
    price: 130,
    category: "pulseras",
    material: "acero-316",
    description:
      "Estilo Clásico Para Mujeres / Acero Inoxidable 304 De Oro De 18K / Pulsera De Bloque De Color Multicolor Con Anillos Combinados, Chapada Con Oro Real De 18K",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/6/1997172554988654592/Estilo-Cl-sico-Para-Mujeres-Acero-Inoxidable-304-De-Oro-De-18K-Pulsera-De-Bloque-De-Color-Multicolor-Con-Anillos-Combinados-Chapada-Con-Oro-Real-De-18K-Electrochapado-Al-Vac-o-En-Horno-Bloque-De-Color-Geom-trico-Asim-trico-De-Color-Mixto-Bloque-De-Color-De-Metal-De-Joyer-a-Cadena-Cubana-Cadena-De-Curb-Cadena-De-Cuerda-Cad-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/6/1997172555240312832/Estilo-Cl-sico-Para-Mujeres-Acero-Inoxidable-304-De-Oro-De-18K-Pulsera-De-Bloque-De-Color-Multicolor-Con-Anillos-Combinados-Chapada-Con-Oro-Real-De-18K-Electrochapado-Al-Vac-o-En-Horno-Bloque-De-Color-Geom-trico-Asim-trico-De-Color-Mixto-Bloque-De-Color-De-Metal-De-Joyer-a-Cadena-Cubana-Cadena-De-Curb-Cadena-De-Cuerda-Cad-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/6/1997172556322443264/Estilo-Cl-sico-Para-Mujeres-Acero-Inoxidable-304-De-Oro-De-18K-Pulsera-De-Bloque-De-Color-Multicolor-Con-Anillos-Combinados-Chapada-Con-Oro-Real-De-18K-Electrochapado-Al-Vac-o-En-Horno-Bloque-De-Color-Geom-trico-Asim-trico-De-Color-Mixto-Bloque-De-Color-De-Metal-De-Joyer-a-Cadena-Cubana-Cadena-De-Curb-Cadena-De-Cuerda-Cad-6.jpg",
    ],
    colors: ["Combinado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 55,
    name: "NC23 - Collar",
    price: 120,
    category: "collares",
    material: "acero-316",
    description:
      "Gargantilla Para Mujer Con Cadena De Caja En Acero Inoxidable 316 Chapado En Oro De 18 Quilates Hipoalergénica",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/21/2013987163858931712/Gargantilla-Para-Mujer-Con-Cadena-De-Caja-En-Acero-Inoxidable-316-Chapado-En-Oro-De-18-Quilates-Hipoalerg-nica.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/8/21/1693589450023636992/Gargantilla-Para-Mujer-Con-Cadena-De-Caja-En-Acero-Inoxidable-316-Chapado-En-Oro-De-18-Quilates-Hipoalerg-nica-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/21/2013987119395115008/Gargantilla-Para-Mujer-Con-Cadena-De-Caja-En-Acero-Inoxidable-316-Chapado-En-Oro-De-18-Quilates-Hipoalerg-nica-4.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 56,
    name: "NC24 - Collar bota y estrella",
    price: 110,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Pentagrama Botas Resistente Al Agua Y Al Deslustre Casual Vacaciones Estilo Moderno Cadena Portacables Collar Colgante Collar Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/17/1912706598640422912/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Pentagrama-Botas-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Vacaciones-Estilo-Moderno-Cadena-Portacables-Collar-Colgante-Collar-Para-Mujeres-7.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/17/1912706597814145024/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Pentagrama-Botas-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Vacaciones-Estilo-Moderno-Cadena-Portacables-Collar-Colgante-Collar-Para-Mujeres-6.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 57,
    name: "NC25 - Collar con aretes",
    price: 120,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Pentagrama Botas Resistente Al Agua Y Al Deslustre Casual Vacaciones Estilo Moderno Cadena Portacables Collar Colgante Collar Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/18/1858328323285979136/Chapados-En-Oro-De-18K-Acero-Inoxidable-316-Electrochapado-Diamantes-De-Imitaci-n-Cuadrado-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Cl-sico-Cadena-Plana-Cadena-De-Bolas-Cadena-Portacables-Aretes-Collar-Conjunto-De-Joyas-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/30/1873712578673381376/Chapados-En-Oro-De-18K-Acero-Inoxidable-316-Electrochapado-Diamantes-De-Imitaci-n-Cuadrado-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Cl-sico-Cadena-Plana-Cadena-De-Bolas-Cadena-Portacables-Aretes-Collar-Conjunto-De-Joyas-Para-Mujeres-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 58,
    name: "NAN17 - Anillo con blanco",
    price: 110,
    category: "anillos",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Geométrico Resistente Al Agua Y Al Deslustre Casual Vacaciones Estilo Simple Anillos Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/24/1915246128689975296/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Vacaciones-Estilo-Simple-Anillos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/24/1915247303078318080/NH43636336.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/24/1915246126370525184/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Vacaciones-Estilo-Simple-Anillos-Para-Mujeres-3.jpg",
    ],
    colors: ["Dorado"],
    sizes: ["#6", "#7", "#8"],
    trending: false,
    active: true,
  },

  {
    id: 59,
    name: "NA9 - Aretes con perlas",
    price: 125,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes De Perlas Vintage Elegantes Y Románticos De Acero Inoxidable 316 Para Mujeres, Joyería De Oreja Geométrica Con Borlas Y Cruz De Lujo Ligero Al Por Mayor",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/14/1977983670866284544/Pendientes-De-Perlas-Vintage-Elegantes-Y-Rom-nticos-De-Acero-Inoxidable-316-Para-Mujeres-Joyer-a-De-Oreja-Geom-trica-Con-Borlas-Y-Cruz-De-Lujo-Ligero-Al-Por-Mayor.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/14/1977983671243771904/Pendientes-De-Perlas-Vintage-Elegantes-Y-Rom-nticos-De-Acero-Inoxidable-316-Para-Mujeres-Joyer-a-De-Oreja-Geom-trica-Con-Borlas-Y-Cruz-De-Lujo-Ligero-Al-Por-Mayor-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/14/1977983928308469760/NH48033561.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 60,
    name: "NC26 - Collar con pulsera y aretes",
    price: 155,
    category: "collares",
    material: "acero-316",
    description:
      "Conjunto De Joyas Con Cadena De Labios En Acero Inoxidable 316 Chapado En Oro 18 Quilates 0.03µm Resistente Al Agua",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/5/2029448841039843328/Conjunto-De-Joyas-Con-Cadena-De-Labios-En-Acero-Inoxidable-316-Chapado-En-Oro-18-Quilates-0-03-m-Resistente-Al-Agua.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/5/2029448842390409216/Conjunto-De-Joyas-Con-Cadena-De-Labios-En-Acero-Inoxidable-316-Chapado-En-Oro-18-Quilates-0-03-m-Resistente-Al-Agua-6.png",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 61,
    name: "NAN18 - Anillos dorados",
    price: 75,
    category: "anillos",
    material: "acero-316",
    description:
      "Anillo De Acero Inoxidable 316 Con Chapado En Oro 18 Quilates, Recubrimiento PVD, Patrón Geométrico E Incrustación De Ojo De Tigre",
    images: [
      "img/anillos_varios8.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/11/2031651101815738368/Anillo-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18-Quilates-Recubrimiento-PVD-Patr-n-Geom-trico-E-Incrustaci-n-De-Ojo-De-Tigre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/11/2031651101576663040/Anillo-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18-Quilates-Recubrimiento-PVD-Patr-n-Geom-trico-E-Incrustaci-n-De-Ojo-De-Tigre-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/11/2031651101568274432/Anillo-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18-Quilates-Recubrimiento-PVD-Patr-n-Geom-trico-E-Incrustaci-n-De-Ojo-De-Tigre-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/11/2031651101538914304/Anillo-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18-Quilates-Recubrimiento-PVD-Patr-n-Geom-trico-E-Incrustaci-n-De-Ojo-De-Tigre-5.jpg",
    ],
    colors: ["Dorado"],
    sizes: ["#7", "#8"],
    trending: false,
    active: true,
  },

  {
    id: 62,
    name: "NC27 - Collar con piedras",
    price: 80,
    category: "collares",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Geométrico Acero Inoxidable Dulce Resistente Al Agua Y Al Deslustre Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/8/1623147244121362432/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Geom-trico-Acero-Inoxidable-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Collar.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/8/1623147229520990208/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Geom-trico-Acero-Inoxidable-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Collar-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/8/1623147217814687744/NH31780658.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/8/1623147228329807872/NH31780657.jpg",
    ],
    colors: ["Dorado", "Rosado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 63,
    name: "NP9 - Pulsera",
    price: 75,
    category: "pulseras",
    material: "acero-316",
    description:
      "Pulsera Redonda De Acero Inoxidable 316 Con Circón, Chapado En Oro 18 Quilates Con Recubrimiento PVD Hipoalergénico",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031209451628924928/Pulsera-Redonda-De-Acero-Inoxidable-316-Con-Circ-n-Chapado-En-Oro-18-Quilates-Con-Recubrimiento-PVD-Hipoalerg-nico.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031209718378270720/NH50837984.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/10/2031209451637313536/Pulsera-Redonda-De-Acero-Inoxidable-316-Con-Circ-n-Chapado-En-Oro-18-Quilates-Con-Recubrimiento-PVD-Hipoalerg-nico-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 64,
    name: "NP10 - Pulsera de corazón",
    price: 75,
    category: "pulseras",
    material: "acero-316",
    description: "Forma De Corazón Acero Elegante Retro Estilo Simple Pulsera",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/6/7/1666401829904322560/Forma-De-Coraz-n-Acero-Elegante-Retro-Estilo-Simple-Pulsera.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/6/7/1666401829891739648/NH33144766.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 65,
    name: "NC28 - Collar corazón rosa",
    price: 75,
    category: "collares",
    material: "acero-316",
    description:
      "Collar Colgante Unisexo Corazón Acero Inoxidable 316 Chapado En Oro 18K Resistente Agua Con Cadena Electrochapada",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033414936499195904/Collar-Colgante-Unisexo-Coraz-n-Acero-Inoxidable-316-Chapado-En-Oro-18K-Resistente-Agua-Con-Cadena-Electrochapada.png",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 66,
    name: "NA10 - Aretes geométricos",
    price: 80,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes De Acero Inoxidable 304 Con Chapado En Oro 18 Quilates, Recubrimiento PVD Y Patrón Geométrico",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030798045800697856/Pendientes-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Recubrimiento-PVD-Y-Patr-n-Geom-trico.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030799336065077248/NH50812007.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/9/2030799351697248256/NH50812008.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 67,
    name: "NA11 - Aretes gotitas",
    price: 75,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316 Recubrimiento PVD Acero Titanio Gotitas De Agua Resistente Al Agua Y Al Deslustre Romántico Dulce Estilo Simple Pendientes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/27/1806257397040287744/Chapados-en-oro-de-18k-Acero-Inoxidable-316-Recubrimiento-PVD-Acero-Titanio-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Rom-ntico-Dulce-Estilo-Simple-Pendientes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/27/1806257360281407488/Chapados-en-oro-de-18k-Acero-Inoxidable-316-Recubrimiento-PVD-Acero-Titanio-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Rom-ntico-Dulce-Estilo-Simple-Pendientes-Para-Mujeres-1.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 68,
    name: "NA12 - Aretes gotitas",
    price: 75,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316 Recubrimiento PVD Acero Titanio Gotitas De Agua Resistente Al Agua Y Al Deslustre Romántico Dulce Estilo Simple Pendientes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/22/1771126242704232448/Chapados-en-oro-de-18k-Acero-Inoxidable-316-Recubrimiento-PVD-Acero-Titanio-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Rom-ntico-Dulce-Estilo-Simple-Pendientes-Para-Mujeres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/9/1777512846637273088/Chapados-en-oro-de-18k-Acero-Inoxidable-316-Recubrimiento-PVD-Acero-Titanio-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Rom-ntico-Dulce-Estilo-Simple-Pendientes-Para-Mujeres-6.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 69,
    name: "NA13 - Aretes corazón",
    price: 75,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes De Gota Para Mujer Con Forma De Corazón, Chapado En Oro 18K Y Acero Inoxidable 316 Resistente Al Agua",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/16/2012118188397039616/Pendientes-De-Gota-Para-Mujer-Con-Forma-De-Coraz-n-Chapado-En-Oro-18K-Y-Acero-Inoxidable-316-Resistente-Al-Agua.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/16/2012118187293937664/Pendientes-De-Gota-Para-Mujer-Con-Forma-De-Coraz-n-Chapado-En-Oro-18K-Y-Acero-Inoxidable-316-Resistente-Al-Agua-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 70,
    name: "NA14 - Aretes dorados",
    price: 80,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable Chapado Al Vacío (En El Horno) Aretes De Oro De 18K Con Incrustaciones De Zirconia En Forma De Corazón",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/21/1991706798289195008/30416-Acero-Inoxidable-Chapado-Al-Vac-o-En-El-Horno-Aretes-De-Oro-De-18K-Con-Incrustaciones-De-Zirconia-En-Forma-De-Coraz-n.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/21/1991706797605523456/NH48961951.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/21/1991706798326943744/NH48961952.jpg",
    ],
    colors: ["Corazón", "Cuadrados"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 71,
    name: "NA15 - Aretes con perlas",
    price: 80,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes De Estilo Minimalista Para Mujeres De Acero Inoxidable 304316 Con Perla De Imitación Y Zirconia, Chapados En Oro Real De 18K Por Electroplacado Al Vacío (En Horno)",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/17/1990321880615227392/NH48817051.jpg",
    ],
    colors: ["Dorados"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 72,
    name: "NA16 - Aretes redondos",
    price: 75,
    category: "aretes",
    material: "acero-316",
    description:
      "304316 Acero Inoxidable Chapado Al Vacío (En Horno) 18K Chapado En Oro Real Redondo Sin Material De Incrustación Aretes Adecuados Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/18/1990662564081700864/304316-Acero-Inoxidable-Chapado-Al-Vac-o-En-Horno-18K-Chapado-En-Oro-Real-Redondo-Sin-Material-De-Incrustaci-n-Aretes-Adecuados-Para-Mujeres.jpg",
    ],
    colors: ["Pequeños", "Grandes"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 73,
    name: "NC29 - Collar de nube",
    price: 75,
    category: "collares",
    material: "acero-316",
    description:
      "Collar Colgante Unisexo Con Patrón De Nubes, Chapado En Oro 18K, Acero Inoxidable 316 Resistente Al Agua",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033422196319326208/Collar-Colgante-Unisexo-Con-Patr-n-De-Nubes-Chapado-En-Oro-18K-Acero-Inoxidable-316-Resistente-Al-Agua.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033422197506314240/Collar-Colgante-Unisexo-Con-Patr-n-De-Nubes-Chapado-En-Oro-18K-Acero-Inoxidable-316-Resistente-Al-Agua-2.png",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 74,
    name: "NC30 - Collares",
    price: 85,
    category: "collares",
    material: "acero-316",
    description:
      "Collar Colgante Mujer Acero Inoxidable 316 Corazón Chapado Oro 18K Con Cadena Marinera Resistente Agua Y Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033428325690642432/Collar-Colgante-Mujer-Acero-Inoxidable-316-Coraz-n-Chapado-Oro-18K-Con-Cadena-Marinera-Resistente-Agua-Y-Deslustre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033428324482682880/Collar-Colgante-Mujer-Acero-Inoxidable-316-Coraz-n-Chapado-Oro-18K-Con-Cadena-Marinera-Resistente-Agua-Y-Deslustre-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/14/1922483779717435392/Collar-Colgante-Mujer-Acero-Inoxidable-316-Coraz-n-Chapado-Oro-18K-Con-Cadena-Marinera-Resistente-Agua-Y-Deslustre-5.jpg",
    ],
    colors: ["Moño", "Corazón"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 75,
    name: "NP11 - Pulsera corazón grande",
    price: 90,
    category: "pulseras",
    material: "acero-316",
    description:
      "Pulsera De Doble Capa Con Colgante De Corazón De Acero Inoxidable 316 Chapado En Oro De 18K, Electrochapado Al Vacío (en Horno) Y Cadena Irregular",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/4/1996434286395396096/Collar-De-Doble-Capa-Con-Colgante-De-Coraz-n-De-Acero-Inoxidable-316-Chapado-En-Oro-De-18K-Electrochapado-Al-Vac-o-en-Horno-Y-Cadena-Irregular-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 76,
    name: "NA17 - Aretes ronda",
    price: 85,
    category: "aretes",
    material: "acero-316",
    description:
      "Aretes Para Mujer Con Patrón Ronda, Chapado En Oro 18K Con Recubrimiento PVD, Acero Inoxidable 316, Resistentes Al Agua Y Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/16/2012117387960258560/Aretes-Para-Mujer-Con-Patr-n-Ronda-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-Acero-Inoxidable-316-Resistentes-Al-Agua-Y-Deslustre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/16/2012117387284975616/Aretes-Para-Mujer-Con-Patr-n-Ronda-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-Acero-Inoxidable-316-Resistentes-Al-Agua-Y-Deslustre-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 77,
    name: "NA18 - Aretes cascarón",
    price: 95,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Cascarón Acero Inoxidable 316 Elegante Estilo Clásico Resistente Al Agua Y Al Deslustre Pendientes",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/23/1925837357764972544/Chapado-En-Oro-Aut-ntico-Cascar-n-Acero-Inoxidable-316-Elegante-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/23/1925837357853052928/Chapado-En-Oro-Aut-ntico-Cascar-n-Acero-Inoxidable-316-Elegante-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/23/1925837357563645952/Chapado-En-Oro-Aut-ntico-Cascar-n-Acero-Inoxidable-316-Elegante-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 78,
    name: "NA19 - Aretes asimétricos",
    price: 99,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Asimétrico Geométrico Casual Estilo Simple Aretes Para Mujeres",
    images: [
      "/img/aretes_varios1.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/18/1913071940239757312/Acero-Inoxidable-316-Asim-trico-Geom-trico-Casual-Estilo-Simple-Aretes-Para-Mujeres-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/18/1913048923879116801/NH43633964.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/18/1913074340870623233/NH43633965.jpg",
    ],
    colors: ["A", "B", "C"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 79,
    name: "NA20 - Aretes varios",
    price: 85,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Asimétrico Geométrico Casual Estilo Simple Aretes Para Mujeres",
    images: [
      "/img/aretes_varios2.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/18/1913048924441153536/Acero-Inoxidable-316-Asim-trico-Geom-trico-Casual-Estilo-Simple-Aretes-Para-Mujeres-1.jpg",
      "",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 80,
    name: "NA21 - Aretes cascarón",
    price: 85,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Cascarón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Retro Estilo Clásico Aretes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/11/1910580088567631872/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Cl-sico-Aretes-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/26/1926916775824461824/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Cl-sico-Aretes-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/11/1910580088861233152/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Cl-sico-Aretes-Para-Mujeres-5.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 81,
    name: "NA22 - Aretes perla flor",
    price: 90,
    category: "aretes",
    material: "acero-316",
    description:
      "304316 Acero Inoxidable Chapado Al Vacío (En Horno) Chapado En Oro Real De 18K Imitación De Perla Flor Aretes Adecuados Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/18/1990669409676562432/304316-Acero-Inoxidable-Chapado-Al-Vac-o-En-Horno-Chapado-En-Oro-Real-De-18K-Imitaci-n-De-Perla-Flor-Aretes-Adecuados-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/18/1990669410066632704/304316-Acero-Inoxidable-Chapado-Al-Vac-o-En-Horno-Chapado-En-Oro-Real-De-18K-Imitaci-n-De-Perla-Flor-Aretes-Adecuados-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/18/1990669409672368128/304316-Acero-Inoxidable-Chapado-Al-Vac-o-En-Horno-Chapado-En-Oro-Real-De-18K-Imitaci-n-De-Perla-Flor-Aretes-Adecuados-Para-Mujeres-3.jpg",
    ],
    colors: ["Dorado", "Dos colores"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 82,
    name: "NA23 - Aretes cuadrados",
    price: 85,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Cuadrado Electrochapado Sin Piedras Estilo Simple Pendientes",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/9/1877237068632035328/Acero-Inoxidable-316-Cuadrado-Electrochapado-Sin-Piedras-Estilo-Simple-Pendientes.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/9/1877239271417581568/Acero-Inoxidable-316-Cuadrado-Electrochapado-Sin-Piedras-Estilo-Simple-Pendientes-3.jpeg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 83,
    name: "NA24 - Aretes geométricos tridimensionales",
    price: 85,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes Para Mujer En Acero Inoxidable 316 Chapados Y Bañados En Oro Con Diseño Geométrico Tridimensional",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/3/1709088207842447360/Pendientes-Para-Mujer-En-Acero-Inoxidable-316-Chapados-Y-Ba-ados-En-Oro-Con-Dise-o-Geom-trico-Tridimensional.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/17/2012449010954145792/Pendientes-Para-Mujer-En-Acero-Inoxidable-316-Chapados-Y-Ba-ados-En-Oro-Con-Dise-o-Geom-trico-Tridimensional-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/17/2012449011243552768_2/Pendientes-Para-Mujer-En-Acero-Inoxidable-316-Chapados-Y-Ba-ados-En-Oro-Con-Dise-o-Geom-trico-Tridimensional-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/3/1709088680557285376/Pendientes-Para-Mujer-En-Acero-Inoxidable-316-Chapados-Y-Ba-ados-En-Oro-Con-Dise-o-Geom-trico-Tridimensional-6.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 84,
    name: "NAN19 - Anillos abiertos",
    price: 90,
    category: "anillos",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento De Iones (IP) Geométrico Resistente Al Agua Y Al Deslustre Estilo Simple Viajar Diariamente Anillos Abiertos Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/11/1833752723653267456/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Simple-Viajar-Diariamente-Anillos-Abiertos-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/11/1833752724542459904/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Simple-Viajar-Diariamente-Anillos-Abiertos-Para-Mujeres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/11/1833753893151051776/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Simple-Viajar-Diariamente-Anillos-Abiertos-Para-Mujeres-1.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 85,
    name: "NC31 - Collar de gota de agua",
    price: 90,
    category: "collares",
    material: "acero-316",
    description:
      "Cadena Con Colgante De Gota De Agua, Estilo Minimalista Con Borla, Chapado En Oro De 18K, Acero Inoxidable 316, Electrochapado Al Vacío",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/7/2008748920833970176/Pendientes-Largos-De-Cadena-Con-Colgante-De-Gota-De-Agua-Estilo-Minimalista-Con-Borla-Chapado-En-Oro-De-18K-Acero-Inoxidable-316-Electrochapado-Al-Vac-o-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 86,
    name: "NC32 - Collares botas",
    price: 90,
    category: "collares",
    material: "acero-316",
    description:
      "Collar Colgante Mujer Acero Inoxidable 316 Chapado Oro 18K Con Cadena Marinera Y Recubrimiento PVD",

    images: [
      "img/collar_varios1.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033425014358937600/Collar-Colgante-Mujer-Acero-Inoxidable-316-Chapado-Oro-18K-Con-Cadena-Marinera-Y-Recubrimiento-PVD-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/4/1896748277462863872/Collar-Colgante-Mujer-Acero-Inoxidable-316-Chapado-Oro-18K-Con-Cadena-Marinera-Y-Recubrimiento-PVD-4.jpg",
    ],
    colors: ["A", "B", "C"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 87,
    name: "NC33 - Collar estrella de mar con perla",
    price: 90,
    category: "collares",
    material: "acero-316",
    description:
      "Collar De Acero Inoxidable 316 Con Chapado En Oro 18 Quilates, Diseño Estrella De Mar Con Perla, Cadena Figaro Hipoalergénica",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/11/2031740985867898880/Collar-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18-Quilates-Dise-o-Estrella-De-Mar-Con-Perla-Cadena-Figaro-Hipoalerg-nica.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/11/2031740985498800128/Collar-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18-Quilates-Dise-o-Estrella-De-Mar-Con-Perla-Cadena-Figaro-Hipoalerg-nica-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/11/2031740985964367872/Collar-De-Acero-Inoxidable-316-Con-Chapado-En-Oro-18-Quilates-Dise-o-Estrella-De-Mar-Con-Perla-Cadena-Figaro-Hipoalerg-nica-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 88,
    name: "NP12 - Pulsera océano",
    price: 85,
    category: "pulseras",
    material: "acero-316",
    description:
      "Pulsera Asimétrica De Acero Inoxidable 316 Para Mujer Con Cadena De Serpiente Y Patrón Océano, Con Revestimiento De 0.03µm-0.05µm",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033450421812596736/Pulsera-Asim-trica-De-Acero-Inoxidable-316-Para-Mujer-Con-Cadena-De-Serpiente-Y-Patr-n-Oc-ano-Con-Revestimiento-De-0-03-m-0-05-m.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033450422273970176/Pulsera-Asim-trica-De-Acero-Inoxidable-316-Para-Mujer-Con-Cadena-De-Serpiente-Y-Patr-n-Oc-ano-Con-Revestimiento-De-0-03-m-0-05-m-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033450422051672064/Pulsera-Asim-trica-De-Acero-Inoxidable-316-Para-Mujer-Con-Cadena-De-Serpiente-Y-Patr-n-Oc-ano-Con-Revestimiento-De-0-03-m-0-05-m-1.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 89,
    name: "NC34 - Collar piedra café",
    price: 85,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Geométrico Resistente Al Agua Y Al Deslustre Clásico Boda Hecho A Mano Cadena De Eslabones Cubanos Cadena De Eslabones Cubanos",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/10/1932332415758503936/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Cl-sico-Boda-Hecho-A-Mano-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Collar-Gargantilla-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/21/1848185344852365312/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Cl-sico-Boda-Hecho-A-Mano-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Collar-Gargantilla-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/21/1848185343308861440/NH44419106.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 90,
    name: "NC35 - Collares varios",
    price: 85,
    category: "collares",
    material: "acero-316",
    description:
      "Collar Colgante Para Mujer En Acero Inoxidable 316 Con Chapado En Oro 18K, Cadena De Bolas Y Patrón Océano Con Recubrimiento PVD",

    images: [
      "img/collar_varios2.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033418183695798272/Collar-Colgante-Para-Mujer-En-Acero-Inoxidable-316-Con-Chapado-En-Oro-18K-Cadena-De-Bolas-Y-Patr-n-Oc-ano-Con-Recubrimiento-PVD-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033418950745919488/NH50975954.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033418952914374656/NH50975955.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033418960803860480/NH50975956.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033418995029381120/NH50975957.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/16/2033419013081665536/NH50975958.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/14/2032722109502984192/Collar-Colgante-Para-Mujer-En-Acero-Inoxidable-316-Con-Chapado-En-Oro-18K-Cadena-De-Bolas-Y-Patr-n-Oc-ano-Con-Recubrimiento-PVD-5.jpg",
    ],
    colors: ["A", "B", "C", "D", "E"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 91,
    name: "NAN20 - Anillos ovalados",
    price: 50,
    category: "anillos",
    material: "acero-316",
    description:
      "Anillo De Acero Inoxidable 316 De Gota De Aceite Ovalada Simple De Moda, Alambre En Espiral Vintage, Electrochapado En Oro De 18k, Anillo De Mujer De Acero De Titanio Chapado Al Vacío Real.",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/10/1987731161308336128/Anillo-De-Acero-Inoxidable-316-De-Gota-De-Aceite-Ovalada-Simple-De-Moda-Alambre-En-Espiral-Vintage-Electrochapado-En-Oro-De-18k-Anillo-De-Mujer-De-Acero-De-Titanio-Chapado-Al-Vac-o-Real-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/10/1987734342553702400/Anillo-De-Acero-Inoxidable-316-De-Gota-De-Aceite-Ovalada-Simple-De-Moda-Alambre-En-Espiral-Vintage-Electrochapado-En-Oro-De-18k-Anillo-De-Mujer-De-Acero-De-Titanio-Chapado-Al-Vac-o-Real-.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/27/1960589836121411584/Anillo-De-Acero-Inoxidable-316-De-Gota-De-Aceite-Ovalada-Simple-De-Moda-Alambre-En-Espiral-Vintage-Electrochapado-En-Oro-De-18k-Anillo-De-Mujer-De-Acero-De-Titanio-Chapado-Al-Vac-o-Real-2.jpg",
    ],
    colors: ["Negro", "Blanco", "Rojo"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 92,
    name: "NP13 - Pulseras campana",
    price: 55,
    category: "pulseras",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Campana Acero Inoxidable Estilo Simple Resistente Al Agua Y Al Deslustre Pulsera",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/2/20/1759741591548989440/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Campana-Acero-Inoxidable-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Pulsera.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/2/24/1761356925762805760/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Campana-Acero-Inoxidable-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Pulsera-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/2/24/1761354291630841856/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Campana-Acero-Inoxidable-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Pulsera-2.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 93,
    name: "NA25 - Aretes varios",
    price: 70,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes De Mujer Estilo Europeo Y Americano De Acero Inoxidable 316 Con Lazo, Flor Colorida, Geométrica, Espiral, Incrustada Con Perlas, Chapado En Oro De 18K, Electrochapado Al Vacío, Serie De Horneado",

    images: ["img/aretes_varios3.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 94,
    name: "NC36 - Collar elegante",
    price: 60,
    category: "collares",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Ronda Electrochapado Circón Elegante Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/3/1907593515903356928/Acero-Inoxidable-316-Ronda-Electrochapado-Circ-n-Elegante-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/3/1907593516029186048/Acero-Inoxidable-316-Ronda-Electrochapado-Circ-n-Elegante-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/3/1907593516339564544/Acero-Inoxidable-316-Ronda-Electrochapado-Circ-n-Elegante-Collar-Colgante-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 95,
    name: "NAN21 - Anillos",
    price: 75,
    category: "anillos",
    material: "acero-316",
    description:
      "Anillo Rectangular Irregular De Acero Inoxidable 316 Con Zirconia Y Chapado En Oro Real De 18K Por Electrochapado Al Vacío (en Horno) Para Mujeres",

    images: [
      "img/anillos_varios9.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/10/1987712372206342144/Anillo-Rectangular-Irregular-De-Acero-Inoxidable-316-Con-Zirconia-Y-Chapado-En-Oro-Real-De-18K-Por-Electrochapado-Al-Vac-o-en-Horno-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/10/1987712372147621888/Anillo-Rectangular-Irregular-De-Acero-Inoxidable-316-Con-Zirconia-Y-Chapado-En-Oro-Real-De-18K-Por-Electrochapado-Al-Vac-o-en-Horno-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/10/1987712372189564928/Anillo-Rectangular-Irregular-De-Acero-Inoxidable-316-Con-Zirconia-Y-Chapado-En-Oro-Real-De-18K-Por-Electrochapado-Al-Vac-o-en-Horno-Para-Mujeres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/10/1987712372361531392/Anillo-Rectangular-Irregular-De-Acero-Inoxidable-316-Con-Zirconia-Y-Chapado-En-Oro-Real-De-18K-Por-Electrochapado-Al-Vac-o-en-Horno-Para-Mujeres-4.jpg",
    ],
    colors: ["A", "B", "C"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 96,
    name: "NP14 - Pulsera corazones",
    price: 60,
    category: "pulseras",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Forma De Corazón Electrochapado Chapado En Oro Auténtico De 18 Quilates Elegante Estilo Simple Resistente Al Agua Y Al Deslustre Cadena De Eslabones Cubanos Cadena De Eslabones Cubano",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/17/1858080130036011008/Acero-Inoxidable-316-Forma-De-Coraz-n-Electrochapado-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Elegante-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Oro-Pulsera-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/17/1858080103448317952/Acero-Inoxidable-316-Forma-De-Coraz-n-Electrochapado-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Elegante-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Oro-Pulsera.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/17/1858080120468803584/Acero-Inoxidable-316-Forma-De-Coraz-n-Electrochapado-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Elegante-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Oro-Pulsera-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/18/1869286242819117056/Acero-Inoxidable-316-Forma-De-Coraz-n-Electrochapado-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Elegante-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Oro-Pulsera-1.jpeg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 97,
    name: "NA26 - Aretes casual",
    price: 60,
    category: "aretes",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 16 Quilates Blanco Oro Plateado Chapado En Oro Color Sólido Acero Inoxidable 316 Casual Resistente Al Agua Y Al Deslustre Pendientes",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/27/1784094156054990848/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-16-Quilates-Blanco-Oro-Plateado-Chapado-En-Oro-Color-S-lido-Acero-Inoxidable-316-Casual-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/27/1784094156243734528/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-16-Quilates-Blanco-Oro-Plateado-Chapado-En-Oro-Color-S-lido-Acero-Inoxidable-316-Casual-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/27/1784094155614588928/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-16-Quilates-Blanco-Oro-Plateado-Chapado-En-Oro-Color-S-lido-Acero-Inoxidable-316-Casual-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 98,
    name: "NA27 - Aretes con diamante",
    price: 59,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes Básicos De Seis Garras Con Un Solo Diamante, Mini De Acero De Titanio Dorado, No Se Decolora, De Acero Inoxidable 316, Con Estrella De Zirconia, Pendientes De Mujer, Joyería Chapada En Oro De 18K.",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/19/1991162165276577792/Pendientes-B-sicos-De-Seis-Garras-Con-Un-Solo-Diamante-Mini-De-Acero-De-Titanio-Dorado-No-Se-Decolora-De-Acero-Inoxidable-316-Con-Estrella-De-Zirconia-Pendientes-De-Mujer-Joyer-a-Chapada-En-Oro-De-18K-.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/19/1991162165222051840/Pendientes-B-sicos-De-Seis-Garras-Con-Un-Solo-Diamante-Mini-De-Acero-De-Titanio-Dorado-No-Se-Decolora-De-Acero-Inoxidable-316-Con-Estrella-De-Zirconia-Pendientes-De-Mujer-Joyer-a-Chapada-En-Oro-De-18K-3.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 99,
    name: "NA28 - Aretes con perla",
    price: 59,
    category: "aretes",
    material: "acero-316",
    description:
      "Aretes De Acero Inoxidable 316 Con Cuentas Y Patrón De Globos, Chapado En Oro Auténtico De 18 Quilates Con Recubrimiento PVD De 0.03µm",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/7/2030281641078951936/Aretes-De-Acero-Inoxidable-316-Con-Cuentas-Y-Patr-n-De-Globos-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Con-Recubrimiento-PVD-De-0-03-m.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/7/2030281641188003840/Aretes-De-Acero-Inoxidable-316-Con-Cuentas-Y-Patr-n-De-Globos-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Con-Recubrimiento-PVD-De-0-03-m-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/7/2030281641074757632/Aretes-De-Acero-Inoxidable-316-Con-Cuentas-Y-Patr-n-De-Globos-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Con-Recubrimiento-PVD-De-0-03-m-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/7/2030281904682569728/Aretes-De-Acero-Inoxidable-316-Con-Cuentas-Y-Patr-n-De-Globos-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Con-Recubrimiento-PVD-De-0-03-m-5.jpg",
    ],
    colors: ["Dorado", "Rosado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 100,
    name: "NAN22 - Anillo casual",
    price: 65,
    category: "anillos",
    material: "acero-316",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316 Recubrimiento PVD Acrílico Rectángulo Resistente Al Agua Y Al Deslustre Básico Estilo Clásico Viajar Diariamente Anillos Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/23/1771417012485099520/Chapados-en-oro-de-18k-Acero-Inoxidable-316-Recubrimiento-PVD-Acr-lico-Rect-ngulo-Resistente-Al-Agua-Y-Al-Deslustre-B-sico-Estilo-Cl-sico-Viajar-Diariamente-Anillos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/23/1771417012736757760/Chapados-en-oro-de-18k-Acero-Inoxidable-316-Recubrimiento-PVD-Acr-lico-Rect-ngulo-Resistente-Al-Agua-Y-Al-Deslustre-B-sico-Estilo-Cl-sico-Viajar-Diariamente-Anillos-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/23/1771417012568985600/Chapados-en-oro-de-18k-Acero-Inoxidable-316-Recubrimiento-PVD-Acr-lico-Rect-ngulo-Resistente-Al-Agua-Y-Al-Deslustre-B-sico-Estilo-Cl-sico-Viajar-Diariamente-Anillos-Para-Mujeres-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: ["5", "6", "7", "8", "9", "10"],
    trending: false,
    active: true,
  },

  {
    id: 101,
    name: "NAN23 - Anillo con piedra",
    price: 60,
    category: "anillos",
    material: "acero-316",
    description:
      "Anillo Abierto De Piedra Semipreciosa Ovalada De Acero Inoxidable 316 Chapado En Oro De 18K Para Mujeres, Anillo De Piedra Natural De Acero De Titanio Que No Se Desvanece",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/10/2009907807075307520_2/Anillo-Abierto-De-Piedra-Semipreciosa-Ovalada-De-Acero-Inoxidable-316-Chapado-En-Oro-De-18K-Para-Mujeres-Anillo-De-Piedra-Natural-De-Acero-De-Titanio-Que-No-Se-Desvanece.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/9/1987359641239162880/Anillo-Abierto-De-Piedra-Semipreciosa-Ovalada-De-Acero-Inoxidable-316-Chapado-En-Oro-De-18K-Para-Mujeres-Anillo-De-Piedra-Natural-De-Acero-De-Titanio-Que-No-Se-Desvanece-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/10/2009908527275053056/NH50045277.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/10/2009908451718860800/NH50045278.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 102,
    name: "NP15 - Pulsera",
    price: 85,
    category: "pulseras",
    material: "acero-316",
    description:
      "Acero Inoxidable 304 Acero Inoxidable 316 Geométrico Estilo Simple Cadena Portacables Pulsera Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/22/1859864280510369792/Acero-Inoxidable-304-Acero-Inoxidable-316-Geom-trico-Estilo-Simple-Cadena-Portacables-Pulsera-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/22/1859864282037096448/Acero-Inoxidable-304-Acero-Inoxidable-316-Geom-trico-Estilo-Simple-Cadena-Portacables-Pulsera-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/22/1859864291948236800/NH41170366.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 103,
    name: "NC37 - Collar girasol",
    price: 70,
    category: "collares",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Girasol Acero Inoxidable Estilo Vintage Resistente Al Agua Y Al Deslustre Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/22/1715942149985538048/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Girasol-Acero-Inoxidable-Estilo-Vintage-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/22/1715942152204324864/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Girasol-Acero-Inoxidable-Estilo-Vintage-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/22/1715942154360197120/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Girasol-Acero-Inoxidable-Estilo-Vintage-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante-2.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 104,
    name: "NC38 - Collar corazón",
    price: 70,
    category: "collares",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Girasol Acero Inoxidable Estilo Vintage Resistente Al Agua Y Al Deslustre Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/24/1716651088893054976/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Forma-De-Coraz-n-Acero-Inoxidable-Elegante-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/12/3/1731157267572723712/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Forma-De-Coraz-n-Acero-Inoxidable-Elegante-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/12/3/1731157247515561984/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Forma-De-Coraz-n-Acero-Inoxidable-Elegante-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/29/1773530479484604416/NH36527699.jpg",
    ],
    colors: ["Rojo", "Verde", "Blanco"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 105,
    name: "NC39 - Collar diamante",
    price: 65,
    category: "collares",
    material: "acero-316",
    description:
      "Collar Colgante Con Cadena Portacables En Acero Inoxidable 316, Chapado En Oro 18K, Resistente Al Agua, Con Diamante Artificial Oval",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/9/2020805632151654400/Collar-Colgante-Con-Cadena-Portacables-En-Acero-Inoxidable-316-Chapado-En-Oro-18K-Resistente-Al-Agua-Con-Diamante-Artificial-Oval-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/9/2020805634668236800/Collar-Colgante-Con-Cadena-Portacables-En-Acero-Inoxidable-316-Chapado-En-Oro-18K-Resistente-Al-Agua-Con-Diamante-Artificial-Oval-3.png",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 106,
    name: "NC40 - Collar marca negra",
    price: 70,
    category: "collares",
    material: "acero-316",
    description:
      "Collar De Acero De Titanio Con Colgante De Marca Negra De Celebridad En Internet De Venta Caliente Transfronteriza Para Mujeres, Versátil, De Alta Gama, Moda De Lujo Ligero, Cadena De Clavícula De Zirconia",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/9/1987391527525158912/Collar-De-Acero-De-Titanio-Con-Colgante-De-Marca-Negra-De-Celebridad-En-Internet-De-Venta-Caliente-Transfronteriza-Para-Mujeres-Vers-til-De-Alta-Gama-Moda-De-Lujo-Ligero-Cadena-De-Clav-cula-De-Zirconia-De-Acero-Inoxidable-304-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/9/1987391526308810752/Collar-De-Acero-De-Titanio-Con-Colgante-De-Marca-Negra-De-Celebridad-En-Internet-De-Venta-Caliente-Transfronteriza-Para-Mujeres-Vers-til-De-Alta-Gama-Moda-De-Lujo-Ligero-Cadena-De-Clav-cula-De-Zirconia-De-Acero-Inoxidable-304-4.png",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 107,
    name: "NC41 - Collar gotitas de agua",
    price: 70,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado De Larga Duración. Recubrimiento De Iones (IP) Chapado En Oro Auténtico Oro De 18 Quilates Gotitas De Agua Acero Inoxidable 316 Cobre Elegante Princesa Lindo Resistente Al Agua Y Al Deslustre Acero",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/27/1927358541799231488/Chapado-De-Larga-Duraci-n-Recubrimiento-De-Iones-IP-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Gotitas-De-Agua-Acero-Inoxidable-316-Cobre-Elegante-Princesa-Lindo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Cierre-Con-Gatillo-De-Langosta-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/19/1957651179081175040/Chapado-De-Larga-Duraci-n-Recubrimiento-De-Iones-IP-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Gotitas-De-Agua-Acero-Inoxidable-316-Cobre-Elegante-Princesa-Lindo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Cierre-Con-Gatillo-De-Langosta-Collar-Colgante-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/27/1927358541761482752/Chapado-De-Larga-Duraci-n-Recubrimiento-De-Iones-IP-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Gotitas-De-Agua-Acero-Inoxidable-316-Cobre-Elegante-Princesa-Lindo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Cierre-Con-Gatillo-De-Langosta-Collar-Colgante-2.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 108,
    name: "NC42 - Collar cuadrado",
    price: 75,
    category: "collares",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Cuadrado Acero Inoxidable Acero Titanio Elegante Estilo Simple Resistente Al Agua Y Al Deslustre Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/5/27/1662473492504907776/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Cuadrado-Acero-Inoxidable-Acero-Titanio-Elegante-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/12/11/1734055617871613952/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Cuadrado-Acero-Inoxidable-Acero-Titanio-Elegante-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 109,
    name: "NC43 - Collar de cuentas dobles",
    price: 50,
    category: "collares",
    material: "acero-316",
    description:
      "Collar De Cadena De Acero Inoxidable 316 Chapado En Oro De 18K, Electrochapado Al Vacío (en Horno), Sin Material De Incrustación, Impresión De Cadena, Electrochapado 04",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/3/1996143068130185216/Collar-De-Cadena-De-Acero-Inoxidable-316-Chapado-En-Oro-De-18K-Electrochapado-Al-Vac-o-en-Horno-Sin-Material-De-Incrustaci-n-Impresi-n-De-Cadena-Electrochapado-04-Collar-De-Cruz-Plana-Con-Doble-Cuenta-Para-Unisex-D-a-Nacional.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/3/1996143590253924352_2/NH49260411.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/3/1996143590253924352/NH49260409.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 110,
    name: "NAN24 - Anillos varios",
    price: 50,
    category: "anillos",
    material: "acero-304",
    description:
      "Estilo Moderno Estilo Clásico Flor Acero Inoxidable 304 Enchapado Anillos Abiertos",

    images: [
      "img/anillos_varios10.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/27/1839568771157725184/Joyer-a-Al-Por-Mayor-Estilo-Moderno-Estilo-Cl-sico-Flor-Acero-Inoxidable-304-Enchapado-Anillos-Abiertos-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/27/1839568776484491264/Joyer-a-Al-Por-Mayor-Estilo-Moderno-Estilo-Cl-sico-Flor-Acero-Inoxidable-304-Enchapado-Anillos-Abiertos-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/6/1842816637426864128/Joyer-a-Al-Por-Mayor-Estilo-Moderno-Estilo-Cl-sico-Flor-Acero-Inoxidable-304-Enchapado-Anillos-Abiertos-1.png",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 111,
    name: "NAN25 - Anillos varios",
    price: 50,
    category: "anillos",
    material: "acero-304",
    description:
      "Recubrimiento De Iones (IP) Ronda Estrella De Mar Flor Acero Inoxidable 304 Estilo Vintage Estilo Simple Resistente Al Agua Y Al Deslustre Anillos Abiertos",

    images: [
      "img/anillos_varios11.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/12/1800804627516624896/Recubrimiento-De-Iones-IP-Ronda-Estrella-De-Mar-Flor-Acero-Inoxidable-304-Estilo-Vintage-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Anillos-Abiertos-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/12/1800804657161965568/Recubrimiento-De-Iones-IP-Ronda-Estrella-De-Mar-Flor-Acero-Inoxidable-304-Estilo-Vintage-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Anillos-Abiertos-6.png",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 112,
    name: "NAN26 - Anillos varios",
    price: 85,
    category: "anillos",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Geométrico Recubrimiento PVD Carcasa Blanca Chapado En Oro Auténtico Casual Estilo Nórdico Retro Resistente Al Agua Y Al Deslustre Irregular Acero Quirúrgico",

    images: ["img/anillos_varios12.png"],
    colors: ["A", "B", "C", "D"],
    sizes: ["7", "8"],
    trending: true,
    active: true,
  },

  {
    id: 113,
    name: "NAN27 - Anillos varios",
    price: 40,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo De Moda Para Mujer Diseño De Concha Dorada 18K Juego De Hojas Cruzadas Accesorio De Joyería Elegante Y Sencillo",

    images: ["img/anillos_varios13.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 114,
    name: "NAN28 - Anillos varios",
    price: 40,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo Abierto De Hoja Cruzada De Concha De Estrella De Mar Y Girasol De Venta Caliente Transfronteriza, Chapado En Oro, Joyería De Acero Inoxidable De Moda Y Tendencia, Anti-decoloración, Al Por Mayor, Unisex",

    images: [
      "img/anillos_varios14.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/13/1988790560957272064/Anillo-Abierto-De-Hoja-Cruzada-De-Concha-De-Estrella-De-Mar-Y-Girasol-De-Venta-Caliente-Transfronteriza-Chapado-En-Oro-Joyer-a-De-Acero-Inoxidable-De-Moda-Y-Tendencia-Anti-decoloraci-n-Al-Por-Mayor-Unisex-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/13/1988790561112461312/Anillo-Abierto-De-Hoja-Cruzada-De-Concha-De-Estrella-De-Mar-Y-Girasol-De-Venta-Caliente-Transfronteriza-Chapado-En-Oro-Joyer-a-De-Acero-Inoxidable-De-Moda-Y-Tendencia-Anti-decoloraci-n-Al-Por-Mayor-Unisex-1.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    trending: true,
    active: true,
  },

  {
    id: 115,
    name: "NAN29 - Anillos simples",
    price: 40,
    category: "anillos",
    material: "acero-304",
    description:
      "Chapado En Oro Auténtico Geométrico Acero Inoxidable 304 Estilo Simple Resistente Al Agua Y Al Deslustre Anillos",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/12/19/1604771026321936384/Chapado-En-Oro-Aut-ntico-Geom-trico-Acero-Inoxidable-304-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Anillos-1.jpg",
    ],
    colors: ["Dorado", "Plateado", "Rosado"],
    sizes: ["5", "6", "7", "8", "9", "10"],
    trending: false,
    active: true,
  },

  {
    id: 116,
    name: "NAN30 - Anillos varios",
    price: 30,
    category: "anillos",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Cobre Hoja Forma De Corazón Recubrimiento PVD Circón Chapados En Oro De 18K Chapado En Platino Elegante Clásico Novedad Enchapado Anillos Abiertos Anillos",

    images: ["img/anillos_varios15.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 117,
    name: "NAN31 - Anillos varios",
    price: 55,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo Abierto De Estrella De Piedra Ambarina Vintage En Acero Inoxidable 18K Dorado Joyería Elegante Para Mujer Para Uso Diario Y Fiestas",

    images: ["img/anillos_varios16.png"],
    colors: ["Dorado", "Plateado"],
    sizes: ["A", "B", "C", "D"],
    trending: false,
    active: true,
  },

  {
    id: 118,
    name: "NAN32 - Anillos varios",
    price: 95,
    category: "anillos",
    material: "acero-304",
    description:
      "Estilo Clásico Flor Mariposa Nudo De Lazo Acero Inoxidable 304 Enchapado Anillos",

    images: ["img/anillos_varios18.png"],
    colors: ["A", "B", "C", "D", "E", "F"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 119,
    name: "NA29 - Aretes varios",
    price: 70,
    category: "aretes",
    material: "acero-304",
    description:
      "Pendientes De Mujer Anchor De Acero Inoxidable, Cuadrados, Imitación De Perla, Círculo Texturizado, Joyería Para Uso Diario Y Fiestas.",

    images: ["img/aretes_varios4.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 120,
    name: "NA30 - Aretes en tendencia",
    price: 70,
    category: "aretes",
    material: "acero-304",
    description:
      "Pendientes De Perlas De Algas Marinas De Acero De Titanio Elegantes Para Damas, Combinación De Colores, Flores, Accesorios De Moda De Alto Sentido, Patrón Geométrico Boho",

    images: ["img/aretes_varios9.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 121,
    name: "NC44 - Collar multicolor",
    price: 60,
    category: "collares",
    material: "acero-304",
    description:
      "Para Collar Unisexo De Cadena De Bolas Con Patrón De Bloque De Color En Estilo Dulce, Acabado En Electrochapado Dorado",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/27/2027271365249339392/Para-Collar-Unisexo-De-Cadena-De-Bolas-Con-Patr-n-De-Bloque-De-Color-En-Estilo-Dulce-Acabado-En-Electrochapado-Dorado.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/27/2027271369686913024/Para-Collar-Unisexo-De-Cadena-De-Bolas-Con-Patr-n-De-Bloque-De-Color-En-Estilo-Dulce-Acabado-En-Electrochapado-Dorado-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/27/2027271373008801792/Para-Collar-Unisexo-De-Cadena-De-Bolas-Con-Patr-n-De-Bloque-De-Color-En-Estilo-Dulce-Acabado-En-Electrochapado-Dorado-2.jpg",
    ],
    colors: ["Multicolor"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 122,
    name: "NC45 - Collares casuales",
    price: 60,
    category: "collares",
    material: "acero-304",
    description:
      "Collar Sencillo Con Cordón Y Cuentas Redondas, Diseño De Acero Inoxidable 304.",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/14/1834882548690456576/Collar-Sencillo-Con-Cord-n-Y-Cuentas-Redondas-Dise-o-De-Acero-Inoxidable-304-.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/23/1838044740235431936/Collar-Sencillo-Con-Cord-n-Y-Cuentas-Redondas-Dise-o-De-Acero-Inoxidable-304-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/14/1834882567988449280/Collar-Sencillo-Con-Cord-n-Y-Cuentas-Redondas-Dise-o-De-Acero-Inoxidable-304-2.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 123,
    name: "NC46 - Collares estilo playa",
    price: 130,
    category: "collares",
    material: "acero-304",
    description:
      "Nueva Concha Estrella De Mar Estilo Playa Del Océano COLLAR COLGANTE De Acero Inoxidable De Varios Elementos De Cuerda Joyería De Verano",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/20/1936121449324613632/NH44767203.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/20/1936121459047010304/NH44767204.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/31/1950875058788503552/NH44337826.png",
    ],
    colors: ["Verde", "Amarillo", "Celeste"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 124,
    name: "NC47 - Collar auténtico",
    price: 190,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Hipocampo Forma De Corazón Resistente Al Agua Y Al Deslustre Estilo INS Lindo Cadena De Clips Collar Con Múltiples Dijes Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/21/1925027908833906688/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Hipocampo-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-INS-Lindo-Cadena-De-Clips-Collar-Con-M-ltiples-Dijes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/21/1925027927733440512/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Hipocampo-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-INS-Lindo-Cadena-De-Clips-Collar-Con-M-ltiples-Dijes-Para-Mujeres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/21/1925027957341032448/NH43985627.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 125,
    name: "NC48 - Collar + pulsera",
    price: 140,
    category: "collares",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Recubrimiento De Iones (IP) Circón Ronda Resistente Al Agua Y Al Deslustre Casual Playa Conjunto De Joyas Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/16/1802331482262474752/Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Circ-n-Ronda-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Playa-Conjunto-De-Joyas-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/16/1802331481893376000/Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Circ-n-Ronda-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Playa-Conjunto-De-Joyas-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/16/1802331482266669056/Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Circ-n-Ronda-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Playa-Conjunto-De-Joyas-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/16/1802331482254086145/Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Circ-n-Ronda-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Playa-Conjunto-De-Joyas-Para-Mujeres-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 126,
    name: "NC49 - Collar + pulsera",
    price: 140,
    category: "collares",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Recubrimiento De Iones (IP) Circón Ronda Resistente Al Agua Y Al Deslustre Casual Playa Conjunto De Joyas Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/21/1804121926621335552/Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Circ-n-Ronda-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Playa-Conjunto-De-Joyas-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/21/1804121926214488064/Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Circ-n-Ronda-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Playa-Conjunto-De-Joyas-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/21/1804121926583586816/Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Circ-n-Ronda-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Playa-Conjunto-De-Joyas-Para-Mujeres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/21/1804121926571003904/Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Circ-n-Ronda-Resistente-Al-Agua-Y-Al-Deslustre-Casual-Playa-Conjunto-De-Joyas-Para-Mujeres-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 127,
    name: "NP16 - Pulsera de playa",
    price: 150,
    category: "pulseras",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapados en oro de 18k Cruzar Estrella De Mar Forma De Corazón Acero Inoxidable 316 Estilo Clásico Resistente Al Agua Y Al Deslustre Acero Quirúrgico Acero Inoxidable 316 Pulsera",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/11/1789283703931932672/Recubrimiento-PVD-Chapados-en-oro-de-18k-Cruzar-Estrella-De-Mar-Forma-De-Coraz-n-Acero-Inoxidable-316-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Acero-Inoxidable-316-Pulsera-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/11/1789285572863463424/NH36957611.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/11/1789283703789326336/Recubrimiento-PVD-Chapados-en-oro-de-18k-Cruzar-Estrella-De-Mar-Forma-De-Coraz-n-Acero-Inoxidable-316-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Acero-Inoxidable-316-Pulsera-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/11/1988062438431526912/Recubrimiento-PVD-Chapados-en-oro-de-18k-Cruzar-Estrella-De-Mar-Forma-De-Coraz-n-Acero-Inoxidable-316-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Acero-Inoxidable-316-Pulsera-9999.jpg",
    ],
    colors: ["Azul", "Rosa"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 128,
    name: "NA31 - Aretes flor",
    price: 145,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Flor Recubrimiento PVD Sin Piedras Chapado En Oro Auténtico Oro De 16 Quilates Blanco Oro Plateado Elegante Señora Romántico Resistente Al Agua Y Al Deslustre Pendientes",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/26/1948919871584735232/NH45848153.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/26/1948918197688340480/Acero-Inoxidable-316-Flor-Recubrimiento-PVD-Sin-Piedras-Chapado-En-Oro-Aut-ntico-Oro-De-16-Quilates-Blanco-Oro-Plateado-Elegante-Se-ora-Rom-ntico-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 129,
    name: "NA32 - Aretes estrella de mar",
    price: 155,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento De Iones (IP) Estrella De Mar Resistente Al Agua Y Al Deslustre Estilo Marino Playa Cadena Portacables Aretes Collar Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/9/1909896005415997440/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Marino-Playa-Cadena-Portacables-Aretes-Collar-Para-Mujeres-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/9/1909896015452966912/NH43317488.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 130,
    name: "NA33 - Aretes corazón plata",
    price: 120,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento De Iones (IP) Forma De Corazón Resistente Al Agua Y Al Deslustre Estilo Simple Pendientes Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/28/1806581622691205120/NH37496127.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 131,
    name: "NA34 - Aretes con perla",
    price: 115,
    category: "aretes",
    material: "acero-316",
    description:
      "Plata Rectángulo Acero Inoxidable 316 Perla Pendientes Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/3/1830884543222124544/NH39113176.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 132,
    name: "NA35 - Aretes redondos con perla",
    price: 110,
    category: "aretes",
    material: "acero-316",
    description:
      "Recubrimiento De Iones (IP) Chapado En Oro Auténtico Oro De 18 Quilates Blanco Oro Plateado Forma De Corazón Flor Acero Inoxidable 316 Casual Dulce Resistente Al Agua Y Al Deslustre Pendientes",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/1/1818825433827905536/Recubrimiento-De-Iones-IP-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Blanco-Oro-Plateado-Forma-De-Coraz-n-Flor-Acero-Inoxidable-316-Casual-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/1/1818825477788405760/NH38451226.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 133,
    name: "NA36 - Aretes cuadrados con perla",
    price: 110,
    category: "aretes",
    material: "acero-316",
    description:
      "Recubrimiento De Iones (IP) Chapado En Oro Auténtico Oro De 18 Quilates Blanco Oro Plateado Forma De Corazón Flor Acero Inoxidable 316 Casual Dulce Resistente Al Agua Y Al Deslustre Pendientes",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/1/1818825025625657344/NH38451213.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/1/1818825059133952000/NH38451214.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 134,
    name: "NA37 - Aretes con perla",
    price: 110,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento De Iones (IP) Geométrico Resistente Al Agua Y Al Deslustre Lujoso Romántico Aretes Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/2/1929376027205832704/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Lujoso-Rom-ntico-Aretes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/2/1929376644447997952/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Lujoso-Rom-ntico-Aretes-Para-Mujeres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/2/1929376023095414784/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Lujoso-Rom-ntico-Aretes-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/2/1929376045971148800/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Lujoso-Rom-ntico-Aretes-Para-Mujeres-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 135,
    name: "NA38 - Aretes varios",
    price: 110,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Color Sólido Casual Estilo Simple Pendientes Para Mujeres",

    images: [
      "img/aretes_varios5.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/17/1912764097959694336/Acero-Inoxidable-316-Color-S-lido-Casual-Estilo-Simple-Pendientes-Para-Mujeres-1.jpg",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 136,
    name: "NA39 - Aretes varios",
    price: 99,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Asimétrico Geométrico Casual Elegante Señora Aretes Para Mujeres",

    images: [
      "img/aretes_varios6.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/18/1913073337073012736/Acero-Inoxidable-316-Asim-trico-Geom-trico-Casual-Elegante-Se-ora-Aretes-Para-Mujeres-1.jpg",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 137,
    name: "NA40 - Aretes varios",
    price: 99,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Asimétrico Geométrico Casual Estilo Simple Pendientes Para Mujeres",

    images: [
      "img/aretes_varios7.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/17/1912716669772500992/Acero-Inoxidable-316-Asim-trico-Geom-trico-Casual-Estilo-Simple-Pendientes-Para-Mujeres-1.jpg",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 138,
    name: "NA41 - Aretes varios",
    price: 99,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Asimétrico Geométrico Casual Elegante Señora Aretes Para Mujeres",

    images: [
      "img/aretes_varios8.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/18/1913072791364702208/Acero-Inoxidable-316-Asim-trico-Geom-trico-Casual-Elegante-Se-ora-Aretes-Para-Mujeres-1.jpg",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 139,
    name: "NA42 - Aretes estrella de mar",
    price: 99,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 En Forma De Estrella De Mar Para Vacaciones Versátiles Adorables No Desvanecidas Joyería Para Mujer",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/6/1953016964897181696/NH46071623.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/6/1953016984039985152/NH46071624.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/6/1953017034589736960/NH46071625.jpg",
    ],
    colors: ["Dorado", "Mixto", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 140,
    name: "NA43 - Aretes forma de U",
    price: 110,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316 Circón Forma De U Geométrico Estilo Moderno Estilo Clásico",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/10/1833336931149287424/Chapados-en-oro-de-18k-Acero-Inoxidable-316-Circ-n-Forma-De-U-Geom-trico-Estilo-Moderno-Estilo-Cl-sico-Pulsera-Aretes-Collar-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/10/1833336949142851584/NH39713544.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 141,
    name: "NA44 - Aretes corazón",
    price: 115,
    category: "aretes",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Forma De Corazón Resistente Al Agua Y Al Deslustre Estilo Moderno Artístico Pendientes Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/5/1930516853147439104/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Moderno-Art-stico-Pendientes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/5/1930516822361247744/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Moderno-Art-stico-Pendientes-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/5/1930516836135342080/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Estilo-Moderno-Art-stico-Pendientes-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/21/1925027867159302144/NH44292929.jpg",
    ],
    colors: ["Dorado", "Mixto"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 142,
    name: "NA45 - Aretes perlas",
    price: 90,
    category: "aretes",
    material: "acero-316",
    description:
      "Aretes Para Mujer Con Patrón De Flor, Chapado En Oro 18K Con Recubrimiento PVD, Acero Inoxidable 316 Resistente Al Agua",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/16/2012116715470721024/Aretes-Para-Mujer-Con-Patr-n-De-Flor-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-Acero-Inoxidable-316-Resistente-Al-Agua.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/16/2012116714698969088/Aretes-Para-Mujer-Con-Patr-n-De-Flor-Chapado-En-Oro-18K-Con-Recubrimiento-PVD-Acero-Inoxidable-316-Resistente-Al-Agua-9999.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 143,
    name: "NC50 - Collar playa",
    price: 95,
    category: "collares",
    material: "acero-316",
    description:
      "Collar De Acero Inoxidable Enrañado De 18K Con Colgante De Estrella Y Sol Para Mujer Estilo Casual Joyería Moda De Vacaciones",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/9/1976218654521561088/Collar-De-Acero-Inoxidable-Enra-ado-De-18K-Con-Colgante-De-Estrella-Y-Sol-Para-Mujer-Estilo-Casual-Joyer-a-Moda-De-Vacaciones.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/9/1976218453283049472/Collar-De-Acero-Inoxidable-Enra-ado-De-18K-Con-Colgante-De-Estrella-Y-Sol-Para-Mujer-Estilo-Casual-Joyer-a-Moda-De-Vacaciones-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/9/1976218670820626432/Collar-De-Acero-Inoxidable-Enra-ado-De-18K-Con-Colgante-De-Estrella-Y-Sol-Para-Mujer-Estilo-Casual-Joyer-a-Moda-De-Vacaciones-3.jpg",
    ],
    colors: ["Celeste", "Azul", "Rosa"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 144,
    name: "NC51 - Collar estilo playa",
    price: 190,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Geométrico Resistente Al Agua Y Al Deslustre Vacaciones Playa Estilo Moderno Cadena De Eslabones Cubanos Cadena De Eslabones Cubanos",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/2/1907361337131012096/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Vacaciones-Playa-Estilo-Moderno-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Collar-Colgante-Collar-Para-Mujeres-7.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/3/1907610856305332224/NH43246945.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 145,
    name: "NC52 - Collar estrella con perla",
    price: 140,
    category: "collares",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 En Forma De Estrella De Mar Para Vacaciones Versátiles Adorables No Desvanecidas Joyería Para Mujer",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/6/1953016924405370880/Juego-De-Joyas-De-Acero-Inoxidable-316-En-Forma-De-Estrella-De-Mar-Para-Vacaciones-Vers-tiles-Adorables-No-Desvanecidas-Joyer-a-Para-Mujer-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/6/1953016880696528896/NH46071622.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 146,
    name: "NC53 - Collar perlas",
    price: 85,
    category: "collares",
    material: "acero-316",
    description:
      "Collar De Perla Mixto Otoño Invierno Para Mujer Colorido Lujo Pequeño Audaz Suéter Cadena Mocha Oro Café Génesis Estilo Geométrico",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/27/1982759429858267136/Collar-De-Perla-Mixto-Oto-o-Invierno-Para-Mujer-Colorido-Lujo-Peque-o-Audaz-Su-ter-Cadena-Mocha-Oro-Caf-G-nesis-Estilo-Geom-trico.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/27/1982759433268236288/Collar-De-Perla-Mixto-Oto-o-Invierno-Para-Mujer-Colorido-Lujo-Peque-o-Audaz-Su-ter-Cadena-Mocha-Oro-Caf-G-nesis-Estilo-Geom-trico-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/27/1982759443191959552/Collar-De-Perla-Mixto-Oto-o-Invierno-Para-Mujer-Colorido-Lujo-Peque-o-Audaz-Su-ter-Cadena-Mocha-Oro-Caf-G-nesis-Estilo-Geom-trico-4.jpg",
    ],
    colors: ["Único"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 147,
    name: "NC54 - Collar inicial",
    price: 85,
    category: "collares",
    material: "acero-316",
    description:
      "Collar De 26 Letras En Inglés Con Globos De Circonita De Latón",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/31/1851919811777531904/Collar-De-26-Letras-En-Ingl-s-Con-Globos-De-Circonita-De-Lat-n.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/31/1851919812012412928/Collar-De-26-Letras-En-Ingl-s-Con-Globos-De-Circonita-De-Lat-n-1.jpg",
    ],
    colors: [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
    ],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 148,
    name: "NC55 - Collar clásico",
    price: 90,
    category: "collares",
    material: "acero-316",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316 Circón Forma De U Geométrico Estilo Moderno Estilo Clásico Pulsera Aretes Collar Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/10/1833336939483369472/NH39713539.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/10/1833336941949620224/NH39713540.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 149,
    name: "NC56 - Collar estilo playa",
    price: 85,
    category: "collares",
    material: "acero-316",
    description:
      "Collar De Moda Para Mujer En Acero De Titanio Platinado En Oro 18K Estilo Playa Y Oceano Adorno De Joyería De Moda Con Patrones De U Y Estrellas",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/30/1972915015623249920/Collar-De-Moda-Para-Mujer-En-Acero-De-Titanio-Platinado-En-Oro-18K-Estilo-Playa-Y-Oceano-Adorno-De-Joyer-a-De-Moda-Con-Patrones-De-U-Y-Estrellas.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/30/1972915023164608512/NH47766003.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 150,
    name: "NAN33 - Anillos varios",
    price: 99,
    category: "anillos",
    material: "acero-316",
    description:
      "316 De Acero Inoxidable Nuevo Anillo De Joyería De Gran Venta De Hermosas Flores De Cara Ancha Anillo De Moda Para Mujeres",

    images: [
      "img/anillos_varios19.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/4/1941062753276006400/316-De-Acero-Inoxidable-Nuevo-Anillo-De-Joyer-a-De-Gran-Venta-De-Hermosas-Flores-De-Cara-Ancha-Anillo-De-Moda-Para-Mujeres-Al-Por-Mayor-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/4/1941063996522237952/316-De-Acero-Inoxidable-Nuevo-Anillo-De-Joyer-a-De-Gran-Venta-De-Hermosas-Flores-De-Cara-Ancha-Anillo-De-Moda-Para-Mujeres-Al-Por-Mayor-2.jpg",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 151,
    name: "NAN34 - Anillo estrella de mar",
    price: 95,
    category: "anillos",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Estrella De Mar Cascarón Resistente Al Agua Y Al Deslustre Vacaciones Playa Estilo Moderno Anillos Abiertos Anillos Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/28/1916697847634464768/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Estrella-De-Mar-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Vacaciones-Playa-Estilo-Moderno-Anillos-Abiertos-Anillos-Para-Mujeres-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 152,
    name: "NAN35 - Anillo estilo playa",
    price: 85,
    category: "anillos",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Coral Cascarón Resistente Al Agua Y Al Deslustre Vacaciones Playa Estilo Moderno Anillos Abiertos Anillos Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/29/1905871109023207424/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Coral-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Vacaciones-Playa-Estilo-Moderno-Anillos-Abiertos-Anillos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/29/1905871505988915200/NH43192139.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/29/1905871103742578688/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Coral-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Vacaciones-Playa-Estilo-Moderno-Anillos-Abiertos-Anillos-Para-Mujeres-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 153,
    name: "NP17 - Pulseras",
    price: 95,
    category: "pulseras",
    material: "acero-316",
    description:
      "Acero Inoxidable 304 Forma De Corazón Revestimiento Al Vacío Circón Chapado En Oro Auténtico De 14 Quilates Elegante Estilo Simple Embutido Oro Brazalete",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/24/1915423744474615808/Acero-Inoxidable-304-Forma-De-Coraz-n-Revestimiento-Al-Vac-o-Circ-n-Chapado-En-Oro-Aut-ntico-De-14-Quilates-Elegante-Estilo-Simple-Embutido-Oro-Brazalete.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/24/1915423786073722880/NH43644530.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/24/1915423786086305792/Acero-Inoxidable-304-Forma-De-Coraz-n-Revestimiento-Al-Vac-o-Circ-n-Chapado-En-Oro-Aut-ntico-De-14-Quilates-Elegante-Estilo-Simple-Embutido-Oro-Brazalete-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/1/1962569571307229184/NH43644533.jpg",
    ],
    colors: ["Trenza", "Carcasa blanca", "Hebilla"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 154,
    name: "NP18 - Pulseras varias",
    price: 85,
    category: "pulseras",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Letras/números/texto Acero Inoxidable Resistente Al Agua Y Al Deslustre",

    images: ["img/pulseras_varias.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 155,
    name: "NP19 - Pulsera corazón",
    price: 70,
    category: "pulseras",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Letras/números/texto Acero Inoxidable Resistente Al Agua Y Al Deslustre",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/27/1772952244052955136/NH33457299.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 156,
    name: "NP20 - Pulsera cadena gruesa",
    price: 55,
    category: "pulseras",
    material: "acero-316",
    description:
      " Acero Inoxidable 316 Chapado En Oro De 18K, Galvanizado Al Vacío (en Horno), Sin Material De Incrustación, Cadena Impresa De Cielo Estrellado En Forma De O Para Unisex",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/3/1996148470045609984/Collar-De-Cadena-De-Acero-Inoxidable-316-Chapado-En-Oro-De-18K-Galvanizado-Al-Vac-o-en-Horno-Sin-Material-De-Incrustaci-n-Cadena-Impresa-De-Cielo-Estrellado-En-Forma-De-O-Para-Unisex-Color-De-Acero-Dorado-Galvanizado-Fin-De-Semana-D-a-Nacional.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/3/1996149208318611456/NH49260865.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/3/1996149771668164608/NH49260867.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 157,
    name: "NP21 - Pulsera moño",
    price: 70,
    category: "pulseras",
    material: "acero-316",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316 Recubrimiento De Iones (IP) Nudo De Lazo Resistente Al Agua Y Al Deslustre Estilo Vintage Cadena De Serpiente Pulsera Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/7/1798995337352974336/NH37256807.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 158,
    name: "NAN36 - Anillo abierto",
    price: 80,
    category: "anillos",
    material: "acero-316",
    description:
      "Anillo Abierto Unisex De Acero Inoxidable 316 Con Piedra Natural Ovalada, Textura De Moda Ancha, Joyería Chapada En Oro De 18K Que No Se Desvanece",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/4/1985616971600891904/Anillo-Abierto-Unisex-De-Acero-Inoxidable-316-Con-Piedra-Natural-Ovalada-Textura-De-Moda-Ancha-Joyer-a-Chapada-En-Oro-De-18K-Que-No-Se-Desvanece.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/4/1985617856263491584/NH48517979.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/4/1985617818992906240/NH48517980.jpg",
    ],
    colors: ["Blanco", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 159,
    name: "NAN37 - Anillo geométrico",
    price: 70,
    category: "anillos",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento PVD Geométrico Resistente Al Agua Y Al Deslustre Básico Estilo Clásico Viajar Diariamente Anillos Abiertos Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/10/1899015179656630272/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-B-sico-Estilo-Cl-sico-Viajar-Diariamente-Anillos-Abiertos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/29/1905868474643779584/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-PVD-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-B-sico-Estilo-Cl-sico-Viajar-Diariamente-Anillos-Abiertos-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/10/1899015688442482688/NH43191953.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 160,
    name: "NA46 - Aretes gota oval",
    price: 75,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes De Gota Oval Para Mujer En Acero Inoxidable 316 Con Chapado En Oro 18K, Recubrimiento PVD Y Perlas Artificiales",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/16/2012118693953277952/Pendientes-De-Gota-Oval-Para-Mujer-En-Acero-Inoxidable-316-Con-Chapado-En-Oro-18K-Recubrimiento-PVD-Y-Perlas-Artificiales.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/16/2012118693680648192/Pendientes-De-Gota-Oval-Para-Mujer-En-Acero-Inoxidable-316-Con-Chapado-En-Oro-18K-Recubrimiento-PVD-Y-Perlas-Artificiales-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 161,
    name: "NC57 - Collar trébol",
    price: 70,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 304 Acero Inoxidable 316 Recubrimiento PVD Trébol De Cuatro Hojas Resistente Al Agua Y Al Deslustre Glamour Señora Sexy Collar Colgante Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/15/1846022805611745280/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-304-Acero-Inoxidable-316-Recubrimiento-PVD-Tr-bol-De-Cuatro-Hojas-Resistente-Al-Agua-Y-Al-Deslustre-Glamour-Se-ora-Sexy-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/15/1846023245023809536/NH40444162.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/15/1846023261813608448/NH40444163.jpg",
    ],
    colors: ["Dorado con blanco", "Dorado con café"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 162,
    name: "NC58 - Collar corazón",
    price: 70,
    category: "collares",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Forma De Corazón Acero Inoxidable Estilo Simple Resistente Al Agua Y Al Deslustre Acero Inoxidable Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/12/18/1736709979030818816/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Forma-De-Coraz-n-Acero-Inoxidable-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/240x240/filters:format(webp)/product/2023/12/18/1736710015810670592/NH35706285.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 163,
    name: "NC59 - Collar moño varios",
    price: 65,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 304 Acero Inoxidable 316 Recubrimiento PVD Nudo De Lazo Resistente Al Agua Y Al Deslustre Glamour Señora Sexy Collar Colgante Para Mujeres",

    images: ["img/collar_varios3.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 164,
    name: "NC60 - Collares en tendencia",
    price: 65,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado En Oro Auténtico Acero Inoxidable 316 Recubrimiento De Iones (IP) Letra Resistente Al Agua Y Al Deslustre Lindo Reina Nupcial Cadena De Cuerda Torcida Collar Colgante Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851235387347963904/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Letra-Resistente-Al-Agua-Y-Al-Deslustre-Lindo-Reina-Nupcial-Cadena-De-Cuerda-Torcida-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851235500388651008/Chapado-En-Oro-Aut-ntico-Acero-Inoxidable-316-Recubrimiento-De-Iones-IP-Letra-Resistente-Al-Agua-Y-Al-Deslustre-Lindo-Reina-Nupcial-Cadena-De-Cuerda-Torcida-Collar-Colgante-Para-Mujeres-6.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851235460727312384/NH40742922.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 165,
    name: "NC61 - Collares corazón",
    price: 65,
    category: "collares",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Forma De Corazón Acero Inoxidable Estilo IG Resistente Al Agua Y Al Deslustre Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/2/20/1759741063200903168/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Forma-De-Coraz-n-Acero-Inoxidable-Estilo-IG-Resistente-Al-Agua-Y-Al-Deslustre-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/2/20/1759741074294837248/NH36121455.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/2/20/1759741071744700416/NH36121456.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 166,
    name: "NC62 - Collares estrella",
    price: 60,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado De Larga Duración. Chapado En Oro Auténtico Oro De 18 Quilates Estrella Acero Inoxidable 316 Cobre Lindo Reina Nupcial Resistente Al Agua Y Al Deslustre Acero Inoxidable 316 Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851240600683286528/Chapado-De-Larga-Duraci-n-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Estrella-Acero-Inoxidable-316-Cobre-Lindo-Reina-Nupcial-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851240633298194432/Chapado-De-Larga-Duraci-n-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Estrella-Acero-Inoxidable-316-Cobre-Lindo-Reina-Nupcial-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851240601165631488/Chapado-De-Larga-Duraci-n-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Estrella-Acero-Inoxidable-316-Cobre-Lindo-Reina-Nupcial-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Collar-Colgante-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 167,
    name: "NC63 - Collares estrella de mar con perla blanca",
    price: 60,
    category: "collares",
    material: "acero-316",
    description:
      "Chapado De Larga Duración. Chapado En Oro Auténtico Oro De 18 Quilates Copo De Nieve Acero Inoxidable 316 Cobre Lindo Reina Nupcial Resistente Al Agua Y Al Deslustre Acero Inoxidable 316 Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851234330018451456/Chapado-De-Larga-Duraci-n-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Copo-De-Nieve-Acero-Inoxidable-316-Cobre-Lindo-Reina-Nupcial-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851234432976031744/Chapado-De-Larga-Duraci-n-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Copo-De-Nieve-Acero-Inoxidable-316-Cobre-Lindo-Reina-Nupcial-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Collar-Colgante-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851234404689645568/Chapado-De-Larga-Duraci-n-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Copo-De-Nieve-Acero-Inoxidable-316-Cobre-Lindo-Reina-Nupcial-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Collar-Colgante-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/29/1851234385974661120/Chapado-De-Larga-Duraci-n-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Copo-De-Nieve-Acero-Inoxidable-316-Cobre-Lindo-Reina-Nupcial-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Inoxidable-316-Collar-Colgante-4.jpg",
    ],
    colors: ["Dorado", "Plateado", "Rosado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 168,
    name: "NC64 - Collares cola de pez",
    price: 60,
    category: "collares",
    material: "acero-316",
    description:
      "Retro Ropa De Calle Cola De Pez Acero Inoxidable Enchapado Chapado En Oro De 18 Quilates. Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/4/3/1642855401458372608/Retro-Ropa-De-Calle-Cola-De-Pez-Acero-Inoxidable-Enchapado-Chapado-En-Oro-De-18-Quilates-Collar-Colgante.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 169,
    name: "NC65 - Collar inicial",
    price: 55,
    category: "collares",
    material: "acero-316",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Letra Acero Inoxidable Estilo Vintage Resistente Al Agua Y Al Deslustre Acero Titanio Collar Colgante",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/2/7/1755126369332891648/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Letra-Acero-Inoxidable-Estilo-Vintage-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Titanio-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/2/7/1755126368208818176/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Letra-Acero-Inoxidable-Estilo-Vintage-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Titanio-Collar-Colgante-1.jpg",
    ],
    colors: [
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "O",
      "P",
      "Q",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 170,
    name: "NC66 - Collar varios",
    price: 65,
    category: "collares",
    material: "acero-316l",
    description:
      "Joyería Al Por Mayor Elegante Lindo Ropa De Calle Luna Nudo De Lazo Acero Titanio Cobre Circón Chapados en oro de 18k Revestimiento Al Vacío Embutido Collar Colgante",

    images: ["img/collar_varios4.png"],
    colors: ["Dorado", "Plateado"],
    sizes: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    trending: false,
    active: true,
  },

  {
    id: 171,
    name: "NC67 - Collar conchas",
    price: 180,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Estrella De Mar Cascarón Cola De Pez Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Chapado En Oro Auténtico Playa Estilo Simple Resistente Al Agua Y Al Deslustre",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/19/1924338720224448512/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 172,
    name: "NC68 - Collar estrella de mar",
    price: 60,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Estrella De Mar Cascarón Cola De Pez Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Chapado En Oro Auténtico Playa Estilo Simple Resistente Al Agua Y Al Deslustre",

    images: [
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/3/27/1772858823401410560/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-9.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/3/27/1772858157589204992/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-10.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/27/1772858153730445312/NH36837574.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 173,
    name: "NC69 - Collar concha chiquita",
    price: 70,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Estrella De Mar Cascarón Cola De Pez Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Chapado En Oro Auténtico Playa Estilo Simple Resistente Al Agua Y Al Deslustre",

    images: [
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/4/30/1785195497393360896/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-16.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/4/30/1785195497489829888/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-15.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/30/1785188147299225600/NH36837571.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 174,
    name: "NC70 - Collar concha grande",
    price: 75,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Estrella De Mar Cascarón Cola De Pez Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Chapado En Oro Auténtico Playa Estilo Simple Resistente Al Agua Y Al Deslustre",

    images: [
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/4/30/1785195658232336384/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-19.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/30/1785189688601088000/NH36837573.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 175,
    name: "NC71 - Collar concha y estrella de mar con perlas",
    price: 85,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Estrella De Mar Cascarón Cola De Pez Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Chapado En Oro Auténtico Playa Estilo Simple Resistente Al Agua Y Al Deslustre",

    images: [
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/4/30/1785195411456266240/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-14.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/4/30/1785186717087698944/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-13.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/30/1785188350240624640/NH36837572.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 176,
    name: "NC72 - Collar cola de pez con piedras de colores",
    price: 90,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Estrella De Mar Cascarón Cola De Pez Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Chapado En Oro Auténtico Playa Estilo Simple Resistente Al Agua Y Al Deslustre",

    images: [
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/3/30/1773915914543173632/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-21.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/21/1958498196481249280/NH36837568.png",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/3/30/1773915914643836928/Acero-Inoxidable-304-Estrella-De-Mar-Cascar-n-Cola-De-Pez-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Chapado-En-Oro-Aut-ntico-Playa-Estilo-Simple-Resistente-Al-Agua-Y-Al-Deslustre-Con-Cuentas-Enchapado-Cadena-Portacables-Oro-Collar-Colgante-display-picture-22.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 177,
    name: "NC73 - Collar cereza",
    price: 140,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Cereza Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Collar Colgante Collar",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/24/1959545256584286208/Acero-Inoxidable-316L-Cereza-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Collar-Colgante-Collar.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/24/1959545257217626112/Acero-Inoxidable-316L-Cereza-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Collar-Colgante-Collar-1.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/8/24/1959546745524457472/Acero-Inoxidable-316L-Cereza-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Collar-Colgante-Collar-display-picture-1.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 178,
    name: "NC74 - Collar tortuga con perlas",
    price: 99,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Tortuga Resistente Al Agua Y Al Deslustre Acero Quirúrgico Vacaciones Estilo Marino Cadena Portacables Collar Colgante Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802447131185152/Acero-Inoxidable-316L-Tortuga-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Vacaciones-Estilo-Marino-Cadena-Portacables-Collar-Colgante-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802417246769152/Acero-Inoxidable-316L-Tortuga-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Vacaciones-Estilo-Marino-Cadena-Portacables-Collar-Colgante-Para-Mujeres.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN01J9BQMd2IexB2R8pta_!!2211248259312-0-cib.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 179,
    name: "NA47 - Aretes redondos",
    price: 40,
    category: "aretes",
    material: "acero-316",
    description:
      "Acero Inoxidable 316 Ronda Estilo IG Estilo Francés Estilo Simple Aretes Para Unisexo",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/1/20/1748560813217681408/Acero-Inoxidable-316-Ronda-Estilo-IG-Estilo-Franc-s-Estilo-Simple-Aretes-Para-Unisexo.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/1/20/1748560814119456768/Acero-Inoxidable-316-Ronda-Estilo-IG-Estilo-Franc-s-Estilo-Simple-Aretes-Para-Unisexo-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/1/20/1748560814102679552/NH36016664.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/1/20/1748560813641306112/Acero-Inoxidable-316-Ronda-Estilo-IG-Estilo-Franc-s-Estilo-Simple-Aretes-Para-Unisexo-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/1/20/1748560811611262976/NH36016662.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/1/20/1748560811183443968/NH36016661.jpg",
    ],
    colors: ["Dorado"],
    sizes: ["1.6", "1.4", "1.2", "1.0", "0.8"],
    trending: false,
    active: true,
  },

  {
    id: 180,
    name: "NA48 - Aretes varios",
    price: 80,
    category: "aretes",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Cobre Geométrico Forma De Corazón Recubrimiento PVD Chapado En Oro Auténtico Estilo IG Dulce Resistente Al Agua Y Al Deslustre Enchapado Pendientes De Gota Aretes Pendientes",

    images: ["img/aretes_varios10.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 181,
    name: "NA49 - Aretes concha",
    price: 65,
    category: "aretes",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Cobre Geométrico Forma De Corazón Recubrimiento PVD Chapado En Oro Auténtico Estilo IG Dulce Resistente Al Agua Y Al Deslustre Enchapado Pendientes De Gota Aretes Pendientes",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/13/1933459015531106304/Acero-Inoxidable-304-Cobre-Geom-trico-Forma-De-Coraz-n-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Estilo-IG-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Enchapado-Pendientes-De-Gota-Aretes-Pendientes-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 182,
    name: "NAN38 - Anillos varios",
    price: 99,
    category: "anillos",
    material: "acero-316l",
    description:
      "Chapados En Oro De 18K Acero Inoxidable 316L. Concha Espiral Resistente Al Agua Y Al Deslustre Acero Quirúrgico Playa Anillos Para Mujeres",

    images: [
      "img/anillos_varios20.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/18/1869283139956903936/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Concha-Espiral-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Playa-Anillos-Para-Mujeres.jpg",
    ],
    colors: ["A", "B", "C", "D"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 183,
    name: "NAN39 - Anillos playa",
    price: 45,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillos De Concha De Abulón Tendencia Oceánica En Titanio Y Acero Inoxidable Colores Oro Y Plata Joyería Moda Y Elegante Para Mujer",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/15/1945066124127375360/Anillos-De-Concha-De-Abul-n-Tendencia-Oce-nica-En-Titanio-Y-Acero-Inoxidable-Colores-Oro-Y-Plata-Joyer-a-Moda-Y-Elegante-Para-Mujer-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/15/1945066201948491776/NH45502274.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/15/1945066209422741504/NH45502276.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/15/1945066187071295488/NH45502269.jpg",
    ],
    colors: [
      "Estrella de mar dorada",
      "Estrella de mar plata",
      "Mariposa con perla",
    ],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 184,
    name: "NR1 - Reloj",
    price: 60,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj Con Correa De Acero Inoxidable, Movimiento De Cuarzo Y Hebilla De Herradura, Con Vidrio Templado, Puntero Y Esfera Redonda",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/28/2016445419718053888/Reloj-Con-Correa-De-Acero-Inoxidable-Movimiento-De-Cuarzo-Y-Hebilla-De-Herradura-Con-Vidrio-Templado-Puntero-Y-Esfera-Redonda-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/28/2016445427188109312/Reloj-Con-Correa-De-Acero-Inoxidable-Movimiento-De-Cuarzo-Y-Hebilla-De-Herradura-Con-Vidrio-Templado-Puntero-Y-Esfera-Redonda-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/28/2016445434607833088/NH50385828.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 185,
    name: "NR2 - Relojes",
    price: 70,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj De Pulsera De Cuarzo Para Parejas Con Correa Elástica De Acero Luminoso Reloj Para Hombres Y Mujeres Dial Redondo Hebilla De Cierre De Punta Reloj Con Vidrio De Vidrio Fortalecido De Mineral",

    images: [
      "img/relojes_varios3.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/16/1978741928207978496/Reloj-De-Pulsera-De-Cuarzo-Para-Parejas-Con-Correa-El-stica-De-Acero-Luminoso-Reloj-Para-Hombres-Y-Mujeres-Dial-Redondo-Hebilla-De-Cierre-De-Punta-Reloj-Con-Vidrio-De-Vidrio-Fortalecido-De-Mineral-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/16/1978741923883651072/Reloj-De-Pulsera-De-Cuarzo-Para-Parejas-Con-Correa-El-stica-De-Acero-Luminoso-Reloj-Para-Hombres-Y-Mujeres-Dial-Redondo-Hebilla-De-Cierre-De-Punta-Reloj-Con-Vidrio-De-Vidrio-Fortalecido-De-Mineral-1.jpg",
    ],
    colors: ["A", "B", "C", "D"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 186,
    name: "NR3 - Relojes",
    price: 65,
    category: "relojes",
    material: "acero-304",
    description:
      "Estilo Simple Bloque De Color Acero Inoxidable Cinturón De Acero Correa Cuarzo Reloj",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/2/1621148366895452160/Estilo-Simple-Bloque-De-Color-Acero-Inoxidable-Cintur-n-De-Acero-Correa-Cuarzo-Reloj.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/2/1621148428056793088/Estilo-Simple-Bloque-De-Color-Acero-Inoxidable-Cintur-n-De-Acero-Correa-Cuarzo-Reloj-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/2/1621148379058933760/NH31718525.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/2/1621148379058933760/NH31718526.jpg",
    ],
    colors: ["Dorado", "Plateado", "Mixto"],
    sizes: ["Grueso", "Delgado"],
    trending: false,
    active: true,
  },

  {
    id: 187,
    name: "NR4 - Relojes",
    price: 70,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj De Cuarzo Para Mujer Con Correa Pequeña, Pulsera Simple De Acero Inoxidable, Cierre De Joyería, Esfera Redonda, Adecuado Para Estudiantes Femeninas.",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/10/1998597450000109568/Reloj-De-Cuarzo-Para-Mujer-Con-Correa-Peque-a-Pulsera-Simple-De-Acero-Inoxidable-Cierre-De-Joyer-a-Esfera-Redonda-Adecuado-Para-Estudiantes-Femeninas-1.jpg",
    ],
    colors: ["Negro", "Blanco"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 188,
    name: "NR5 - Relojes",
    price: 70,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj De Cuarzo Para Mujer Con Correa Pequeña, Pulsera Simple De Acero Inoxidable, Cierre De Joyería, Esfera Redonda, Adecuado Para Estudiantes Femeninas.",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/10/1998597512700760064/Reloj-De-Cuarzo-Para-Mujer-Con-Correa-Peque-a-Pulsera-Simple-De-Acero-Inoxidable-Cierre-De-Joyer-a-Esfera-Redonda-Adecuado-Para-Estudiantes-Femeninas-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/10/1998597517851365376/NH49403417.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/10/1998597522565763072/NH49403418.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/10/1998597526185447424/NH49403419.jpg",
    ],
    colors: [
      "Negro romano",
      "Negro digital",
      "Blanco romano",
      "Blanco digital",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 189,
    name: "NR6 - Relojes",
    price: 75,
    category: "relojes",
    material: "acero-304",
    description:
      "Elegante Estilo Simple Geométrico Hebilla Plegable Simple Cuarzo Relojes De Mujer",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/14/1790278096600043520/NH36976948.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/14/1790278101180223488/NH36976949.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/14/1790278090002403328/NH36976950.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/14/1790278102165884928/NH36976951.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/14/1790278096251916288/NH36976952.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/14/1790278103902326784/NH36976953.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/14/1790278096805564416/NH36976954.jpg",
    ],
    colors: ["Plata", "Verde", "Rosa", "Rojo", "Azul", "Blanco", "Gris"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 190,
    name: "NR7 - Relojes",
    price: 75,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj De Mujer Con Correa De Acero Inoxidable, Movimiento De Cuarzo, Esfera Con Vidrio Templado Y Hebilla, Diseño De Puntero",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014576405739868160/NH50319986.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574440712638464/NH50319987.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014575855744978944/NH50319988.jpg",
    ],
    colors: ["Rosado", "Plata negro", "Plata blanco"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 191,
    name: "NR8 - Relojes",
    price: 75,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj De Mujer Con Correa De Acero Inoxidable, Movimiento De Cuarzo, Hebilla, Vidrio Templado Y Display De Puntero",
    images: [
      "img/relojes_varios2.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574748528414720/NH50320204.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574753645465600/NH50320205.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574744560603136/Reloj-De-Mujer-Con-Correa-De-Acero-Inoxidable-Movimiento-De-Cuarzo-Hebilla-Vidrio-Templado-Y-Display-De-Puntero-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574757684580352/NH50320207.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574792635715584/NH50320208.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2026/1/23/2014574804530761728/Reloj-De-Mujer-Con-Correa-De-Acero-Inoxidable-Movimiento-De-Cuarzo-Hebilla-Vidrio-Templado-Y-Display-De-Puntero-display-picture-2.jpg",
    ],
    colors: ["A", "B", "C", "D", "E"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 192,
    name: "NR9 - Reloj con perlas blancas",
    price: 85,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj De Mujer Con Correa De Acero Inoxidable Y Movimiento De Cuarzo, Con Vidrio Ordinario Y Display De Puntero, Hebilla De Joyería",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574383095484416/Reloj-De-Mujer-Con-Correa-De-Acero-Inoxidable-Y-Movimiento-De-Cuarzo-Con-Vidrio-Ordinario-Y-Display-De-Puntero-Hebilla-De-Joyer-a.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574394067783680/Reloj-De-Mujer-Con-Correa-De-Acero-Inoxidable-Y-Movimiento-De-Cuarzo-Con-Vidrio-Ordinario-Y-Display-De-Puntero-Hebilla-De-Joyer-a-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014574404587098112/Reloj-De-Mujer-Con-Correa-De-Acero-Inoxidable-Y-Movimiento-De-Cuarzo-Con-Vidrio-Ordinario-Y-Display-De-Puntero-Hebilla-De-Joyer-a-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 193,
    name: "NR10 - Relojes",
    price: 90,
    category: "relojes",
    material: "acero-304",
    description:
      "Oval Conjunto De Bambú Con Placa Pequeña Chica Simple Reloj Estudiante Tendencia De La Moda De Las Mujeres Reloj De Cuarzo Reloj Femenino 2204",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/18/1847239393492996096/Oval-Conjunto-De-Bamb-Con-Placa-Peque-a-Chica-Simple-Reloj-Estudiante-Tendencia-De-La-Moda-De-Las-Mujeres-Reloj-De-Cuarzo-Reloj-Femenino-2204.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/18/1847239395032305664/Oval-Conjunto-De-Bamb-Con-Placa-Peque-a-Chica-Simple-Reloj-Estudiante-Tendencia-De-La-Moda-De-Las-Mujeres-Reloj-De-Cuarzo-Reloj-Femenino-2204-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/18/1847239396638724096/Oval-Conjunto-De-Bamb-Con-Placa-Peque-a-Chica-Simple-Reloj-Estudiante-Tendencia-De-La-Moda-De-Las-Mujeres-Reloj-De-Cuarzo-Reloj-Femenino-2204-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/18/1847239398152867840/Oval-Conjunto-De-Bamb-Con-Placa-Peque-a-Chica-Simple-Reloj-Estudiante-Tendencia-De-La-Moda-De-Las-Mujeres-Reloj-De-Cuarzo-Reloj-Femenino-2204-3.jpg",
    ],
    colors: ["Dorado", "Rosado", "Verde", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 194,
    name: "NR11 - Relojes",
    price: 140,
    category: "relojes",
    material: "acero-304",
    description:
      "Estilo Simple Estilo Clásico Color Sólido Cuarzo Reloj Relojes De Mujer",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/2/1874705093404790784/Estilo-Simple-Estilo-Cl-sico-Color-S-lido-Cuarzo-Reloj-Relojes-De-Mujer-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/2/1874705094784716800/NH41954732.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 195,
    name: "NR12 - Relojes",
    price: 145,
    category: "relojes",
    material: "acero-304",
    description:
      "Estilo Vintage Estilo Clásico Color Sólido Otra Impresión (impresión) Cuarzo Reloj",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/25/1915686416831090688/Estilo-Vintage-Estilo-Cl-sico-Color-S-lido-Otra-Impresi-n-impresi-n-Cuarzo-Reloj-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/25/1915686409340063744/Estilo-Vintage-Estilo-Cl-sico-Color-S-lido-Otra-Impresi-n-impresi-n-Cuarzo-Reloj-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/25/1915686428113768448/NH43587152.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/25/1915686433104990208/NH43587153.jpg",
    ],
    colors: ["Dorado", "Blanco", "Negro"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 196,
    name: "NR13 - Relojes",
    price: 165,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj De Pulsera Para Damas Con Correa De Acero Inoxidable Ovalada, Tubo De Oro Rosa, Cuarzo Vintage",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/21/1991819289837047808/Reloj-De-Pulsera-Para-Damas-Con-Correa-De-Acero-Inoxidable-Ovalada-Tubo-De-Oro-Rosa-Cuarzo-Vintage-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/14/1977971270729469952/Reloj-De-Pulsera-Para-Damas-Con-Correa-De-Acero-Inoxidable-Ovalada-Tubo-De-Oro-Rosa-Cuarzo-Vintage-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/14/1977971134381035520/NH48974090.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/14/1977971275104129024/NH48974091.jpg",
    ],
    colors: ["Rosado", "Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 197,
    name: "NR14 - Relojes",
    price: 250,
    category: "relojes",
    material: "acero-304",
    description:
      "Reloj De Pulsera Para Mujer De Comercio Exterior De Sunlifex, Reloj De Cuarzo Resistente Al Agua, Reloj De Mujer De Cuarzo, Personajes Romanos De Plata Alto-Grado Medio-Estilo Antiguo",
    images: ["img/relojes_varios.png"],
    colors: ["A", "B", "C", "D", "E"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 198,
    name: "NAN40 - Anillos geométrico",
    price: 90,
    category: "anillos",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Geométrico Resistente Al Agua Y Al Deslustre Acero Quirúrgico Elegante Retro Señora Anillos Para Mujeres",

    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/28/1850841058578141184/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Elegante-Retro-Se-ora-Anillos-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/28/1850837934199148544/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Elegante-Retro-Se-ora-Anillos-Para-Mujeres.jpg",
    ],
    colors: ["Dorado"],
    sizes: ["#7", "#8", "#9"],
    trending: true,
    active: true,
  },

  {
    id: 199,
    name: "NAN41 - Anillos varios",
    price: 90,
    category: "anillos",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Resina Flor Resistente Al Agua Y Al Deslustre Acero Quirúrgico Retro Anillos Abiertos Para Mujeres",
    images: ["img/anillos_varios21.png"],
    colors: ["A", "B", "C", "D", "E"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 200,
    name: "NAN42 - Anillos geométricos",
    price: 90,
    category: "anillos",
    material: "acero-316l",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316L. Geométrico Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Ropa De Calle Anillos Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/5/1820347816019628032/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Ropa-De-Calle-Anillos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/5/1820347724629938176/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Ropa-De-Calle-Anillos-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/9/1821814758203068416/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Ropa-De-Calle-Anillos-Para-Mujeres-5.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: ["#6", "#7", "#8"],
    trending: true,
    active: true,
  },

  {
    id: 201,
    name: "NAN43 - Anillos geométricos",
    price: 90,
    category: "anillos",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Color Sólido Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Moderno Estilo Clásico Anillos Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/11/1844685155936112640/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Moderno-Estilo-Cl-sico-Anillos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/240x240/filters:format(webp)/product/2024/10/14/1845671451743621120/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Moderno-Estilo-Cl-sico-Anillos-Para-Mujeres-main-image-2.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/11/1844685031361089536/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Moderno-Estilo-Cl-sico-Anillos-Para-Mujeres-9999.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: ["#6", "#7", "#8"],
    trending: true,
    active: true,
  },

  {
    id: 202,
    name: "NAN44 - Anillos geométricos",
    price: 90,
    category: "anillos",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Color Sólido Resistente Al Agua Y Al Deslustre Acero Quirúrgico Básico Estilo Clásico Estilo IG Anillos Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839208406574043136/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-B-sico-Estilo-Cl-sico-Estilo-IG-Anillos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839208435057561600/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-B-sico-Estilo-Cl-sico-Estilo-IG-Anillos-Para-Mujeres-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/4/1842028720093794304/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-B-sico-Estilo-Cl-sico-Estilo-IG-Anillos-Para-Mujeres-1.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839208416690704384/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-B-sico-Estilo-Cl-sico-Estilo-IG-Anillos-Para-Mujeres-3.jpg",
    ],
    colors: ["Dorado", "Plateado", "Mixto"],
    sizes: ["#6", "#7", "#8"],
    trending: true,
    active: true,
  },

  {
    id: 203,
    name: "NAN45 - Anillos pequeñas flores",
    price: 85,
    category: "anillos",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Geométrico Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Anillos Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/28/1862073353217642496/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Anillos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863750029022466048/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Anillos-Para-Mujeres-1.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/28/1862073363615322112/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Anillos-Para-Mujeres-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/28/1862073368287776768/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Anillos-Para-Mujeres-9999.jpg",
    ],
    colors: ["Menos flores", "Más flores"],
    sizes: ["#6", "#7", "#8", "#9"],
    trending: false,
    active: true,
  },

  {
    id: 204,
    name: "NAN46 - Anillos flor con perla",
    price: 85,
    category: "anillos",
    material: "acero-316l",
    description:
      "Patrón De Flor, Fabricados En Acero Inoxidable 316L, Disponibles En Color Dorado y Plateado",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/13/2011031485456453632/Pendientes-Unisexo-Para-Con-Patr-n-De-Flor-Fabricados-En-Acero-Inoxidable-316L-Disponibles-En-Color-Dorado-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/7/1997646858327035904/NH50103369.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/7/1997646855181307904/NH50103368.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 205,
    name: "NAN47 - Anillos circulares",
    price: 85,
    category: "anillos",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Geométrico Color Sólido Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Moderno Estilo Clásico Anillos Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839208788742246400/Acero-Inoxidable-316L-Geom-trico-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Moderno-Estilo-Cl-sico-Anillos-Para-Mujeres-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/4/1842019724637114368/Acero-Inoxidable-316L-Geom-trico-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Moderno-Estilo-Cl-sico-Anillos-Para-Mujeres-1.png",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: ["#6", "#7", "#8"],
    trending: false,
    active: true,
  },

  {
    id: 206,
    name: "NAN48 - Anillos estilo simple",
    price: 85,
    category: "anillos",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Color Sólido Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Anillos Aretes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/9/2042130789612785664/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Anillos-Aretes-Para-Mujeres-6.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN0187Lri62IexAzg0BAL_!!2211248259312-0-cib.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: ["#6", "#7", "#8"],
    trending: false,
    active: true,
  },

  {
    id: 207,
    name: "NC75 - Collar dúo",
    price: 170,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Forma De Corazón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/12/1800711688547340288/Acero-Inoxidable-316L-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Collar-Colgante-Para-Mujeres.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 208,
    name: "NC76 - Collar corazón",
    price: 95,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Forma De Corazón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/12/1800711690782904320/Acero-Inoxidable-316L-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Collar-Colgante-Para-Mujeres-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/12/1800711692334796800/Acero-Inoxidable-316L-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Collar-Colgante-Para-Mujeres-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 209,
    name: "NC77 - Collar estrella de mar",
    price: 95,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Estrella De Mar Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Marino Estilo Clásico Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/10/1844219526925914112/Acero-Inoxidable-316L-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Marino-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/10/1844219537050963968/NH40316701.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/15/1845998711575023616/Acero-Inoxidable-316L-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Marino-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres-1.png",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 210,
    name: "NC78 - Collares playa",
    price: 85,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Estrella De Mar Cangrejo Cascarón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Vacaciones Bohemio Estilo Marino Cadena Portacables Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/5/1919324778032926720/Acero-Inoxidable-316L-Estrella-De-Mar-Cangrejo-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Vacaciones-Bohemio-Estilo-Marino-Cadena-Portacables-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/5/1919324778221670400/Acero-Inoxidable-316L-Estrella-De-Mar-Cangrejo-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Vacaciones-Bohemio-Estilo-Marino-Cadena-Portacables-Collar-Colgante-Para-Mujeres-6.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/12/2031898779409584128/NH44770079.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/21/1936258677317177344/NH44770082.jpg",
    ],
    colors: ["Cangrejo", "Estrella de mar", "Concha", "Delfín", "Tortuga"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 211,
    name: "NC79 - Collares playa",
    price: 85,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Tortuga Hipocampo Resistente Al Agua Y Al Deslustre Acero Quirúrgico Casual Elegante Señora Cadena Portacables Collar Colgante Para Mujeres",
    images: ["img/collar_varios5.png"],
    colors: ["A", "B", "C", "D"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 212,
    name: "NC80 - Collar flor",
    price: 85,
    category: "collares",
    material: "acero-316l",
    description:
      "Chapados En Oro De 18K Acero Inoxidable 316L. Flor Resistente Al Agua Y Al Deslustre Acero Quirúrgico Exagerado Cadena De Serpiente Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802420191170560/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Flor-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Exagerado-Cadena-De-Serpiente-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802450281107456/NH41399996.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/4/1864118492924612608/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Flor-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Exagerado-Cadena-De-Serpiente-Collar-Colgante-Para-Mujeres-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 213,
    name: "NC81 - Collar varios",
    price: 65,
    category: "collares",
    material: "acero-316l",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Limón Cereza Fresa Acero Inoxidable 316L. Retro Dulce Resistente Al Agua Y Al Deslustre Acero Quirúrgico Collar Colgante",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/17/1891327821238898688/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Lim-n-Cereza-Fresa-Acero-Inoxidable-316L-Retro-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/17/1891327821490556928/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Lim-n-Cereza-Fresa-Acero-Inoxidable-316L-Retro-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Collar-Colgante-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/17/1891327852679401472/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Lim-n-Cereza-Fresa-Acero-Inoxidable-316L-Retro-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Collar-Colgante-3.jpg",
    ],
    colors: ["Cereza", "Mango", "Fresa"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 214,
    name: "NC82 - Collar varios",
    price: 65,
    category: "collares",
    material: "acero-316l",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Limón Cereza Fresa Acero Inoxidable 316L. Retro Dulce Resistente Al Agua Y Al Deslustre Acero Quirúrgico Collar Colgante",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/21/1892855033939234816/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Lim-n-Cereza-Fresa-Acero-Inoxidable-316L-Retro-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Collar-Colgante-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/21/1892854423638642688/NH42618045.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/21/1892854402650345472/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Lim-n-Cereza-Fresa-Acero-Inoxidable-316L-Retro-Dulce-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Collar-Colgante-9999.jpg",
    ],
    colors: ["Estrella", "Bota"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 215,
    name: "NC83 - Collar moño",
    price: 95,
    category: "collares",
    material: "acero-316l",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316L. Nudo De Lazo Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Estilo IG Anillos Aretes Collar Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/5/1820347957430587392/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Nudo-De-Lazo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-IG-Anillos-Aretes-Collar-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/5/1820348004742336512/NH38489310.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/5/1820347910718623744/NH38489311.jpg",
    ],
    colors: ["Collar", "Brazalete"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 216,
    name: "NC84 - Collares playa",
    price: 50,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Tortuga Estrella De Mar Concha Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Marino Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/30/1840634030421315584/NH40187129.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/30/1840634037933314048/NH40187130.jpg",
    ],
    colors: ["Concha", "Tortuga"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 217,
    name: "NC85 - Collares playa",
    price: 80,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Color Sólido Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Estilo Clásico Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839207472825503744/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839207479901294592/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres-3.jpg",
    ],
    colors: ["Pez", "Concha", "Delfín", "Tortuga"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 218,
    name: "NC86 - Collares playa",
    price: 90,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Tortuga Árbol De Coco Cangrejo Resistente Al Agua Y Al Deslustre Acero Quirúrgico Playa Estilo Simple Cadena Portacables Collar Colgante Para Mujeres Unisexo",
    images: ["img/collar_varios6.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 219,
    name: "NC87 - Collares",
    price: 80,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Estrella Botas Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Vintage Estilo Simple Cadena De Eslabones Cubanos Cadena De Eslabones Cubanos Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/22/1893155383007121408/Acero-Inoxidable-316L-Estrella-Botas-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Vintage-Estilo-Simple-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/22/1893155386932989952/NH42621172.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/22/1893155385347543040/NH42621173.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/22/1893155389214691328/Acero-Inoxidable-316L-Estrella-Botas-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Vintage-Estilo-Simple-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Collar-Colgante-Para-Mujeres-1.jpg",
    ],
    colors: ["Estrella", "Bota"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 220,
    name: "NA50 - Aretes",
    price: 99,
    category: "aretes",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Color Sólido Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Anillos Aretes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/13/1867405993718190080/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Anillos-Aretes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/13/1867405999841873920/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Anillos-Aretes-Para-Mujeres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/13/1867406023065735168/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Anillos-Aretes-Para-Mujeres-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 221,
    name: "NA51 - Aretes",
    price: 80,
    category: "aretes",
    material: "acero-316l",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316L. Recubrimiento De Iones (IP) Gotitas De Agua Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Brillante Pendientes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/4/1831144911714521088/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Brillante-Pendientes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/4/1831144911483834368/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Brillante-Pendientes-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/4/1831144912461107200/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Brillante-Pendientes-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/4/1831144911798407168/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Brillante-Pendientes-Para-Mujeres-4.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 222,
    name: "NA52 - Aretes",
    price: 90,
    category: "aretes",
    material: "acero-316l",
    description:
      "Chapados En Oro De 18K Acero Inoxidable 316L. Diamantes De Imitación Flor Resistente Al Agua Y Al Deslustre Acero Quirúrgico Retro Cadena De Caja Anillos Aretes Collar Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/2/1874630917637672960/NH41927655.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/2/1874630935702540288/NH41927656.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 223,
    name: "NA53 - Aretes",
    price: 75,
    category: "aretes",
    material: "acero-316l",
    description:
      "Chapados En Oro De 18K Acero Inoxidable 316L. Recubrimiento De Iones (IP) Estrella De Mar Resistente Al Agua Y Al Deslustre Acero Quirúrgico Playa Estilo Simple Pendientes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/2/1907362928454144000/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Playa-Estilo-Simple-Pendientes-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/2/1907362928726773760/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Playa-Estilo-Simple-Pendientes-Para-Mujeres-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 224,
    name: "NA54 - Aretes",
    price: 95,
    category: "aretes",
    material: "acero-316l",
    description:
      "Chapados En Oro De 18K Acero Inoxidable 316L. Recubrimiento De Iones (IP) Estrella De Mar Resistente Al Agua Y Al Deslustre Acero Quirúrgico Playa Estilo Simple Pendientes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/2/1907362928638693376/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Playa-Estilo-Simple-Pendientes-Para-Mujeres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/2/1907362928768716800/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Playa-Estilo-Simple-Pendientes-Para-Mujeres-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 225,
    name: "NA55 - Aretes varios",
    price: 60,
    category: "aretes",
    material: "acero-316l",
    description:
      "1Par De Pendientes Geométricos De Bambú De Acero Inoxidable 316L Electrochapados Pendientes De Botón Joyería Chapada En Oro Real De 18K Rotativos Unisex Estilo Simple",
    images: ["img/collar_varios7.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 226,
    name: "NA56 - Aretes varios",
    price: 60,
    category: "aretes",
    material: "acero-316l",
    description:
      "Pendientes De Aro De Acero Inoxidable 316L Chapados En Oro De 18K, Electrochapado Al Vacío (en Horno), Estilo Simple Y Moderno, Pendientes De Aro, Pendientes De Botón, Joyería De Aro",
    images: ["img/collar_varios9.png"],
    colors: ["A", "B", "C", "D", "E", "F"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 227,
    name: "NA57 - Aretes varios",
    price: 60,
    category: "aretes",
    material: "acero-316l",
    description:
      "Pendientes Simples Geométricos Rotativos De Acero Inoxidable 316L Chapado En Oro De 18K (Electrochapado Al Vacío En Horno)",
    images: ["img/collar_varios10.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 228,
    name: "NA58 - Aretes varios",
    price: 60,
    category: "aretes",
    material: "acero-316",
    description:
      "Pendientes De Estilo Simple Giratorios En Forma De Corazón Geométrico De Acero Inoxidable 316L Chapado En Oro De 18K Por Electrochapado Al Vacío (en Horno)",
    images: ["img/collar_varios8.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 229,
    name: "NA59 - Aretes varios",
    price: 60,
    category: "aretes",
    material: "acero-316l",
    description:
      "Pendientes De Estilo Simple Giratorios En Forma De Corazón Geométrico De Acero Inoxidable 316L Chapado En Oro De 18K Por Electrochapado Al Vacío (en Horno)",
    images: ["img/collar_varios11.png"],
    colors: ["A", "B", "C", "D", "E", "F"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 230,
    name: "NA60 - Aretes circulares",
    price: 65,
    category: "aretes",
    material: "acero-316l",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316L. Recubrimiento De Iones (IP) Forma De C Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Estilo Clásico Viajar Diariamente Pendientes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/27/1828243058278404096/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Forma-De-C-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Viajar-Diariamente-Pendientes-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/27/1828243056822980608/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Forma-De-C-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Viajar-Diariamente-Pendientes-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/28/1994347258010800128/NH49585225.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 231,
    name: "NC88 - Collares varios",
    price: 75,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Circón Forma De Corazón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Dulce Collar Colgante Para Mujeres",
    images: [
      "img/collar_varios12.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/25/1838749144601202688/Acero-Inoxidable-316L-Circ-n-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Dulce-Collar-Colgante-Para-Mujeres.jpg",
    ],
    colors: ["A", "B", "C", "D"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 232,
    name: "NC89 - Collares varios",
    price: 79,
    category: "collares",
    material: "acero-316l",
    description:
      "Chapados En Oro De 18K Acero Inoxidable 316L. Diamantes De Imitación Estrella De Mar Hipocampo Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo IG Cadena Portacables Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802540647387136/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Diamantes-De-Imitaci-n-Estrella-De-Mar-Hipocampo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-IG-Cadena-Portacables-Collar-Colgante-Para-Mujeres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802494195470336/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Diamantes-De-Imitaci-n-Estrella-De-Mar-Hipocampo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-IG-Cadena-Portacables-Collar-Colgante-Para-Mujeres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/4/1864119048451788800/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Diamantes-De-Imitaci-n-Estrella-De-Mar-Hipocampo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-IG-Cadena-Portacables-Collar-Colgante-Para-Mujeres-1.jpg",
    ],
    colors: ["Estrella con flor", "Estrella de mar"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 233,
    name: "NC90 - Collares varios",
    price: 88,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Forma De Corazón Cascarón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Retro Estilo Simple Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/13/1834527107078819840/Acero-Inoxidable-316L-Forma-De-Coraz-n-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Simple-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/13/1834527247411843072/Acero-Inoxidable-316L-Forma-De-Coraz-n-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Simple-Collar-Colgante-Para-Mujeres-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/19/1836661784266805248/Acero-Inoxidable-316L-Forma-De-Coraz-n-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Simple-Collar-Colgante-Para-Mujeres-1.jpg",
    ],
    colors: ["Trébol", "Concha", "Corazón"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 234,
    name: "NC91 - Collares varios",
    price: 85,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Circón Estrella De Mar Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Estilo Clásico Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/25/1838749403976962048/Acero-Inoxidable-316L-Circ-n-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/25/1838749404807434240/Acero-Inoxidable-316L-Circ-n-Estrella-De-Mar-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres-3.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN01d6S96G2Iex9PO8NO2_!!2211248259312-0-cib.jpg",
    ],
    colors: ["Trébol", "Estrella de mar", "Ojo de tigre"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 235,
    name: "NC92 - Collares playa",
    price: 80,
    category: "collares",
    material: "acero-316l",
    description:
      "Chapados En Oro De 18K Acero Inoxidable 316L. Estrella De Mar Concha Resistente Al Agua Y Al Deslustre Acero Quirúrgico Playa Cadena Portacables Cadena De Caja Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802423026520064/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Estrella-De-Mar-Concha-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Playa-Cadena-Portacables-Cadena-De-Caja-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802539175186432/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Estrella-De-Mar-Concha-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Playa-Cadena-Portacables-Cadena-De-Caja-Collar-Colgante-Para-Mujeres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/4/1864119606663319552/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Estrella-De-Mar-Concha-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Playa-Cadena-Portacables-Cadena-De-Caja-Collar-Colgante-Para-Mujeres-1.jpg",
    ],
    colors: ["Estrella de mar", "Concha"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 236,
    name: "NC93 - Collares varios",
    price: 80,
    category: "collares",
    material: "acero-316l",
    description:
      "Chapados En Oro De 18K Acero Inoxidable 316L. Perla De Imitación Nudo De Lazo Resistente Al Agua Y Al Deslustre Acero Quirúrgico Dulce Cadena Con Cuentas Cadena Portacables Cadena De Cuerda",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802579658608640/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Perla-De-Imitaci-n-Nudo-De-Lazo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Dulce-Cadena-Con-Cuentas-Cadena-Portacables-Cadena-De-Cuerda-Torcida-Collar-Colgante-Collar-Para-Mujeres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863802461647671296/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Perla-De-Imitaci-n-Nudo-De-Lazo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Dulce-Cadena-Con-Cuentas-Cadena-Portacables-Cadena-De-Cuerda-Torcida-Collar-Colgante-Collar-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/4/1864120089629036544/Chapados-En-Oro-De-18K-Acero-Inoxidable-316L-Perla-De-Imitaci-n-Nudo-De-Lazo-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Dulce-Cadena-Con-Cuentas-Cadena-Portacables-Cadena-De-Cuerda-Torcida-Collar-Colgante-Collar-Para-Mujeres-1.jpg",
    ],
    colors: ["Perlas", "Moño", "Cadena"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 237,
    name: "NC94 - Collares moño",
    price: 65,
    category: "collares",
    material: "acero-316l",
    description:
      "Estilo Simple Nudo De Lazo Acero Inoxidable Embutido Diamantes De Imitación Collar Colgante",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/7/3/1675776505680105472/Estilo-Simple-Nudo-De-Lazo-Acero-Inoxidable-Embutido-Diamantes-De-Imitaci-n-Collar-Colgante.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/7/3/1675776503746531329/Estilo-Simple-Nudo-De-Lazo-Acero-Inoxidable-Embutido-Diamantes-De-Imitaci-n-Collar-Colgante-3.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/7/3/1675776503746531328/Estilo-Simple-Nudo-De-Lazo-Acero-Inoxidable-Embutido-Diamantes-De-Imitaci-n-Collar-Colgante-2.png",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 238,
    name: "NC95 - Collar estrella",
    price: 65,
    category: "collares",
    material: "acero-316l",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Estrella Acero Inoxidable Estilo Simple Brillante Resistente Al Agua Y Al Deslustre Acero Titanio Collar Colgante",
    images: [
      "img/collar_varios13.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/12/1767424338946035713/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Estrella-Acero-Inoxidable-Estilo-Simple-Brillante-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Titanio-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/12/1767424338996367360/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Estrella-Acero-Inoxidable-Estilo-Simple-Brillante-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Titanio-Collar-Colgante-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/12/1767424338946035712/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Estrella-Acero-Inoxidable-Estilo-Simple-Brillante-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Titanio-Collar-Colgante-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/12/1767424338581131264/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Estrella-Acero-Inoxidable-Estilo-Simple-Brillante-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Titanio-Collar-Colgante-4.jpg",
    ],
    colors: ["A", "B", "C", "D"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 239,
    name: "NP22 - Pulseras varias",
    price: 60,
    category: "pulseras",
    material: "acero-316l",
    description:
      "Geométrico Acero Inoxidable 316L. Básico Estilo Simple Resistente Al Agua Y Al Deslustre Acero Quirúrgico Acero Inoxidable 316L. Pulsera De Cadena",
    images: ["img/pulseras_varias1.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 240,
    name: "NAN49 - Anillos estilo simple",
    price: 70,
    category: "anillos",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Color Sólido Resistente Al Agua Y Al Deslustre Acero Quirúrgico Elegante Anillos Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/25/1838749432343040000/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Elegante-Anillos-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/25/1838749437179072512/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Elegante-Anillos-Para-Mujeres-2.jpg",
    ],
    colors: ["Rectangular", "Redondo", "Onda"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 241,
    name: "NP23 - Pulseras varias",
    price: 65,
    category: "pulseras",
    material: "acero-304",
    description:
      "Chapados en oro de 18k Acero Inoxidable 304 Geométrico Resistente Al Agua Y Al Deslustre Acero Quirúrgico Cadena De Caja Cadena De Cuerda Torcida Cadena De Serpiente Pulsera",
    images: ["img/pulseras_varias2.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 242,
    name: "NP24 - Pulseras geométricas",
    price: 90,
    category: "pulseras",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Circón Geométrico Resistente Al Agua Y Al Deslustre Acero Quirúrgico Brazalete",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/12/1856177030035542016/NH41977807.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/12/1856177029012131840/NH41977820.jpg",
    ],
    colors: ["Dorada", "Plata"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 243,
    name: "NP25 - Pulsera perlas doradas",
    price: 75,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera De Cuentas En Capas, Cuentas Redondas Simples, Material De Acero De Titanio, Uso Diario, Casual De Negocios, Geométrica, Unisex",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/22/2003024058010177536/Pulsera-De-Cuentas-En-Capas-Cuentas-Redondas-Simples-Material-De-Acero-De-Titanio-Uso-Diario-Casual-De-Negocios-Geom-trica-Unisex.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/22/2003024077652103168/Pulsera-De-Cuentas-En-Capas-Cuentas-Redondas-Simples-Material-De-Acero-De-Titanio-Uso-Diario-Casual-De-Negocios-Geom-trica-Unisex-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/22/2003024070232379392/Pulsera-De-Cuentas-En-Capas-Cuentas-Redondas-Simples-Material-De-Acero-De-Titanio-Uso-Diario-Casual-De-Negocios-Geom-trica-Unisex-3.jpg",
    ],
    colors: ["Dorada"],
    sizes: ["3mm", "4mm", "5mm", "6mm", "8mm"],
    trending: false,
    active: true,
  },

  {
    id: 244,
    name: "NP26 - Pulsera de cadena",
    price: 65,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera Para Mujer De Acero Inoxidable 304 Con Chapado En Oro 18 Quilates Y Cadena De Serpiente Sólida",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014547147084664832/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Y-Cadena-De-Serpiente-S-lida-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014547147072081920/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Y-Cadena-De-Serpiente-S-lida.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014547146740731904/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18-Quilates-Y-Cadena-De-Serpiente-S-lida-4.jpg",
    ],
    colors: ["Dorada"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 245,
    name: "NP27 - Pulseras de playa",
    price: 150,
    category: "pulseras",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Estrella De Mar Cascarón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Retro Estilo Clásico Brazalete Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/25/1904346587363151872/Acero-Inoxidable-316L-Estrella-De-Mar-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Cl-sico-Brazalete-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/3/25/1904346644833505280/Acero-Inoxidable-316L-Estrella-De-Mar-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Cl-sico-Brazalete-Para-Mujeres-display-picture-6.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/3/25/1904346635287269376/Acero-Inoxidable-316L-Estrella-De-Mar-Cascar-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Retro-Estilo-Cl-sico-Brazalete-Para-Mujeres-display-picture-4.jpg",
    ],
    colors: ["Estrella de mar", "Concha", "Sol"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 246,
    name: "NP28 - Pulsera con perlas blancas",
    price: 175,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera Para Mujer De Acero Inoxidable 304 Con Chapado En Oro 18K, Patrón De Corazón Y Cadena Portacables",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/28/2016331619975172096/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Patr-n-De-Coraz-n-Y-Cadena-Portacables.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/28/2016331619618656256/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Patr-n-De-Coraz-n-Y-Cadena-Portacables-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/28/2016331621157965824/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Patr-n-De-Coraz-n-Y-Cadena-Portacables-4.jpg",
    ],
    colors: ["Dorada"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 247,
    name: "NP29 - Pulsera con bolitas",
    price: 65,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera Para Mujer De Acero Inoxidable 304 Con Chapado En Oro 18K, Diseño Geométrico Con Cadena Cable Y Cruz, Resistencia Al Agua",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/29/2016771710505848832/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Dise-o-Geom-trico-Con-Cadena-Cable-Y-Cruz-Resistencia-Al-Agua.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/29/2016771711122411520/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Dise-o-Geom-trico-Con-Cadena-Cable-Y-Cruz-Resistencia-Al-Agua-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/29/2016771711021748224/Pulsera-Para-Mujer-De-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Dise-o-Geom-trico-Con-Cadena-Cable-Y-Cruz-Resistencia-Al-Agua-3.jpg",
    ],
    colors: ["Dorada"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 248,
    name: "NP30 - Pulsera cadena",
    price: 155,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera Para Mujer En Acero Inoxidable 304 Con Chapado En Oro 18K Y Patrón Geométrico, Cadena Con Revestimiento 0.03-0.05µm",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/31/2017475242456387584/Pulsera-Para-Mujer-En-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Y-Patr-n-Geom-trico-Cadena-Con-Revestimiento-0-03-0-05-m.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/31/2017475521864142848/NH50438923.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/31/2017475242523496448/Pulsera-Para-Mujer-En-Acero-Inoxidable-304-Con-Chapado-En-Oro-18K-Y-Patr-n-Geom-trico-Cadena-Con-Revestimiento-0-03-0-05-m-1.jpg",
    ],
    colors: ["Dorada"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 249,
    name: "NP31 - Pulsera cadena simple",
    price: 45,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera Para Mujer En Acero Titanio Con Electrochapado, Diseño De Círculo En Estilo Simple",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/3/2018618741406961664/Pulsera-Para-Mujer-En-Acero-Titanio-Con-Electrochapado-Dise-o-De-C-rculo-En-Estilo-Simple.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/3/2018618778862096384/NH50473083.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/3/2018618756468707328/Pulsera-Para-Mujer-En-Acero-Titanio-Con-Electrochapado-Dise-o-De-C-rculo-En-Estilo-Simple-3.jpg",
    ],
    colors: ["Dorada"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 250,
    name: "NP32 - Pulsera con bolitas",
    price: 35,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera Unisexo Para Hombre Y Mujer Con Cuentas, Chapado En Oro Auténtico De 18 Quilates Y Acero Inoxidable 304 Electrochapado",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/3/2018588710307762176/Pulsera-Unisexo-Para-Hombre-Y-Mujer-Con-Cuentas-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Y-Acero-Inoxidable-304-Electrochapado.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/3/2018588715370287104/Pulsera-Unisexo-Para-Hombre-Y-Mujer-Con-Cuentas-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Y-Acero-Inoxidable-304-Electrochapado-1.jpg",
    ],
    colors: ["Dorada"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 251,
    name: "NA61 - Aretes ondeados",
    price: 55,
    category: "aretes",
    material: "acero-316l",
    description:
      "Aretes Retro Con Patrón Giro En Acero Inoxidable 316L Color Acero, Elegantes Y Duraderos",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/17/2012402003531141120/Para-Aretes-Retro-Con-Patr-n-Giro-En-Acero-Inoxidable-316L-Color-Acero-Elegantes-Y-Duraderos.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/17/2012402015287775232/Para-Aretes-Retro-Con-Patr-n-Giro-En-Acero-Inoxidable-316L-Color-Acero-Elegantes-Y-Duraderos-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/17/2012402021986078720/Para-Aretes-Retro-Con-Patr-n-Giro-En-Acero-Inoxidable-316L-Color-Acero-Elegantes-Y-Duraderos-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/17/2012402025362493440/Para-Aretes-Retro-Con-Patr-n-Giro-En-Acero-Inoxidable-316L-Color-Acero-Elegantes-Y-Duraderos-4.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 252,
    name: "NA62 - Aretes gota",
    price: 120,
    category: "aretes",
    material: "acero-316l",
    description:
      "Chapados en oro de 18k Acero Inoxidable 316L. Recubrimiento De Iones (IP) Gotitas De Agua Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Estilo Clásico Pendientes Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/27/1806217451625648128/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Pendientes-Para-Mujeres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/27/1806217450900033536/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Pendientes-Para-Mujeres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808763594725265408/Chapados-en-oro-de-18k-Acero-Inoxidable-316L-Recubrimiento-De-Iones-IP-Gotitas-De-Agua-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Pendientes-Para-Mujeres-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808763538181853184/NH37478591.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808763555135229952/NH37478592.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808763609149476864/NH37478595.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808763427779383296/NH37478596.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808763428228173824/NH37478593.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: ["#1", "#2", "#3"],
    trending: false,
    active: true,
  },

  {
    id: 253,
    name: "NA63 - Aretes varios",
    price: 120,
    category: "aretes",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Forma De U Forma De Corazón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Estilo Clásico Pendientes Para Mujeres",
    images: ["img/aretes_varios11.png"],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 254,
    name: "NC96 - Collares playa",
    price: 85,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Geométrico Resistente Al Agua Y Al Deslustre Acero Quirúrgico Casual Estilo Marino Estilo Simple Cadena De Clips Cadena Portacables Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/27/1872566206544875520/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Casual-Estilo-Marino-Estilo-Simple-Cadena-De-Clips-Cadena-Portacables-Collar-Colgante-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/27/1872566157974835200/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Casual-Estilo-Marino-Estilo-Simple-Cadena-De-Clips-Cadena-Portacables-Collar-Colgante-Para-Mujeres-1.jpg",
    ],
    colors: ["Estrella de mar", "Cadena", "Concha blanca"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 255,
    name: "NC97 - Collar playa",
    price: 115,
    category: "collares",
    material: "acero-304",
    description:
      "Retro Vacaciones Playa Delfín Hipocampo Cascarón Acero Inoxidable 304 Collar Con Múltiples Dijes",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/21/1859443739118931968/Joyer-a-Al-Por-Mayor-Retro-Vacaciones-Playa-Delf-n-Hipocampo-Cascar-n-Acero-Inoxidable-304-Collar-Con-M-ltiples-Dijes-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/21/1859444412229226496/Joyer-a-Al-Por-Mayor-Retro-Vacaciones-Playa-Delf-n-Hipocampo-Cascar-n-Acero-Inoxidable-304-Collar-Con-M-ltiples-Dijes-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/21/1859443739051823104/Joyer-a-Al-Por-Mayor-Retro-Vacaciones-Playa-Delf-n-Hipocampo-Cascar-n-Acero-Inoxidable-304-Collar-Con-M-ltiples-Dijes-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 256,
    name: "NC98 - Collar playa con dijes",
    price: 150,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Color Sólido Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Estilo Clásico Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/26/1839208046086197248/Acero-Inoxidable-316L-Color-S-lido-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN01ra4huD2Iex91ajAhP_!!2211248259312-0-cib.jpg", //no aparece
      "https://cbu01.alicdn.com/img/ibank/O1CN01DAybtp2Iex94hzLOr_!!2211248259312-0-cib.jpg", //no aparece
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 257,
    name: "NC99 - Collares estilo simple",
    price: 120,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Forma De Corazón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/12/1800711695858012160/Acero-Inoxidable-316L-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Collar-Colgante-Para-Mujeres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/6/1798640427646193664/NH37278094.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN01qEmWil1WVhZOqnMne_!!2217735222794-0-cib.jpg", //no aaprece
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/12/1800711701126057984/NH37278095.jpg",
    ],
    colors: ["Cadena dúo", "Cadena con perla"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 258,
    name: "NC100 - Collar geométrico",
    price: 120,
    category: "collares",
    material: "acero-304",
    description:
      "Artístico Geométrico Recubrimiento PVD Acero Inoxidable 304 Cuerda De Cera Collares Colgantes",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/7/1843125025134219264/Art-stico-Geom-trico-Recubrimiento-PVD-Acero-Inoxidable-304-Cuerda-De-Cera-Collares-Colgantes-Venta-Al-Por-Mayor.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/15/1846013544085196800/Art-stico-Geom-trico-Recubrimiento-PVD-Acero-Inoxidable-304-Cuerda-De-Cera-Collares-Colgantes-Venta-Al-Por-Mayor-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/7/1843125023649435648/Art-stico-Geom-trico-Recubrimiento-PVD-Acero-Inoxidable-304-Cuerda-De-Cera-Collares-Colgantes-Venta-Al-Por-Mayor-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 259,
    name: "NC101 - Collar serpiente",
    price: 110,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Geométrico Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Vintage Cadena De Serpiente Collar Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/28/1862073307935936512/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Vintage-Cadena-De-Serpiente-Collar-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/3/1863749009403940864/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Vintage-Cadena-De-Serpiente-Collar-Para-Mujeres-1.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/28/1862073305985585152/Acero-Inoxidable-316L-Geom-trico-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Vintage-Cadena-De-Serpiente-Collar-Para-Mujeres-4.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 260,
    name: "NC102 - Collar de piedras",
    price: 105,
    category: "collares",
    material: "acero-316l",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Oro De 18 Quilates Concha Cascarón Acero Inoxidable 316L. Vacaciones Estilo Marino Resistente Al Agua Y Al Deslustre Acero Quirúrgico Collar Colgante",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/20/1837020826541625344/NH39966639.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/20/1837016656954658816/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Concha-Cascar-n-Acero-Inoxidable-316L-Vacaciones-Estilo-Marino-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Collar-Colgante-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/20/1837017865644019712/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Concha-Cascar-n-Acero-Inoxidable-316L-Vacaciones-Estilo-Marino-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Collar-Colgante-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/20/1837022216445890560/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Oro-De-18-Quilates-Concha-Cascar-n-Acero-Inoxidable-316L-Vacaciones-Estilo-Marino-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Collar-Colgante-5.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 261,
    name: "NC103 - Collar varios dijes",
    price: 125,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Estrella De Mar Forma De Corazón Resistente Al Agua Y Al Deslustre Acero Quirúrgico Estilo Simple Estilo Clásico Collar Colgante Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/15/1846084415747395584/Acero-Inoxidable-316L-Estrella-De-Mar-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres-9999.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN01SsMlZB2IexAAqzqYg_!!2211248259312-0-cib.jpg", //no aparece
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/15/1846084383514169344/Acero-Inoxidable-316L-Estrella-De-Mar-Forma-De-Coraz-n-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Estilo-Simple-Estilo-Cl-sico-Collar-Colgante-Para-Mujeres-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 262,
    name: "NC104 - Collar de conchas",
    price: 130,
    category: "collares",
    material: "acero-316l",
    description:
      "Acero Inoxidable 316L. Chapado Al Vacío Cascarón Geométrico Oceano Concha Resistente Al Agua Y Al Deslustre Acero Quirúrgico Exagerado Cadena Portacables Dijes Collar Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/8/1854701940655656960/Acero-Inoxidable-316L-Chapado-Al-Vac-o-Cascar-n-Geom-trico-Oceano-Concha-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Exagerado-Cadena-Portacables-Dijes-Collar-Para-Mujeres.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN018WFgpI2IexAecs99M_!!2211248259312-0-cib.jpg", //no aoarece
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/8/1854701942857666560/Acero-Inoxidable-316L-Chapado-Al-Vac-o-Cascar-n-Geom-trico-Oceano-Concha-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Exagerado-Cadena-Portacables-Dijes-Collar-Para-Mujeres-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 263,
    name: "NC105 - Collares playa",
    price: 70,
    category: "collares",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapado En Oro Auténtico Estrella De Mar Acero Inoxidable 304 Playa Resistente Al Agua Y Al Deslustre Acero Quirúrgico Enchapado Cierre Con Gatillo De Langosta Collar Colgante",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/30/1928260848321695744/Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Estrella-De-Mar-Acero-Inoxidable-304-Playa-Resistente-Al-Agua-Y-Al-Deslustre-Acero-Quir-rgico-Enchapado-Cierre-Con-Gatillo-De-Langosta-Collar-Colgante.jpg",
    ],
    colors: ["Concha blanca", "Tortuga", "Estrella de mar"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 264,
    name: "NC106 - Collares flor",
    price: 70,
    category: "collares",
    material: "acero-304",
    description:
      "Para Mujer Gargantilla De Metal Bañada En Oro Con Patrón De Flores Y Cadena De Cuerda, Artesanía En Esmalte",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/2/2018201421442322432/Para-Mujer-Gargantilla-De-Metal-Ba-ada-En-Oro-Con-Patr-n-De-Flores-Y-Cadena-De-Cuerda-Artesan-a-En-Esmalte.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/2/2018201342681681920/Para-Mujer-Gargantilla-De-Metal-Ba-ada-En-Oro-Con-Patr-n-De-Flores-Y-Cadena-De-Cuerda-Artesan-a-En-Esmalte-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/2/2018201421593317376/Para-Mujer-Gargantilla-De-Metal-Ba-ada-En-Oro-Con-Patr-n-De-Flores-Y-Cadena-De-Cuerda-Artesan-a-En-Esmalte-6.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/2/2018201456758362112/Para-Mujer-Gargantilla-De-Metal-Ba-ada-En-Oro-Con-Patr-n-De-Flores-Y-Cadena-De-Cuerda-Artesan-a-En-Esmalte-7.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/2/2/2018201586962141184/Para-Mujer-Gargantilla-De-Metal-Ba-ada-En-Oro-Con-Patr-n-De-Flores-Y-Cadena-De-Cuerda-Artesan-a-En-Esmalte-8.jpg",
    ],
    colors: ["Lila", "Rosa claro", "Vino", "Rosa"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 265,
    name: "NC107 - Collar playa",
    price: 125,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Sol Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Estilo Moderno Resistente Al Agua Y Al Deslustre Enchapado Cadena Portacables Cierre Con Gatillo",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/24/1948372510873620480/Acero-Inoxidable-304-Sol-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Estilo-Moderno-Resistente-Al-Agua-Y-Al-Deslustre-Enchapado-Cadena-Portacables-Cierre-Con-Gatillo-De-Langosta-Collar-Con-M-ltiples-Dijes.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/24/1948372649679917056/Acero-Inoxidable-304-Sol-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Estilo-Moderno-Resistente-Al-Agua-Y-Al-Deslustre-Enchapado-Cadena-Portacables-Cierre-Con-Gatillo-De-Langosta-Collar-Con-M-ltiples-Dijes-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/24/1948372696635150336/Acero-Inoxidable-304-Sol-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Estilo-Moderno-Resistente-Al-Agua-Y-Al-Deslustre-Enchapado-Cadena-Portacables-Cierre-Con-Gatillo-De-Langosta-Collar-Con-M-ltiples-Dijes-2.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 266,
    name: "NC108 - Collar cruz",
    price: 155,
    category: "collares",
    material: "acero-304",
    description:
      "Cruz De Diamante Incrustada, Electrochapado Al Vacío (en Horno), Cadena De Cable De Acero Inoxidable 304 Con Incrustaciones De Rhinestone/cadena Cruzada/cadena O",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/26/1993602299825623040/Cruz-De-Diamante-Incrustada-Electrochapado-Al-Vac-o-en-Horno-Cadena-De-Cable-De-Acero-Inoxidable-304-Con-Incrustaciones-De-Rhinestone-cadena-Cruzada-cadena-O.png",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 267,
    name: "NC109 - Collar cereza",
    price: 50,
    category: "collares",
    material: "acero-304",
    description:
      " Acero Inoxidable 304 Casual Estilo Simple Acero Inoxidable 304 Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/29/1795647966640476160/Estrella-De-Mar-Forma-De-Coraz-n-Acero-Inoxidable-304-Casual-Estilo-Simple-Acero-Inoxidable-304-Collar-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 268,
    name: "NC110 - Collar piedra verde",
    price: 65,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Casual Estilo Simple Acero Inoxidable 304 Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/29/1795647937582338048/NH37137029.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 269,
    name: "NC111 - Collar corazón",
    price: 55,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Casual Estilo Simple Acero Inoxidable 304 Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/29/1795647975649841152/NH37137068.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/29/1795647935480991744/NH37137026.jpg",
    ],
    colors: ["Blanco", "Vino"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 270,
    name: "NC112 - Collar moño",
    price: 55,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Casual Estilo Simple Acero Inoxidable 304 Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/29/1795647916313022464/NH37137005.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/29/1795647916845699072/NH37137006.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 271,
    name: "NC113 - Collar flor pequeña",
    price: 45,
    category: "collares",
    material: "acero-304",
    description:
      "Flor Acero Inoxidable 304 Circón Chapados En Oro De 18K Enchapado Embutido Collar Colgante Cadena Portacables",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/9/1877168187242582016/Joyer-a-Al-Por-Mayor-Casual-Lindo-Flor-Acero-Inoxidable-304-Circ-n-Chapados-En-Oro-De-18K-Enchapado-Embutido-Collar-Colgante-Cadena-Portacables-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/9/1877168671030382592/NH42111668.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/9/1877168630429519872/NH42111669.jpg",
    ],
    colors: ["Azúl", "Verde oscuro", "Blanco"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 272,
    name: "NC114 - Collar cruz",
    price: 65,
    category: "collares",
    material: "acero-304",
    description:
      "Collar De Cadena De Clavícula De Corazón Cruzado De Acero Inoxidable Vintage Para Mujeres, Accesorios De Joyería Únicos A Juego",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/12/2010650244718661632/Collar-De-Cadena-De-Clav-cula-De-Coraz-n-Cruzado-De-Acero-Inoxidable-Vintage-Para-Mujeres-Accesorios-De-Joyer-a-nicos-A-Juego.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/12/2010650251685400576/NH50075558.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/12/2010650267858636800/Collar-De-Cadena-De-Clav-cula-De-Coraz-n-Cruzado-De-Acero-Inoxidable-Vintage-Para-Mujeres-Accesorios-De-Joyer-a-nicos-A-Juego-9999.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 273,
    name: "NC115 - Collar vaquero",
    price: 165,
    category: "collares",
    material: "acero-304",
    description:
      "Collar Colgante Vintage Occidental Chapado En Oro Con Elementos De Vaquero, Diseño De Luna, Joyería De Mujer De Acero Inoxidable En Oro Rosa",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/10/2009832545985892352/Collar-Colgante-Vintage-Occidental-Chapado-En-Oro-Con-Elementos-De-Vaquero-Dise-o-De-Luna-Joyer-a-De-Mujer-De-Acero-Inoxidable-En-Oro-Rosa.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/10/2009832561827778560/Collar-Colgante-Vintage-Occidental-Chapado-En-Oro-Con-Elementos-De-Vaquero-Dise-o-De-Luna-Joyer-a-De-Mujer-De-Acero-Inoxidable-En-Oro-Rosa-3.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2026/1/10/2009832575421517824/Collar-Colgante-Vintage-Occidental-Chapado-En-Oro-Con-Elementos-De-Vaquero-Dise-o-De-Luna-Joyer-a-De-Mujer-De-Acero-Inoxidable-En-Oro-Rosa-display-picture-3.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 274,
    name: "NC116 - Collar estrella de David",
    price: 45,
    category: "collares",
    material: "acero-304",
    description:
      "Estilo Clásico Hexagrama Acero Inoxidable 304 Cadena Portacables Collar Colgante",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/12/1910889942301675520/Joyer-a-Al-Por-Mayor-Estilo-Cl-sico-Hexagrama-Acero-Inoxidable-304-Cadena-Portacables-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/12/1910889941743833088/Joyer-a-Al-Por-Mayor-Estilo-Cl-sico-Hexagrama-Acero-Inoxidable-304-Cadena-Portacables-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/12/1910889942335229952/NH43365747.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 275,
    name: "NC117 - Collar de playa",
    price: 95,
    category: "collares",
    material: "acero-304",
    description:
      "Collar De Estrella De Mar Y Concha Estilo Oceanográfico 18K Oro Pintado En Acero Inoxidable Para Mujer Con Cierre De Langosta Joyería Casual Versátil",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/22/1969999682490994688/Collar-De-Estrella-De-Mar-Y-Concha-Estilo-Oceanogr-fico-18K-Oro-Pintado-En-Acero-Inoxidable-Para-Mujer-Con-Cierre-De-Langosta-Joyer-a-Casual-Vers-til-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 276,
    name: "NC118 - Collar verano",
    price: 130,
    category: "collares",
    material: "acero-304",
    description:
      "Collar De Diseño De Estrella De Mar Y Caballito De Mar Chapado En Oro, Cadena De Acero Inoxidable, Accesorios De Vida Marina, Joyería Para Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/22/1992078471387549696/Collar-De-Dise-o-De-Estrella-De-Mar-Y-Caballito-De-Mar-Chapado-En-Oro-Cadena-De-Acero-Inoxidable-Accesorios-De-Vida-Marina-Joyer-a-Para-Mujeres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/22/1992078488089268224/Collar-De-Dise-o-De-Estrella-De-Mar-Y-Caballito-De-Mar-Chapado-En-Oro-Cadena-De-Acero-Inoxidable-Accesorios-De-Vida-Marina-Joyer-a-Para-Mujeres-3.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 277,
    name: "NC119 - Collar flor + aretes",
    price: 125,
    category: "collares",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 El Plastico Flor Chapada Recubrimiento PVD Sin Piedras Chapados En Oro De 18K Oro Imitación Bañado En Oro Casual Elegante Lindo Cadena De Serpiente",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/12/1921821503272390656/Acero-Inoxidable-304-El-Plastico-Flor-Chapada-Recubrimiento-PVD-Sin-Piedras-Chapados-En-Oro-De-18K-Oro-Imitaci-n-Ba-ado-En-Oro-Casual-Elegante-Lindo-Cadena-De-Serpiente-Multicolor-amarillo-Dorado-Aretes-Collar-Conjunto-De-Joyas.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 278,
    name: "NC120 - Collar flor pequeña",
    price: 95,
    category: "collares",
    material: "acero-304",
    description:
      "Diseño De Flor Dulce, De Acero Inoxidable 304 Con Baño De Concha.",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/6/6/1665922619259621376/Joyer-a-Al-Por-Mayor-Collar-Con-Colgante-Y-Pendientes-De-Cadena-De-Cable-Con-Dise-o-De-Flor-Dulce-De-Acero-Inoxidable-304-Con-Ba-o-De-Concha-.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/6/6/1665922651694174208/Joyer-a-Al-Por-Mayor-Collar-Con-Colgante-Y-Pendientes-De-Cadena-De-Cable-Con-Dise-o-De-Flor-Dulce-De-Acero-Inoxidable-304-Con-Ba-o-De-Concha-4.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 279,
    name: "NC121 - Collares perlas plateadas",
    price: 155,
    category: "collares",
    material: "acero-304",
    description:
      "Collar De Lujo De Acero Inoxidable Con Incrustación De Oro 18K Estilo Clásico Y Elegante Para Mujer Collar De Perlas Con Colgante De Corazón Para Cita Fin De Semana Selfie Regalo.",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/16/1945318081140232192/Collar-De-Lujo-De-Acero-Inoxidable-Con-Incrustaci-n-De-Oro-18K-Estilo-Cl-sico-Y-Elegante-Para-Mujer-Collar-De-Perlas-Con-Colgante-De-Coraz-n-Para-Cita-Fin-De-Semana-Selfie-Regalo.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/16/1945318080536252416/NH45513428.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/16/1945318081006014464/NH45513429.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/16/1945318080347508736/NH45513430.jpg",
    ],
    colors: ["Hoja", "Corazón", "Flor"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 280,
    name: "NC122 - Collares playa",
    price: 95,
    category: "collares",
    material: "acero-304",
    description:
      "Collar Colgante Mujer Patrón Sol, Chapado En Oro 18K, Cadena Acero Inoxidable 304 Resistente Agua Y Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/7/2041343945748910080/Collar-Colgante-Mujer-Patr-n-Sol-Chapado-En-Oro-18K-Cadena-Acero-Inoxidable-304-Resistente-Agua-Y-Deslustre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/7/2041345132887937024/NH51529132.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/7/2041343943970525184/NH51529133.png",
    ],
    colors: ["Dorado", "Rosado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 281,
    name: "NA64 - Aretes de aro",
    price: 60,
    category: "aretes",
    material: "acero-304",
    description:
      "Recubrimiento PVD Chapados en oro de 18k Circulo Acero Inoxidable Moda Resistente Al Agua Y Al Deslustre Pendientes De Aro",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/22/1771176265559318528/Recubrimiento-PVD-Chapados-en-oro-de-18k-Circulo-Acero-Inoxidable-Moda-Resistente-Al-Agua-Y-Al-Deslustre-Pendientes-De-Aro-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/22/1771177926465953792/NH35586606.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/22/1771177278647312384/NH35586607.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/22/1771176625095057408/NH35586608.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/22/1771176357225832448/NH35586609.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/22/1771175023873368064/NH35586610.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/22/1771177454883577856/NH35586611.jpg",
    ],
    colors: ["Dorado"],
    sizes: ["50mm", "60mm", "70mm", "80mm", "90mm", "100mm"],
    trending: false,
    active: true,
  },

  {
    id: 282,
    name: "NA65 - Aretes largos con perla",
    price: 50,
    category: "aretes",
    material: "acero-304",
    description:
      "Elegantes Pendientes Largos De Imitación De Perla Para Mujer En Acero Inoxidable Moda Sencilla Geométrica Joyería",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/12/1988483959746596864/Elegantes-Pendientes-Largos-De-Imitaci-n-De-Perla-Para-Mujer-En-Acero-Inoxidable-Moda-Sencilla-Geom-trica-Joyer-a.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/12/1988483964821704704/Elegantes-Pendientes-Largos-De-Imitaci-n-De-Perla-Para-Mujer-En-Acero-Inoxidable-Moda-Sencilla-Geom-trica-Joyer-a-1.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 283,
    name: "NA66 - Aretes flor",
    price: 50,
    category: "aretes",
    material: "acero-304",
    description:
      "Pendientes De Acero Inoxidable 304 Con Galvanoplastia Floral, Imitación Oro Sin Piedras, Estilo Exagerado, Estilo Campestre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/30/1840650478770327552/Pendientes-De-Acero-Inoxidable-304-Con-Galvanoplastia-Floral-Imitaci-n-Oro-Sin-Piedras-Estilo-Exagerado-Estilo-Campestre-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/30/1840650687466311680/Pendientes-De-Acero-Inoxidable-304-Con-Galvanoplastia-Floral-Imitaci-n-Oro-Sin-Piedras-Estilo-Exagerado-Estilo-Campestre-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/30/1840650690423296000/Pendientes-De-Acero-Inoxidable-304-Con-Galvanoplastia-Floral-Imitaci-n-Oro-Sin-Piedras-Estilo-Exagerado-Estilo-Campestre-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 284,
    name: "NA67 - Aretes varios",
    price: 150,
    category: "aretes",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Geométrico Recubrimiento PVD Chapado En Oro Auténtico Elegante Estilo Simple Estilo Clásico Resistente Al Agua Y Al Deslustre Color Mixto Enchapado Pendientes",
    images: [
      "img/anillos_varios22.png",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/8/20/1825732527386660864/Acero-Inoxidable-304-Geom-trico-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Elegante-Estilo-Simple-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Color-Mixto-Enchapado-Pendientes-display-picture-11.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/20/1825732576292245504/NH38806640.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/8/20/1825732532394659840/Acero-Inoxidable-304-Geom-trico-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Elegante-Estilo-Simple-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Color-Mixto-Enchapado-Pendientes-display-picture-12.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/20/1825732569455529984/NH38806637.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/20/1825732509049163776/NH38806638.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/20/1825732589512691712/NH38806644.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/8/20/1825732523024584704/Acero-Inoxidable-304-Geom-trico-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Elegante-Estilo-Simple-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Color-Mixto-Enchapado-Pendientes-display-picture-9.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/20/1825732595095310336/NH38806646.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/8/20/1825732450026917888/Acero-Inoxidable-304-Geom-trico-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-Elegante-Estilo-Simple-Estilo-Cl-sico-Resistente-Al-Agua-Y-Al-Deslustre-Color-Mixto-Enchapado-Pendientes-display-picture-10.jpg",
    ],
    colors: ["A", "C", "D", "E", "F", "G", "H", "J", "K"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 285,
    name: "NP33 - Pulsera playa",
    price: 99,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera De Lujo 18K Plateado Con Perla Y Cuerpo De Pez Colgante Elegante Y Casual Joyería Romántica Para Mujer",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/11/1954720574823600128/Pulsera-De-Lujo-18K-Plateado-Con-Perla-Y-Cuerpo-De-Pez-Colgante-Elegante-Y-Casual-Joyer-a-Rom-ntica-Para-Mujer.jpg",
    ],
    colors: ["Verde", "Morado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 286,
    name: "NP34 - Pulsera con dijes",
    price: 85,
    category: "pulseras",
    material: "acero-304",
    description:
      "Brazalete De Acero Inoxidable 304 Con Recubrimiento PVD Y Baño De Oro De 14K, Forma De Corazón, Estilo Clásico Para Vacaciones, Resistente Al Agua Y Al Deslustre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/8/1788036888708386816/Brazalete-De-Acero-Inoxidable-304-Con-Recubrimiento-PVD-Y-Ba-o-De-Oro-De-14K-Forma-De-Coraz-n-Estilo-Cl-sico-Para-Vacaciones-Resistente-Al-Agua-Y-Al-Deslustre.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/5/8/1788036887676588032/Brazalete-De-Acero-Inoxidable-304-Con-Recubrimiento-PVD-Y-Ba-o-De-Oro-De-14K-Forma-De-Coraz-n-Estilo-Cl-sico-Para-Vacaciones-Resistente-Al-Agua-Y-Al-Deslustre-display-picture-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/8/1788037529690312704/NH36912044.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/26/1915938854767038464/NH36912045.jpg",
    ],
    colors: ["Rosa", "Blanco", "Azul"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 287,
    name: "NP35 - Pulsera italiana",
    price: 55,
    category: "pulseras",
    material: "acero-304",
    description:
      "Pulsera De Moda DIY Italiana De Acero Inoxidable Y Titanio Elástica De Estilo Neutro Superficie Pulida Para Hombres Y Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/8/16/1956647672081420288/Pulsera-De-Moda-DIY-Italiana-De-Acero-Inoxidable-Y-Titanio-El-stica-De-Estilo-Neutro-Superficie-Pulida-Para-Hombres-Y-Mujeres.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/8/16/1956647730281582592/Pulsera-De-Moda-DIY-Italiana-De-Acero-Inoxidable-Y-Titanio-El-stica-De-Estilo-Neutro-Superficie-Pulida-Para-Hombres-Y-Mujeres-display-picture-7.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 288,
    name: "NAN50 - Anillo playa",
    price: 50,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo Abierto De Acero Inoxidable 304 Para Mujer Con Chapado En Oro 18K, Diseño Asimétrico De Estrella De Mar Y Circonia",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/29/2038226262442512384/Anillo-Abierto-De-Acero-Inoxidable-304-Para-Mujer-Con-Chapado-En-Oro-18K-Dise-o-Asim-trico-De-Estrella-De-Mar-Y-Circonia.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/29/2038225521275441152/NH51348439.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/29/2038225521313189888/Anillo-Abierto-De-Acero-Inoxidable-304-Para-Mujer-Con-Chapado-En-Oro-18K-Dise-o-Asim-trico-De-Estrella-De-Mar-Y-Circonia-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 289,
    name: "NAN51 - Anillo mixto",
    price: 95,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo Abierto De Acero Inoxidable 304 Para Mujer Con Chapado En Oro 18K, Diseño Asimétrico De Estrella De Mar Y Circonia",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/5/1985982143481909248/NH48542705.jpg",
    ],
    colors: ["Mixto"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 290,
    name: "NAN52 - Anillos serpiente",
    price: 70,
    category: "anillos",
    material: "acero-304",
    description:
      "Casual Serpiente Acero Inoxidable 304 Enchapado Anillos De Acero Inoxidable",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/7/1765585300370886656/Joyer-a-Al-Por-Mayor-Casual-Serpiente-Acero-Inoxidable-304-Enchapado-Anillos-De-Acero-Inoxidable.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/7/1765585300005982208/NH36315041.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/7/1765585433590370304/NH36315040.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/25/1772137358322438144/NH36493944.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/7/1765585300324749312/Joyer-a-Al-Por-Mayor-Casual-Serpiente-Acero-Inoxidable-304-Enchapado-Anillos-De-Acero-Inoxidable-1.jpg",
    ],
    colors: ["Dorado", "Plateado", "Mixto"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 291,
    name: "NAN53 - Anillo geométrico",
    price: 40,
    category: "anillos",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Geométrico Recubrimiento PVD Sin Piedras Chapado En Oro Auténtico Estilo Moderno Estilo Simple Estilo IG Resistente Al Agua Y Al Deslustre Anillos Abiertos",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/12/1845032346882019328/Acero-Inoxidable-304-Geom-trico-Recubrimiento-PVD-Sin-Piedras-Chapado-En-Oro-Aut-ntico-Estilo-Moderno-Estilo-Simple-Estilo-IG-Resistente-Al-Agua-Y-Al-Deslustre-Anillos-Abiertos.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/10/12/1845032345871192064/Acero-Inoxidable-304-Geom-trico-Recubrimiento-PVD-Sin-Piedras-Chapado-En-Oro-Aut-ntico-Estilo-Moderno-Estilo-Simple-Estilo-IG-Resistente-Al-Agua-Y-Al-Deslustre-Anillos-Abiertos-display-picture-1.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/10/12/1845032346726830080/Acero-Inoxidable-304-Geom-trico-Recubrimiento-PVD-Sin-Piedras-Chapado-En-Oro-Aut-ntico-Estilo-Moderno-Estilo-Simple-Estilo-IG-Resistente-Al-Agua-Y-Al-Deslustre-Anillos-Abiertos-display-picture-6.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 292,
    name: "NAN54 - Anillo de perla",
    price: 140,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo De Perla Acrílica De Acero Inoxidable De Estilo Europeo Y Americano, Sensación De Alta Gama, Joyería Que No Se Desvanece, Accesorios De Acero Inoxidable, Anillos Transfronterizos",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/6/12/1800763769190748160/NH48514732.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/4/1985574310164697088/NH48514726.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 293,
    name: "NAN55 - Anillo geométrico",
    price: 85,
    category: "anillos",
    material: "acero-304",
    description:
      "Estilo Simple Geométrico Acero Inoxidable 304 Chapados en oro de 18k Enchapado Anillos De Acero Inoxidable",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/23/1771469812594384896/Joyer-a-Al-Por-Mayor-Estilo-IG-Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapados-en-oro-de-18k-Enchapado-Anillos-De-Acero-Inoxidable-9999.jpg",
    ],
    colors: ["Dorado"],
    sizes: ["#7", "#8"],
    trending: true,
    active: true,
  },

  {
    id: 294,
    name: "NAN56 - Anillo ovalado",
    price: 65,
    category: "anillos",
    material: "acero-304",
    description:
      "Anillo Ovalado De Acero Inoxidable 304 Para Mujer, Chapado En Oro 18 Quilates Con Piedra Natural",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/31/2038852802377289728/Anillo-Ovalado-De-Acero-Inoxidable-304-Para-Mujer-Chapado-En-Oro-18-Quilates-Con-Piedra-Natural.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/31/2038852801567789056/Anillo-Ovalado-De-Acero-Inoxidable-304-Para-Mujer-Chapado-En-Oro-18-Quilates-Con-Piedra-Natural-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/31/2038854035800461312/NH51393857.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/31/2038854035800461312/NH51393857.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/31/2038854055308169216/NH51393858.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/31/2038854062623035392/NH51393859.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/31/2038854081304465408/NH51393860.jpg",
    ],
    colors: ["Verde", "Blanco", "Negro", "Rosa"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 295,
    name: "NC123 - Collar geométrico",
    price: 165,
    category: "collares",
    material: "acero-304",
    description:
      "Anillo Ovalado De Acero Inoxidable 304 Para Mujer, Chapado En Oro 18 Quilates Con Piedra Natural",
    images: [
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/12/27/2004735937568968704/Collar-De-Moda-Con-Colgante-De-Acero-Inoxidable-304-Cadena-De-Clav-cula-Joyer-a-display-picture-6.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/27/2004733334328053760/NH49810614.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/12/27/2004735938122616832/Collar-De-Moda-Con-Colgante-De-Acero-Inoxidable-304-Cadena-De-Clav-cula-Joyer-a-display-picture-5.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 296,
    name: "NC124 - Collar iniciar",
    price: 65,
    category: "collares",
    material: "acero-304",
    description: "Collares de iniciales color plateado acero inoxidable 304",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/16/1713711246009831424/Casual-Estilo-Simple-Letra-Acero-Inoxidable-304-Acero-Titanio-Chapados-en-oro-de-18k-Mujeres-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/16/1713713198634504192/NH34694774.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/16/1713711317086507008/Casual-Estilo-Simple-Letra-Acero-Inoxidable-304-Acero-Titanio-Chapados-en-oro-de-18k-Mujeres-Collar-Colgante-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/16/1713711186748510208/Casual-Estilo-Simple-Letra-Acero-Inoxidable-304-Acero-Titanio-Chapados-en-oro-de-18k-Mujeres-Collar-Colgante-4.jpg",
    ],
    colors: [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 297,
    name: "NP36 - Pulseras varias",
    price: 90,
    category: "pulseras",
    material: "Acrílico",
    description:
      "Pulsera Acrílica Universal Irregular Transparente Marrón Geométrica Unisex Diseño De Anillo Simple Joyería De Mano",
    images: [
      "img/pulseras_varias3.png",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819822023282688/NH49523499.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819837865168896/Pulsera-Acr-lica-Universal-Irregular-Transparente-Marr-n-Geom-trica-Unisex-Dise-o-De-Anillo-Simple-Joyer-a-De-Mano-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819841895895040/NH49523504.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819846010507264/NH49523505.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819853572837376/NH49523507.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819825869459456/NH49523500.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819849818935296/NH49523506.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819833901551616/NH49523502.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819829895991296/NH49523501.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819775504257024/Pulsera-Acr-lica-Universal-Irregular-Transparente-Marr-n-Geom-trica-Unisex-Dise-o-De-Anillo-Simple-Joyer-a-De-Mano-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000819784119357440/Pulsera-Acr-lica-Universal-Irregular-Transparente-Marr-n-Geom-trica-Unisex-Dise-o-De-Anillo-Simple-Joyer-a-De-Mano-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000863455187439616/Pulsera-Acr-lica-Universal-Irregular-Transparente-Marr-n-Geom-trica-Unisex-Dise-o-De-Anillo-Simple-Joyer-a-De-Mano-4.jpg",
    ],
    colors: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
    sizes: null,
    trending: true,
    active: true,
  },

  {
    id: 298,
    name: "NP37 - Pulseras varias",
    price: 75,
    category: "pulseras",
    material: "Acrílico",
    description:
      "Pulsera De Acrílico Con Cuentas Hecha A Mano, Elemento Dulce De Dopamina, Diseño De Cordón Elástico, Diseño Apilable, Joyería Personalizada De Estilo Europeo Y Americano En Stock.",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/20/1980195123245486080/Pulsera-De-Acr-lico-Con-Cuentas-Hecha-A-Mano-Elemento-Dulce-De-Dopamina-Dise-o-De-Cord-n-El-stico-Dise-o-Apilable-Joyer-a-Personalizada-De-Estilo-Europeo-Y-Americano-En-Stock-.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/20/1980195188567576576/Pulsera-De-Acr-lico-Con-Cuentas-Hecha-A-Mano-Elemento-Dulce-De-Dopamina-Dise-o-De-Cord-n-El-stico-Dise-o-Apilable-Joyer-a-Personalizada-De-Estilo-Europeo-Y-Americano-En-Stock-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/20/1980195188575965184/Pulsera-De-Acr-lico-Con-Cuentas-Hecha-A-Mano-Elemento-Dulce-De-Dopamina-Dise-o-De-Cord-n-El-stico-Dise-o-Apilable-Joyer-a-Personalizada-De-Estilo-Europeo-Y-Americano-En-Stock-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/20/1980197473938968576/NH48189037.jpg",
    ],
    colors: ["Naranja", "Crema", "Verde", "Mixto"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 299,
    name: "NO1 - Lentes de sol",
    price: 65,
    category: "otros",
    material: "C.A.",
    description:
      "Gafas De Sol Unisex Estilo Ojo De Gato Con Fotograma Completo Y Lentes De C.A. Teñidas De Negro Para Primavera Y Verano",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/10/2042403276850335744/Gafas-De-Sol-Unisex-Estilo-Ojo-De-Gato-Con-Fotograma-Completo-Y-Lentes-De-C-A-Te-idas-De-Negro-Para-Primavera-Y-Verano.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/10/2042403255841067008/NH51637922.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/10/2042403263348871168/NH51637923.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/10/2042403266838532096/NH51637924.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/10/2042403270223335424/NH51637925.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/10/2042403273452949504/NH51637926.jpg",
    ],
    colors: ["Negro", "Café", "Negro con café", "Blanco", "Gris"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 300,
    name: "NO2 - Lentes de sol",
    price: 50,
    category: "otros",
    material: "C.A.",
    description:
      "Gafas De Sol Unisex Estilo Cuadrado Con Estructura De Fotograma Completo Y Lentes De C.A., Teñido De Negro Para Primavera Y Verano",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043578998876934144/Gafas-De-Sol-Unisex-Estilo-Cuadrado-Con-Estructura-De-Fotograma-Completo-Y-Lentes-De-C-A-Te-ido-De-Negro-Para-Primavera-Y-Verano.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043579005868838912/Gafas-De-Sol-Unisex-Estilo-Cuadrado-Con-Estructura-De-Fotograma-Completo-Y-Lentes-De-C-A-Te-ido-De-Negro-Para-Primavera-Y-Verano-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043579010482573312/Gafas-De-Sol-Unisex-Estilo-Cuadrado-Con-Estructura-De-Fotograma-Completo-Y-Lentes-De-C-A-Te-ido-De-Negro-Para-Primavera-Y-Verano-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043579015125667840/Gafas-De-Sol-Unisex-Estilo-Cuadrado-Con-Estructura-De-Fotograma-Completo-Y-Lentes-De-C-A-Te-ido-De-Negro-Para-Primavera-Y-Verano-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043579023942094848/Gafas-De-Sol-Unisex-Estilo-Cuadrado-Con-Estructura-De-Fotograma-Completo-Y-Lentes-De-C-A-Te-ido-De-Negro-Para-Primavera-Y-Verano-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043591725607424000/NH51707998.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043591610423447552/NH51707999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043591291278856192/NH51708000.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043591463987712000/NH51708001.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043591391749214208/NH51708002.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/13/2043591532656857088/NH51708003.jpg",
    ],
    colors: [
      "Negro",
      "Rojo",
      "Gris",
      "Negro con café",
      "Negro con azul",
      "Café",
      "Loepardo",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 301,
    name: "NO3 - Broches",
    price: 50,
    category: "otros",
    material: "acero-304",
    description:
      "Pin De Metal Con Patrón Océano En Color Oro, Fabricado Con Proceso Galvanizado De Alta Calidad",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/8/2041722843238109184/Pin-De-Metal-Con-Patr-n-Oc-ano-En-Color-Oro-Fabricado-Con-Proceso-Galvanizado-De-Alta-Calidad-2.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2026/4/8/2041722864943632384/Pin-De-Metal-Con-Patr-n-Oc-ano-En-Color-Oro-Fabricado-Con-Proceso-Galvanizado-De-Alta-Calidad-display-picture-3.jpg",
    ],
    colors: [
      "Caracol blanco",
      "Caracol dorado",
      "Corazón",
      "Estrella de mar",
      "Sol",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 302,
    name: "NO4 - Blusas",
    price: 70,
    category: "otros",
    material: "algodón",
    description: "Algodón Puro Top Tubo Sin Aros Estilo Bajo Y Corto",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/22/1947503862294384640/Chaleco-De-Verano-Sexy-Para-Mujer-Con-Pez-n-Peque-o-Y-Envolvente-Ropa-Interior-De-Algod-n-Puro-Top-Tubo-Sin-Aros-Estilo-Bajo-Y-Corto.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/22/1947503868048969728/Chaleco-De-Verano-Sexy-Para-Mujer-Con-Pez-n-Peque-o-Y-Envolvente-Ropa-Interior-De-Algod-n-Puro-Top-Tubo-Sin-Aros-Estilo-Bajo-Y-Corto-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/22/1947503872054530048/Chaleco-De-Verano-Sexy-Para-Mujer-Con-Pez-n-Peque-o-Y-Envolvente-Ropa-Interior-De-Algod-n-Puro-Top-Tubo-Sin-Aros-Estilo-Bajo-Y-Corto-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/22/1947503875334475776/Chaleco-De-Verano-Sexy-Para-Mujer-Con-Pez-n-Peque-o-Y-Envolvente-Ropa-Interior-De-Algod-n-Puro-Top-Tubo-Sin-Aros-Estilo-Bajo-Y-Corto-4.jpg",
    ],
    colors: ["Amarillo", "Rosa", "Celeste", "Blanco", "Gris", "Negro"],
    sizes: ["M"],
    trending: false,
    active: true,
  },

  {
    id: 303,
    name: "NO5 - Blusas",
    price: 38,
    category: "otros",
    material: "Nylon",
    description:
      "Camisola Plisada Para Niñas, Almohadilla Interior Para El Pecho Con Cinturón Para Mujeres, Uso Exterior, Hermosa Correa Para El Hombro Delgada, Base De Adelgazamiento, Top Para Mujeres De Verano",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/13/1922184429015535616/Camisola-Plisada-Para-Ni-as-Almohadilla-Interior-Para-El-Pecho-Con-Cintur-n-Para-Mujeres-Uso-Exterior-Hermosa-Correa-Para-El-Hombro-Delgada-Base-De-Adelgazamiento-Top-Para-Mujeres-De-Verano-1.jpg",
    ],
    colors: ["Rojo", "Blanco", "Gris", "Negro"],
    sizes: ["Única"],
    trending: false,
    active: true,
  },

  {
    id: 304,
    name: "NO6 - Cesta de almacenamiento",
    price: 15,
    category: "otros",
    material: "Plastico",
    description:
      "Estilo Simple Bloque De Color Color Sólido El Plastico Cesta De Almacenamiento",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/25/1871743941288792064/Estilo-Simple-Bloque-De-Color-Color-S-lido-El-Plastico-Cesta-De-Almacenamiento-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/25/1871743941284597760/Estilo-Simple-Bloque-De-Color-Color-S-lido-El-Plastico-Cesta-De-Almacenamiento-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/25/1871743941641113600/Estilo-Simple-Bloque-De-Color-Color-S-lido-El-Plastico-Cesta-De-Almacenamiento-1.jpg",
    ],
    colors: [
      "Rosa claro",
      "Blanco",
      "Gris",
      "Azul oscuro",
      "Celeste",
      "Amarillo",
      "Naramja",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 305,
    name: "NO7 - Vaso moños",
    price: 80,
    category: "otros",
    material: "PC",
    description: "Casual Vacas Nudo Mariposa PC El Plastico Vasos 1 Pieza",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/13/1899995619490140160/Casual-Vacas-Nudo-Mariposa-PC-El-Plastico-Vasos-1-Pieza.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/13/1899995622052859904/NH42909219.jpg",
    ],
    colors: ["Transparente"],
    sizes: ["500ml"],
    trending: false,
    active: true,
  },

  {
    id: 306,
    name: "NO8 - Lapiceras",
    price: 35,
    category: "otros",
    material: "	Poliéster",
    description:
      "Estuche De Poliéster Con Patrón De Lunares, Ideal Para Guardar Bolígrafos Y Lápices Con Estilo",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/20/2046243572042305536/Estuche-De-Poli-ster-Con-Patr-n-De-Lunares-Ideal-Para-Guardar-Bol-grafos-Y-L-pices-Con-Estilo.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/20/2046243555223146496/NH52009710.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/20/2046243563708223488/NH52009711.jpg",
    ],
    colors: ["Café", "Blanco"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 307,
    name: "NO9 - Set papelería",
    price: 50,
    category: "otros",
    material: "	Plastico",
    description:
      "Set De 7 Piezas De Suministros De Aprendizaje Estéticamente Lujosa Para Estudiantes Regalo Popular Compañero Souvenir",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/10/1965661651361468416/Set-De-7-Piezas-De-Suministros-De-Aprendizaje-Est-ticamente-Lujosa-Para-Estudiantes-Regalo-Popular-Compa-ero-Souvenir.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/10/1965662219857432576/NH47110216.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/10/1965662225163227136/NH47110217.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/10/1965661665840205824/NH47110218.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/10/1965662231525986304/NH47110220.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/10/1965662228422201344/NH47110219.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/10/1965661472193384448/Set-De-7-Piezas-De-Suministros-De-Aprendizaje-Est-ticamente-Lujosa-Para-Estudiantes-Regalo-Popular-Compa-ero-Souvenir-3.jpg",
    ],
    colors: ["Rosa", "Lila", "Celeste", "Verde", "Blanco"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 308,
    name: "NO10 - Masajeador facial",
    price: 75,
    category: "otros",
    material: "	N2683-Jade Y09",
    description:
      "SGeométrico Tabla Raspadora Masajeador Facial Estilo Simple Comodidad Cuidado Personal",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/10/1822121310810148864/Geom-trico-Tabla-Raspadora-Masajeador-Facial-Estilo-Simple-Comodidad-Cuidado-Personal-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/10/1822121316967387136/NH40778820.jpg",
    ],
    colors: ["Verde"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 309,
    name: "NO11 - Espejo con cepillo para el cabello",
    price: 15,
    category: "otros",
    material: "ABS",
    description:
      "Portátil Portátil Macaron Color Bolsa De Aire Peine Mini Espejo Peine Plegable Integrado Lindo Cojín De Aire Masaje Peine",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/24/1838478843506200576/Port-til-Port-til-Macaron-Color-Bolsa-De-Aire-Peine-Mini-Espejo-Peine-Plegable-Integrado-Lindo-Coj-n-De-Aire-Masaje-Peine-Al-Por-Mayor.png",
    ],
    colors: [
      "Lila",
      "Amarillo",
      "Rosa claro",
      "Rosa oscuro",
      "Celeste",
      "Blanco",
      "Café",
      "Negro",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 310,
    name: "NO12 - Espejo ovalo",
    price: 35,
    category: "otros",
    material: "Vidrio",
    description: "PCasual Oval Vidrio Soporte De Bolsa De Aire",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/28/1850764532495028224/Casual-Oval-Vidrio-Soporte-De-Bolsa-De-Aire-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/28/1850764448281792512/Casual-Oval-Vidrio-Soporte-De-Bolsa-De-Aire.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/28/1850764494071009280/Casual-Oval-Vidrio-Soporte-De-Bolsa-De-Aire-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/28/1850764548664070144/Casual-Oval-Vidrio-Soporte-De-Bolsa-De-Aire-4.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 311,
    name: "NO13 - Caja almacenamiento",
    price: 25,
    category: "otros",
    material: "Plastico",
    description:
      "Caja De Almacenamiento Acrílica Transparente Multifuncional Para Escritorio Creativo Organizador De Bolígrafos Estilo Simple Para Estudiantes Y Oficina",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/15/1967479275288399872/NH47247579.jpg",
    ],
    colors: ["Transparente"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 312,
    name: "NO14 - Caja almacenamiento",
    price: 15,
    category: "otros",
    material: "Plastico",
    description:
      "Espejo Pequeño Portátil Mini Espejo De Maquillaje Portátil De Doble Cara Dormitorio De Estudiantes Espejo Plegable De Mano Hogar Hembra",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/7/1832381412045623296/Espejo-Peque-o-Port-til-Mini-Espejo-De-Maquillaje-Port-til-De-Doble-Cara-Dormitorio-De-Estudiantes-Espejo-Plegable-De-Mano-Hogar-Hembra.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/7/1832381416885850112/Espejo-Peque-o-Port-til-Mini-Espejo-De-Maquillaje-Port-til-De-Doble-Cara-Dormitorio-De-Estudiantes-Espejo-Plegable-De-Mano-Hogar-Hembra-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/7/1832381493511589888/NH39640029.jpg",
    ],
    colors: [
      "Morado",
      "Amarillo",
      "Rosa claro",
      "Rosa oscuro",
      "Gris",
      "Blanco",
      "Negro",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 313,
    name: "NO15 - Botella De Subpaquete",
    price: 18,
    category: "otros",
    material: "Plastico",
    description: "Estilo Simple Color Sólido El Plastico 1 Pieza",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/7/1821023380523061248/Estilo-Simple-Color-S-lido-El-Plastico-1-Pieza.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/7/1821023316832555008/Estilo-Simple-Color-S-lido-El-Plastico-1-Pieza-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/7/1821023348050759680/Estilo-Simple-Color-S-lido-El-Plastico-1-Pieza-2.jpg",
    ],
    colors: ["Verde", "Lila", "Rosa claro", "Celeste", "Blanco", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 314,
    name: "NO16 - Set de 12 piezas",
    price: 150,
    category: "otros",
    material: "Plastico",
    description:
      "Set De 12 Pinceles De Maquillaje En Nylon Con Mango De Tubo De Aluminio En Color Marrón Para Aplicación Profesional",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/1/2039435962831998976/NH51406625.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/31/2038897779597774848/NH51406626.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2026/3/31/2038897815949807616/Set-De-12-Pinceles-De-Maquillaje-En-Nylon-Con-Mango-De-Tubo-De-Aluminio-En-Color-Marr-n-Para-Aplicaci-n-Profesional-display-picture-6.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2026/3/31/2038897805468241920/Set-De-12-Pinceles-De-Maquillaje-En-Nylon-Con-Mango-De-Tubo-De-Aluminio-En-Color-Marr-n-Para-Aplicaci-n-Profesional-display-picture-4.jpg",
    ],
    colors: ["Café", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 315,
    name: "NO17 - Peine",
    price: 25,
    category: "otros",
    material: "Plastico",
    description:
      "Bolsa De Aire Peine Mujer Estudiante Macaron Color Estilo Coreano De Alta Apariencia Anti-estática Mullido Masaje Peine Hogar Cojín De Aire Peine",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/6/1831973482834038784/Bolsa-De-Aire-Peine-Mujer-Estudiante-Macaron-Color-Estilo-Coreano-De-Alta-Apariencia-Anti-est-tica-Mullido-Masaje-Peine-Hogar-Coj-n-De-Aire-Peine.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/6/1831973484356571136/Bolsa-De-Aire-Peine-Mujer-Estudiante-Macaron-Color-Estilo-Coreano-De-Alta-Apariencia-Anti-est-tica-Mullido-Masaje-Peine-Hogar-Coj-n-De-Aire-Peine-2.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/9/6/1831973490060824576/Bolsa-De-Aire-Peine-Mujer-Estudiante-Macaron-Color-Estilo-Coreano-De-Alta-Apariencia-Anti-est-tica-Mullido-Masaje-Peine-Hogar-Coj-n-De-Aire-Peine-display-picture-3.jpg",
    ],
    colors: ["Lila", "Rosa", "Amarillo", "Verde"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 316,
    name: "NO18 - Set 13 piezas",
    price: 199,
    category: "otros",
    material: "Poliéster",
    description:
      "Rizador De Pelo Heatless Hair Curler De 13 Piezas En Poliéster Con Diseño De Color Sólido Para Peinados Sin Calor",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/18/2034097939554635776/Rizador-De-Pelo-Heatless-Hair-Curler-De-13-Piezas-En-Poli-ster-Con-Dise-o-De-Color-S-lido-Para-Peinados-Sin-Calor-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/18/2034097944524886016/NH51057964.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/18/2034097947632865280/NH51057965.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/11/2042796889627299840/NH51057966.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/3/28/2037962561374261248/NH51057967.jpg",
    ],
    colors: ["Negro", "Lila", "Rosa", "Amarillo", "Celeste"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 317,
    name: "NO19 - Diademas deportivas",
    price: 15,
    category: "otros",
    material: "Poliéster",
    description:
      "Diadema Deportiva Elástica Antideslizante Para Yoga, Banda Para El Cabello Absorbente, Pañuelo De Moda Con Patrón De Cuadros,",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/8/1942467291027476480/Diadema-Deportiva-El-stica-Antideslizante-Para-Yoga-Banda-Para-El-Cabello-Absorbente-Pa-uelo-De-Moda-Con-Patr-n-De-Cuadros-Accesorio-De-Boda.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/6/1930824827812319232/Diadema-Deportiva-El-stica-Antideslizante-Para-Yoga-Banda-Para-El-Cabello-Absorbente-Pa-uelo-De-Moda-Con-Patr-n-De-Cuadros-Accesorio-De-Boda-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/6/1930824823106310144/Diadema-Deportiva-El-stica-Antideslizante-Para-Yoga-Banda-Para-El-Cabello-Absorbente-Pa-uelo-De-Moda-Con-Patr-n-De-Cuadros-Accesorio-De-Boda-2.jpg",
    ],
    colors: [
      "Negro",
      "Azul marino",
      "Café",
      "Beige",
      "Blanco",
      "Gris clro",
      "Gris oscuro",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 318,
    name: "NO20 - Espejos",
    price: 45,
    category: "otros",
    material: "Plastico",
    description:
      "Espejo De Maquillaje De Nube En Forma Especial Estilo De Escritorio HD Espejo Colgante De Pared Tocador Dormitorio Estudiante Lindo Espejo De Maquillaje",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/9/1833000528938930176/Espejo-De-Maquillaje-De-Nube-En-Forma-Especial-Estilo-De-Escritorio-HD-Espejo-Colgante-De-Pared-Tocador-Dormitorio-Estudiante-Lindo-Espejo-De-Maquillaje.jpg",
    ],
    colors: ["Rosa", "Verde", "Beige"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 319,
    name: "NO21 - Dona para el cabello",
    price: 5,
    category: "otros",
    material: "Plastico",
    description:
      "Anillo De Pelo De Línea Telefónica De Color Caramelo, Cuerda De Pelo Para Niña Dulce, Cuerda De Pelo Coreano, Simple, Sin Traza, Accesorios Para El Cabello",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/21/1925135292940029952/Anillo-De-Pelo-De-L-nea-Telef-nica-De-Color-Caramelo-Cuerda-De-Pelo-Para-Ni-a-Dulce-Cuerda-De-Pelo-Coreano-Simple-Sin-Traza-Accesorios-Para-El-Cabello.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/5/21/1925135336913113088/Anillo-De-Pelo-De-L-nea-Telef-nica-De-Color-Caramelo-Cuerda-De-Pelo-Para-Ni-a-Dulce-Cuerda-De-Pelo-Coreano-Simple-Sin-Traza-Accesorios-Para-El-Cabello-2.jpg",
    ],
    colors: [
      "Narnaja",
      "Rosa",
      "Gris",
      "Verde",
      "Celeste",
      "Amarillo",
      "Negro",
      "Transparente",
      "Blanco",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 320,
    name: "NO22 - Pinzas para el cabello",
    price: 7,
    category: "otros",
    material: "Plastico",
    description:
      "Clip De Base Negra Transparente, Accesorios Para El Cabello DIY Semiacabados, Suministros De Manualidades Hechos A Mano Para Mujeres Y Niñas, Diseño Cruzado",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/8/1942461395727683584/Clip-De-Base-Negra-Transparente-Accesorios-Para-El-Cabello-DIY-Semiacabados-Suministros-De-Manualidades-Hechos-A-Mano-Para-Mujeres-Y-Ni-as-Dise-o-Cruzado.jpg",
    ],
    colors: ["Narnaja", "Rosa", "Gris", "Celeste", "Negro", "Beige"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 321,
    name: "NO23 - Diadema elástica",
    price: 20,
    category: "otros",
    material: "Tela",
    description:
      "Nueva Diadema Elástica De Yoga Con Lunares, Diadema De Maquillaje De Lunares, Accesorio Deportivo Para El Cabello Que Absorbe El Sudor, Adecuado Para El Estilo Femenino",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/25/1971122966259437568/Nueva-Diadema-El-stica-De-Yoga-Con-Lunares-Diadema-De-Maquillaje-De-Lunares-Accesorio-Deportivo-Para-El-Cabello-Que-Absorbe-El-Sudor-Adecuado-Para-El-Estilo-Femenino.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/25/1971122973561720832/Nueva-Diadema-El-stica-De-Yoga-Con-Lunares-Diadema-De-Maquillaje-De-Lunares-Accesorio-Deportivo-Para-El-Cabello-Que-Absorbe-El-Sudor-Adecuado-Para-El-Estilo-Femenino-1.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/9/25/1971122978058014720/Nueva-Diadema-El-stica-De-Yoga-Con-Lunares-Diadema-De-Maquillaje-De-Lunares-Accesorio-Deportivo-Para-El-Cabello-Que-Absorbe-El-Sudor-Adecuado-Para-El-Estilo-Femenino-display-picture-3.jpg",
    ],
    colors: ["Negro", "Rojo", "Blanco", "Café", "Café claro", "Beige"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 322,
    name: "NO24 - Bolso chico",
    price: 40,
    category: "otros",
    material: "PVC",
    description:
      "Mujeres PVC Color Sólido Lindo Cuentas Perlas Cuadrado Cerrar Bolso Bandolera",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/27/1861750937899634688/Mujeres-PVC-Color-S-lido-Lindo-Cuentas-Perlas-Cuadrado-Cerrar-Bolso-Bandolera.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/27/1861751020565172224/Mujeres-PVC-Color-S-lido-Lindo-Cuentas-Perlas-Cuadrado-Cerrar-Bolso-Bandolera-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/27/1861751060545277952/Mujeres-PVC-Color-S-lido-Lindo-Cuentas-Perlas-Cuadrado-Cerrar-Bolso-Bandolera-2.jpg",
    ],
    colors: [
      "Negro",
      "Rojo",
      "Blanco",
      "Rosa claro",
      "Rosa",
      "Naranja",
      "Morado",
      "Verde",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 323,
    name: "NO25 - Bolso chico",
    price: 40,
    category: "otros",
    material: "PVC",
    description:
      "Mujeres PVC Color Sólido Lindo Cuentas Perlas Cuadrado Cerrar Bolso Bandolera",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/27/1861750937899634688/Mujeres-PVC-Color-S-lido-Lindo-Cuentas-Perlas-Cuadrado-Cerrar-Bolso-Bandolera.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/27/1861751020565172224/Mujeres-PVC-Color-S-lido-Lindo-Cuentas-Perlas-Cuadrado-Cerrar-Bolso-Bandolera-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/27/1861751060545277952/Mujeres-PVC-Color-S-lido-Lindo-Cuentas-Perlas-Cuadrado-Cerrar-Bolso-Bandolera-2.jpg",
    ],
    colors: [
      "Negro",
      "Rojo",
      "Blanco",
      "Rosa claro",
      "Rosa",
      "Naranja",
      "Morado",
      "Verde",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 324,
    name: "NH1 - Cadena cruz",
    price: 45,
    category: "caballero",
    material: "acero-304",
    description:
      "Regalo De Navidad Y Año Nuevo Collar De Cruz De Acero Para Hombre Cadena Cubana Colgante Simple Y Moderno Geométrico Blanco Material De Acero Inoxidable ",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/29/1994664010640920576/Regalo-De-Navidad-Y-A-o-Nuevo-Collar-De-Cruz-De-Acero-Para-Hombre-Cadena-Cubana-Colgante-Simple-Y-Moderno-Geom-trico-Blanco-Material-De-Acero-Inoxidable-201.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/4/23/2047242690843774976/Regalo-De-Navidad-Y-A-o-Nuevo-Collar-De-Cruz-De-Acero-Para-Hombre-Cadena-Cubana-Colgante-Simple-Y-Moderno-Geom-trico-Blanco-Material-De-Acero-Inoxidable-201-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/29/1994664026545721344/Regalo-De-Navidad-Y-A-o-Nuevo-Collar-De-Cruz-De-Acero-Para-Hombre-Cadena-Cubana-Colgante-Simple-Y-Moderno-Geom-trico-Blanco-Material-De-Acero-Inoxidable-201-2.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 325,
    name: "NH2 - Cadena forma de cruz",
    price: 85,
    category: "caballero",
    material: "acero-304",
    description:
      "Collar De Acero Inoxidable Con Colgante En Forma De Cruz Simplificada, Joyería Con Cadena, Superficie Elegante Y Suave, Valor Estético Para Hombres ",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/7/1942090035868340224/Collar-De-Acero-Inoxidable-Con-Colgante-En-Forma-De-Cruz-Simplificada-Joyer-a-Con-Cadena-Superficie-Elegante-Y-Suave-Valor-Est-tico-Para-Hombres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/7/1942090033574055936/Collar-De-Acero-Inoxidable-Con-Colgante-En-Forma-De-Cruz-Simplificada-Joyer-a-Con-Cadena-Superficie-Elegante-Y-Suave-Valor-Est-tico-Para-Hombres-1.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 326,
    name: "NH3 - Cadena cruz grande",
    price: 165,
    category: "caballero",
    material: "acero-304",
    description:
      "Collar De Cruz De Diamante Completo Vintage Para Hombres, Estilo De Lujo Ligero, Cadena De Cuentas Redondas De Acero Titanio, Atuendo De Personalidad Moderno Para Hombres, Accesorios",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/24/1981543154674962432/Collar-De-Cruz-De-Diamante-Completo-Vintage-Para-Hombres-Estilo-De-Lujo-Ligero-Cadena-De-Cuentas-Redondas-De-Acero-Titanio-Atuendo-De-Personalidad-Moderno-Para-Hombres-Accesorios-Exquisitos-9999.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 327,
    name: "NH4 - Cadena cruz",
    price: 90,
    category: "caballero",
    material: "acero-304",
    description:
      "Collar Con Colgante De Cruz De Acero Inoxidable 304 De Patrón Geométrico De Estilo Minimalista Unisex, Accesorios De Moda Para Hombres Y Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/24/1970682742588968960/NH49515890.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/16/2000744848642150400/NH51726860.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/24/1970682747135594496/Collar-Con-Colgante-De-Cruz-De-Acero-Inoxidable-304-De-Patr-n-Geom-trico-De-Estilo-Minimalista-Unisex-Accesorios-De-Moda-Para-Hombres-Y-Mujeres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/24/1970682737027321856/Collar-Con-Colgante-De-Cruz-De-Acero-Inoxidable-304-De-Patr-n-Geom-trico-De-Estilo-Minimalista-Unisex-Accesorios-De-Moda-Para-Hombres-Y-Mujeres-1.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 328,
    name: "NH5 - Cadena de cruz",
    price: 70,
    category: "caballero",
    material: "acero-304",
    description:
      "Collar Colgante De Cruz Estilo Punk Para Hombres De Acero Inoxidable 304 Con Baño De Oro De 18K",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/14/1989252492197761024/Collar-Colgante-De-Cruz-Estilo-Punk-Para-Hombres-De-Acero-Inoxidable-304-Con-Ba-o-De-Oro-De-18K.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/14/1989252493179228160/Collar-Colgante-De-Cruz-Estilo-Punk-Para-Hombres-De-Acero-Inoxidable-304-Con-Ba-o-De-Oro-De-18K-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/11/14/1989252492743020544/Collar-Colgante-De-Cruz-Estilo-Punk-Para-Hombres-De-Acero-Inoxidable-304-Con-Ba-o-De-Oro-De-18K-5.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 329,
    name: "NH6 - Cadena de guitarrra",
    price: 160,
    category: "caballero",
    material: "acero-304",
    description:
      "Hip Hop Estilo De Moda Guitarra Acero Inoxidable 304 Enchapado Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/12/5/1599747339071918080/Hip-Hop-Estilo-De-Moda-Guitarra-Acero-Inoxidable-304-Enchapado-Hombres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/12/5/1599747394893910016/Hip-Hop-Estilo-De-Moda-Guitarra-Acero-Inoxidable-304-Enchapado-Hombres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2022/12/5/1599747338493104128/Hip-Hop-Estilo-De-Moda-Guitarra-Acero-Inoxidable-304-Enchapado-Hombres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/8/1623211617548374016/Hip-Hop-Estilo-De-Moda-Guitarra-Acero-Inoxidable-304-Enchapado-Hombres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/8/1623211677535309824/Hip-Hop-Estilo-De-Moda-Guitarra-Acero-Inoxidable-304-Enchapado-Hombres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/8/1623211677677916160/Hip-Hop-Estilo-De-Moda-Guitarra-Acero-Inoxidable-304-Enchapado-Hombres-5.jpg",
    ],
    colors: ["Negro", "Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 330,
    name: "NH7 - Cadena de cruz",
    price: 90,
    category: "caballero",
    material: "acero-304",
    description:
      "Exclusivo Para Cruz-Collar Colgante De Acero Inoxidable Con Forma De Personalidad Y Borde De Los Hombres, Cadena De Perlas Versátil Hip Hop",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/4/1941035225412931584/Exclusivo-Para-Cruz-Collar-Colgante-De-Acero-Inoxidable-Con-Forma-De-Personalidad-Y-Borde-De-Los-Hombres-Cadena-De-Perlas-Vers-til-Hip-Hop-Venta-Al-Por-Mayor.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/4/1941035237379280896/Exclusivo-Para-Cruz-Collar-Colgante-De-Acero-Inoxidable-Con-Forma-De-Personalidad-Y-Borde-De-Los-Hombres-Cadena-De-Perlas-Vers-til-Hip-Hop-Venta-Al-Por-Mayor-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/7/4/1941035240969605120/Exclusivo-Para-Cruz-Collar-Colgante-De-Acero-Inoxidable-Con-Forma-De-Personalidad-Y-Borde-De-Los-Hombres-Cadena-De-Perlas-Vers-til-Hip-Hop-Venta-Al-Por-Mayor-2.jpg",
    ],
    colors: ["Negro", "Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 331,
    name: "NH8 - Cadena playera fútbol 7",
    price: 165,
    category: "caballero",
    material: "acero-304",
    description:
      "Para Cadena De Caja Unisexo En Acero Inoxidable 304 Con Patrón De Fútbol Y Diamantes De Imitación Estilo Hip Hop",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/27/2016024814719995904/Para-Cadena-De-Caja-Unisexo-En-Acero-Inoxidable-304-Con-Patr-n-De-F-tbol-Y-Diamantes-De-Imitaci-n-Estilo-Hip-Hop.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/27/2016024835267891200/Para-Cadena-De-Caja-Unisexo-En-Acero-Inoxidable-304-Con-Patr-n-De-F-tbol-Y-Diamantes-De-Imitaci-n-Estilo-Hip-Hop-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/27/2016024858525306880/Para-Cadena-De-Caja-Unisexo-En-Acero-Inoxidable-304-Con-Patr-n-De-F-tbol-Y-Diamantes-De-Imitaci-n-Estilo-Hip-Hop-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 332,
    name: "NH9 - Cadena cámara",
    price: 155,
    category: "caballero",
    material: "acero-304",
    description:
      "Collar Largo De Acero Inoxidable Para Hombres Con Colgante, Cadena De Suéter, Chapado Al Vacío Geométrico",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/13/2010966429700067328/Collar-Largo-De-Acero-Inoxidable-Para-Hombres-Con-Colgante-Cadena-De-Su-ter-Chapado-Al-Vac-o-Geom-trico.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/13/2010966442782101504/Collar-Largo-De-Acero-Inoxidable-Para-Hombres-Con-Colgante-Cadena-De-Su-ter-Chapado-Al-Vac-o-Geom-trico-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/13/2010966446833799168/Collar-Largo-De-Acero-Inoxidable-Para-Hombres-Con-Colgante-Cadena-De-Su-ter-Chapado-Al-Vac-o-Geom-trico-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/13/2010966450596089856/Collar-Largo-De-Acero-Inoxidable-Para-Hombres-Con-Colgante-Cadena-De-Su-ter-Chapado-Al-Vac-o-Geom-trico-3.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 333,
    name: "NH10 - Cadena con inicial",
    price: 95,
    category: "caballero",
    material: "acero-304",
    description:
      "Básico Estilo Simple Ropa De Calle Letra Grabado Láser Personalizado Acero Inoxidable 304 Pulido Enchapado Mujeres Collar Colgante Collares Con Colgante Para Hombre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/12/1834117914702254080/B-sico-Estilo-Simple-Ropa-De-Calle-Letra-Grabado-L-ser-Personalizado-Acero-Inoxidable-304-Pulido-Enchapado-Mujeres-Collar-Colgante-Collares-Con-Colgante-Para-Hombre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/12/1834121801274363904/B-sico-Estilo-Simple-Ropa-De-Calle-Letra-Grabado-L-ser-Personalizado-Acero-Inoxidable-304-Pulido-Enchapado-Mujeres-Collar-Colgante-Collares-Con-Colgante-Para-Hombre-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/12/1834121762686767104/NH39771801.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/12/1834119795688214528/B-sico-Estilo-Simple-Ropa-De-Calle-Letra-Grabado-L-ser-Personalizado-Acero-Inoxidable-304-Pulido-Enchapado-Mujeres-Collar-Colgante-Collares-Con-Colgante-Para-Hombre-4.jpg",
    ],
    colors: ["Negro", "Plateado"],
    sizes: [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
    ],
    trending: false,
    active: true,
  },

  {
    id: 334,
    name: "NH11 - Cadena deporte",
    price: 135,
    category: "caballero",
    material: "acero-304",
    description:
      "Estilo Preppy Vacaciones Deportes Geométrico Acero Inoxidable 304 Unisexo",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/10/23/1849003589729652736/Estilo-Preppy-Vacaciones-Deportes-Geom-trico-Acero-Inoxidable-304-Unisexo.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2024/10/23/1849004486887084032/Estilo-Preppy-Vacaciones-Deportes-Geom-trico-Acero-Inoxidable-304-Unisexo-display-picture-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/25/1816286568332267520/Estilo-Preppy-Vacaciones-Deportes-Geom-trico-Acero-Inoxidable-304-Unisexo-4.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 335,
    name: "NH12 - Cadena nota musical",
    price: 115,
    category: "caballero",
    material: "acero-304",
    description:
      "Acero Inoxidable Chapados en oro de 18k Moda Sin Incrustaciones",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2021/11/11/1458650837554434048/Acero-Inoxidable-Chapados-en-oro-de-18k-Moda-Sin-Incrustaciones-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2021/11/11/1458650814468984832/Acero-Inoxidable-Chapados-en-oro-de-18k-Moda-Sin-Incrustaciones.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2021/11/11/1458650822157144064/Acero-Inoxidable-Chapados-en-oro-de-18k-Moda-Sin-Incrustaciones-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2021/11/11/1458650846253420544/Acero-Inoxidable-Chapados-en-oro-de-18k-Moda-Sin-Incrustaciones-4.jpg",
    ],
    colors: ["Plateado", "Dorado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 336,
    name: "NH13 - Cadena guitarra",
    price: 85,
    category: "caballero",
    material: "acero-304",
    description:
      "Acero Inoxidable Chapados en oro de 18k Moda Sin Incrustaciones",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/16/1626122752861802496/Acero-Inoxidable-304-Moda-Enchapado-Guitarra-Collar-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/16/1626122754313031680/NH31899680.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/2/16/1626122723753332736/NH31899682.jpg",
    ],
    colors: ["Plateado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 337,
    name: "NH14 - Pulsera de cuero",
    price: 65,
    category: "caballero",
    material: "acero-304",
    description:
      "Diseño Original Geométrico Acero Inoxidable 304 Cuero Sintético Enchapado Hombres Pulsera Pulseras De Cuero Y Cordón Para Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/7/20/1681837194479800320/Dise-o-Original-Geom-trico-Acero-Inoxidable-304-Cuero-Sint-tico-Enchapado-Hombres-Pulsera-Pulseras-De-Cuero-Y-Cord-n-Para-Hombres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/7/20/1681837163194486784/Dise-o-Original-Geom-trico-Acero-Inoxidable-304-Cuero-Sint-tico-Enchapado-Hombres-Pulsera-Pulseras-De-Cuero-Y-Cord-n-Para-Hombres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/7/20/1681837223114313728/Dise-o-Original-Geom-trico-Acero-Inoxidable-304-Cuero-Sint-tico-Enchapado-Hombres-Pulsera-Pulseras-De-Cuero-Y-Cord-n-Para-Hombres-3.jpg",
    ],
    colors: ["Plateado", "Negro", "Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 338,
    name: "NH15 - Pulsera caballero",
    price: 45,
    category: "caballero",
    material: "acero-304",
    description:
      "Estilo Simple Geométrico Acero Inoxidable 304 Chapados en oro de 18k Sin Incrustaciones Pulseras De Acero Inoxidable ",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/20/1902611016966082560/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapados-en-oro-de-18k-Sin-Incrustaciones-Pulseras-De-Acero-Inoxidable-Al-Mayoreo.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2020/8/29/1299589677384339456/NHHF977165-Small-steel-color.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2020/8/29/1299589688931258368/NHHF977166-Small-gold.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/4/26/1783753123425292288/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapados-en-oro-de-18k-Sin-Incrustaciones-Pulseras-De-Acero-Inoxidable-Al-Mayoreo-3.jpg",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 339,
    name: "NH16 - Cadena caballero",
    price: 60,
    category: "caballero",
    material: "acero-304",
    description:
      "Hip Hop Retro Color Sólido Acero Titanio Cadena Hombres Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/14/1713117087079206912/Hip-Hop-Retro-Color-S-lido-Acero-Titanio-Cadena-Hombres-Collar.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/14/1713117078971617280/Hip-Hop-Retro-Color-S-lido-Acero-Titanio-Cadena-Hombres-Collar-1.jpg",
    ],
    colors: ["Plateado"],
    sizes: ["9.5mm", "8mm", "7mm", "6mm"],
    trending: false,
    active: true,
  },

  {
    id: 340,
    name: "NH17 - Cadena fútbol",
    price: 50,
    category: "caballero",
    material: "acero-304",
    description:
      "Para Collar En Color Plata, Elegante Y Versátil Para Cualquier Ocasión",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014518193376333824/Para-Collar-En-Color-Plata-Elegante-Y-Vers-til-Para-Cualquier-Ocasi-n.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014518237684961280/Para-Collar-En-Color-Plata-Elegante-Y-Vers-til-Para-Cualquier-Ocasi-n-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2026/1/23/2014517984541937664/Para-Collar-En-Color-Plata-Elegante-Y-Vers-til-Para-Cualquier-Ocasi-n-4.jpg",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 341,
    name: "NH18 - Cadena rectángulo",
    price: 45,
    category: "caballero",
    material: "acero-304",
    description:
      "Rectángulo Acero Inoxidable 304 Hombres Collar Colgante Collares Con Colgante Para Hombre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/18/1813826506405842944/Estilo-Simple-Geom-trico-Grabado-L-ser-Personalizado-Rect-ngulo-Acero-Inoxidable-304-Hombres-Collar-Colgante-Collares-Con-Colgante-Para-Hombre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/18/1813820956397932544/NH37724202.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/18/1813820958235037696/NH37724204.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/18/1813820983493136384/NH37724203.jpg",
    ],
    colors: ["Plateado", "Dorado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 342,
    name: "NH19 - Cadena guitarra",
    price: 40,
    category: "caballero",
    material: "acero-304",
    description:
      "Collar De Estilo Callejero Trendy Con Pendentivo De Guitarra Hip Hop De Acero Titánico Para Fiesta Cadena De Suéter Unisex Patrón Geométrico",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/28/1972133855326507008/Collar-De-Estilo-Callejero-Trendy-Con-Pendentivo-De-Guitarra-Hip-Hop-De-Acero-Tit-nico-Para-Fiesta-Cadena-De-Su-ter-Unisex-Patr-n-Geom-trico.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/9/28/1972134461323743232/Collar-De-Estilo-Callejero-Trendy-Con-Pendentivo-De-Guitarra-Hip-Hop-De-Acero-Tit-nico-Para-Fiesta-Cadena-De-Su-ter-Unisex-Patr-n-Geom-trico-display-picture-5.jpg",
    ],
    colors: [
      "Plateado con dorado",
      "Plateado con rojo",
      "Rojo",
      "Plateado",
      "Negro",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 343,
    name: "NH20 - Cadena estilo simple hombre",
    price: 50,
    category: "caballero",
    material: "acero-304",
    description:
      "Estilo Simple Geométrico Acero Inoxidable 304 Enchapado Unisexo Collar Colgante Collares Con Colgante Para Hombre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/4/1831198434133151744/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Enchapado-Unisexo-Collar-Colgante-Collares-Con-Colgante-Para-Hombre-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/15/1879461572749955072/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Enchapado-Unisexo-Collar-Colgante-Collares-Con-Colgante-Para-Hombre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/9/4/1831198423093743616/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Enchapado-Unisexo-Collar-Colgante-Collares-Con-Colgante-Para-Hombre-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/15/1879461573572038656/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Enchapado-Unisexo-Collar-Colgante-Collares-Con-Colgante-Para-Hombre-3.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN01NYvPZw1xvngzmzJpt_!!2208907706506-0-cib.jpg",
    ],
    colors: ["Plateado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 344,
    name: "NH21 - Cadena número 7",
    price: 115,
    category: "caballero",
    material: "acero-304",
    description:
      "Collar De Moda Hip Hop Platinado En Oro Con Diamantes Insertados Y Número 7 Accesorio De Joyería Trendy En Acero Inoxidable",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/23/1981268967834128384/Collar-De-Moda-Hip-Hop-Platinado-En-Oro-Con-Diamantes-Insertados-Y-N-mero-7-Accesorio-De-Joyer-a-Trendy-En-Acero-Inoxidable.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/5/22/1793157774528614400/Collar-De-Moda-Hip-Hop-Platinado-En-Oro-Con-Diamantes-Insertados-Y-N-mero-7-Accesorio-De-Joyer-a-Trendy-En-Acero-Inoxidable-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/23/1981269096158859264/Collar-De-Moda-Hip-Hop-Platinado-En-Oro-Con-Diamantes-Insertados-Y-N-mero-7-Accesorio-De-Joyer-a-Trendy-En-Acero-Inoxidable-3.jpg",
      "https://img.nihaojewelry.com/filters:format(webp)/product/2025/10/23/1981269121865748480/Collar-De-Moda-Hip-Hop-Platinado-En-Oro-Con-Diamantes-Insertados-Y-N-mero-7-Accesorio-De-Joyer-a-Trendy-En-Acero-Inoxidable-display-picture-1.jpg",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 345,
    name: "NH22 - Pulsera cadena",
    price: 35,
    category: "caballero",
    material: "acero-304",
    description:
      "Moda Geométrico Acero Titanio Enchapado Chapado En Oro De 18 Quilates. Unisexo Pulsera",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/1/31/1620382825192755200/Moda-Geom-trico-Acero-Titanio-Enchapado-Chapado-En-Oro-De-18-Quilates-Unisexo-Pulsera.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/8/29/1696441094990073856/NH34231542.jpg",
    ],
    colors: ["Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 346,
    name: "NH23 - Cadena estilo simple",
    price: 85,
    category: "caballero",
    material: "acero-304",
    description:
      "Acero Inoxidable 304 Metal Mixto Enchapado Hombres Collares Con Colgante Para Hombre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/1/18/1880435517506588672/Estilo-Simple-Grabado-L-ser-Personalizado-Etiquetas-De-Perro-Acero-Inoxidable-304-Metal-Mixto-Enchapado-Hombres-Collares-Con-Colgante-Para-Hombre.jpg",
      "https://cbu01.alicdn.com/img/ibank/O1CN01RqVyMo1xPHgzTsTmG_!!2217834716435-0-cib.jpg",
    ],
    colors: [
      "Dorado",
      "Dorado con plateado",
      "Plateado",
      "Plateado con negro",
      "Dorado con negro",
      "Negro",
    ],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 347,
    name: "NH24 - Anillos caballero",
    price: 25,
    category: "caballero",
    material: "acero-304",
    description:
      "Punk Estilo Simple Geométrico Acero Inoxidable 304 Enchapado Unisexo Anillos Anillos De Banda Para Hombre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/25/1894319932255113216/Punk-Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Enchapado-Unisexo-Anillos-Anillos-De-Banda-Para-Hombre.jpg",
    ],
    colors: [
      "Dorado grueso",
      "Dorado mediano",
      "Dorado delgado",
      "Plateado grueso",
      "Plateado mediano",
      "Plateado delgado",
      "Negro grueso",
      "Negro mediano",
      "Negro delgado",
    ],
    sizes: ["#7", "#8", "#9", "#10", "#11"],
    trending: false,
    active: true,
  },

  {
    id: 348,
    name: "NH25 - Pulseras de cuero con piedras",
    price: 155,
    category: "caballero",
    material: "acero-316",
    description:
      "Mujeres Pareja Adultos Punk Bohemio Estilo Simple Cadena De Cuerda Torcida Cruzar Acero Inoxidable 316 Cuerda De Cuero Piedra Roca Recubrimiento PVD Chapado En Negro Pulsera Pulsera Brazalete",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/9/1965286730869379072/Mujeres-Pareja-Adultos-Punk-Bohemio-Estilo-Simple-Cadena-De-Cuerda-Torcida-Cruzar-Acero-Inoxidable-316-Cuerda-De-Cuero-Piedra-Roca-Recubrimiento-PVD-Chapado-En-Negro-Pulsera-Pulsera-Brazalete-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/9/1965286728197607424/Mujeres-Pareja-Adultos-Punk-Bohemio-Estilo-Simple-Cadena-De-Cuerda-Torcida-Cruzar-Acero-Inoxidable-316-Cuerda-De-Cuero-Piedra-Roca-Recubrimiento-PVD-Chapado-En-Negro-Pulsera-Pulsera-Brazalete-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/9/1965286733423710208/Mujeres-Pareja-Adultos-Punk-Bohemio-Estilo-Simple-Cadena-De-Cuerda-Torcida-Cruzar-Acero-Inoxidable-316-Cuerda-De-Cuero-Piedra-Roca-Recubrimiento-PVD-Chapado-En-Negro-Pulsera-Pulsera-Brazalete-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/9/1965286733373378560/Mujeres-Pareja-Adultos-Punk-Bohemio-Estilo-Simple-Cadena-De-Cuerda-Torcida-Cruzar-Acero-Inoxidable-316-Cuerda-De-Cuero-Piedra-Roca-Recubrimiento-PVD-Chapado-En-Negro-Pulsera-Pulsera-Brazalete-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/9/1965286731339141120/Mujeres-Pareja-Adultos-Punk-Bohemio-Estilo-Simple-Cadena-De-Cuerda-Torcida-Cruzar-Acero-Inoxidable-316-Cuerda-De-Cuero-Piedra-Roca-Recubrimiento-PVD-Chapado-En-Negro-Pulsera-Pulsera-Brazalete-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/9/1965286731360112640/Mujeres-Pareja-Adultos-Punk-Bohemio-Estilo-Simple-Cadena-De-Cuerda-Torcida-Cruzar-Acero-Inoxidable-316-Cuerda-De-Cuero-Piedra-Roca-Recubrimiento-PVD-Chapado-En-Negro-Pulsera-Pulsera-Brazalete-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/9/1965286733268520960/Mujeres-Pareja-Adultos-Punk-Bohemio-Estilo-Simple-Cadena-De-Cuerda-Torcida-Cruzar-Acero-Inoxidable-316-Cuerda-De-Cuero-Piedra-Roca-Recubrimiento-PVD-Chapado-En-Negro-Pulsera-Pulsera-Brazalete-9999.jpg",
    ],
    colors: [
      "Cruz café",
      "Cruz negra",
      "Cruz plata",
      "Cruz marmoleada",
      "Cruz blanca",
      "Cruz celeste",
      "Cruz azul",
    ],
    sizes: ["19cm", "21cm", "23cm"],
    trending: false,
    active: true,
  },

  {
    id: 349,
    name: "NH26 - Pulseras de cuerda",
    price: 110,
    category: "caballero",
    material: "acero-316",
    description:
      "Hombres Hip Hop Retro Cadena De Cuerda Ronda Acero Inoxidable 316 Cuero Sintético Magnético Trenza Revestimiento Al Vacío Brazalete",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/8/1722182188167991296/Hombres-Hip-Hop-Retro-Cadena-De-Cuerda-Ronda-Acero-Inoxidable-316-Cuero-Sint-tico-Magn-tico-Trenza-Revestimiento-Al-Vac-o-Brazalete.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/8/1722177921172508672/Hombres-Hip-Hop-Retro-Cadena-De-Cuerda-Ronda-Acero-Inoxidable-316-Cuero-Sint-tico-Magn-tico-Trenza-Revestimiento-Al-Vac-o-Brazalete-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/8/1722178820997517312/Hombres-Hip-Hop-Retro-Cadena-De-Cuerda-Ronda-Acero-Inoxidable-316-Cuero-Sint-tico-Magn-tico-Trenza-Revestimiento-Al-Vac-o-Brazalete-1.jpg",
    ],
    colors: [
      "Azul con dorado",
      "Café con plata",
      "Negro con plata y dorado",
      "Negro con plata y negro",
      "Negro con dorado y negro",
    ],
    sizes: ["19cm", "21cm", "23cm"],
    trending: false,
    active: true,
  },

  {
    id: 350,
    name: "NH27 - Cadena cruz",
    price: 155,
    category: "caballero",
    material: "acero-316",
    description:
      "Collar De Acero Inoxidable Con Cruz Tridimensional Superficie Lisa Joyería De Moda Diseño Geométrico Patrón De Fe",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/10/31/1984156713217036288/Collar-De-Acero-Inoxidable-Con-Cruz-Tridimensional-Superficie-Lisa-Joyer-a-De-Moda-Dise-o-Geom-trico-Patr-n-De-Fe-3.jpg",
    ],
    colors: ["Azul", "Plata", "Dorado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 351,
    name: "NH28 - Cadena ejercicio hombre",
    price: 155,
    category: "caballero",
    material: "acero-316",
    description:
      "Colección De Colgantes De Acero Inoxidable Con Mancuernas De Puño De Moda A La Moda Retro Transfronteriza En La Calle En Stock Presente Marca De Moda De Fitness",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/15/1857373281217286144/NH41077448.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/15/1857373341049032704/NH41077449.jpg",
    ],
    colors: ["Puño", "Mancuerna"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 352,
    name: "NH29 - Pulsera estilo simple",
    price: 150,
    category: "caballero",
    material: "acero-316",
    description:
      "Hombres Estilo Simple Estilo Clásico Geométrico Acero Inoxidable 304 Acero Inoxidable 316 Cuero Sintético Recubrimiento PVD Pulsera",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/10/1722853559931899904/Hombres-Estilo-Simple-Estilo-Cl-sico-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuero-Sint-tico-Recubrimiento-PVD-Pulsera-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/10/1722853557406928896/Hombres-Estilo-Simple-Estilo-Cl-sico-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuero-Sint-tico-Recubrimiento-PVD-Pulsera-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/10/1722853557411123200/Hombres-Estilo-Simple-Estilo-Cl-sico-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuero-Sint-tico-Recubrimiento-PVD-Pulsera-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/10/1722853557406928897/Hombres-Estilo-Simple-Estilo-Cl-sico-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuero-Sint-tico-Recubrimiento-PVD-Pulsera-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/11/10/1722853557415317505/Hombres-Estilo-Simple-Estilo-Cl-sico-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuero-Sint-tico-Recubrimiento-PVD-Pulsera-9999.jpg",
    ],
    colors: ["Dorado", "Negro", "Dorado y negro", "Plata", "Blanco y negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 353,
    name: "NH30 - Pulsera estilo moderno",
    price: 150,
    category: "caballero",
    material: "acero-316",
    description:
      "Hombres Estilo Moderno Viajar Diariamente Geométrico Acero Inoxidable 304 Acero Inoxidable 316 Cuerda De Cuero Recubrimiento PVD Pulsera",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/6/1809502422104674304/Hombres-Estilo-Moderno-Viajar-Diariamente-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuerda-De-Cuero-Recubrimiento-PVD-Pulsera-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/6/1809502373903732736/Hombres-Estilo-Moderno-Viajar-Diariamente-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuerda-De-Cuero-Recubrimiento-PVD-Pulsera-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/6/1809502380014833664/Hombres-Estilo-Moderno-Viajar-Diariamente-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuerda-De-Cuero-Recubrimiento-PVD-Pulsera-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/6/1809502387958845440/Hombres-Estilo-Moderno-Viajar-Diariamente-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuerda-De-Cuero-Recubrimiento-PVD-Pulsera-9999.jpg",
    ],
    colors: ["Café", "Negro", "Plata", "Rojo"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 354,
    name: "NH31 - Cadena hombres",
    price: 95,
    category: "caballero",
    material: "acero-316",
    description:
      "Hip Hop Ropa De Calle Acero Inoxidable 316 Geométrico Cadena Portacables Collares De Colgante Para Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/19/1902192117359448064/Hip-Hop-Ropa-De-Calle-Acero-Inoxidable-316-Geom-trico-Cadena-Portacables-Collares-De-Colgante-Para-Hombres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/19/1902192119641149440/Hip-Hop-Ropa-De-Calle-Acero-Inoxidable-316-Geom-trico-Cadena-Portacables-Collares-De-Colgante-Para-Hombres-2.jpg",
    ],
    colors: ["Plata con negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 355,
    name: "NH32 - Cadena cuadrado",
    price: 85,
    category: "caballero",
    material: "acero-316",
    description:
      "Hip Hop Cuadrado Acero Inoxidable Chapados En Oro De 18K Rodio Plateado Hombres Collares Con Colgante Para Hombre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/8/8/1688745483494887424/NH33889406.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/8/8/1688745469502689280/Hip-Hop-Cuadrado-Acero-Inoxidable-Chapados-En-Oro-De-18K-Rodio-Plateado-Hombres-Collares-Con-Colgante-Para-Hombre-3.jpg",
    ],
    colors: ["Plata con negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 356,
    name: "NH33 - Anillo hombre",
    price: 180,
    category: "caballero",
    material: "acero-316",
    description:
      "Anillo Para Hombres De Acero Inoxidable 316 Con Patrón De Letra, Electrochapado Y Circonita, Diseño Asimétrico",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808771999569416192/Anillo-Para-Hombres-De-Acero-Inoxidable-316-Con-Patr-n-De-Letra-Electrochapado-Y-Circonita-Dise-o-Asim-trico.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808771999393255424/Anillo-Para-Hombres-De-Acero-Inoxidable-316-Con-Patr-n-De-Letra-Electrochapado-Y-Circonita-Dise-o-Asim-trico-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/7/4/1808771999024156672/Anillo-Para-Hombres-De-Acero-Inoxidable-316-Con-Patr-n-De-Letra-Electrochapado-Y-Circonita-Dise-o-Asim-trico-3.jpg",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: ["#7", "#8", "#9", "#10", "#11", "#12", "#13"],
    trending: false,
    active: true,
  },

  {
    id: 357,
    name: "NH34 - Anillo hombre",
    price: 115,
    category: "caballero",
    material: "acero-316",
    description:
      "Hip Hop Ropa De Calle Acero Inoxidable 316 Corona Anillos De Sello Para Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/30/1773988620043161600/Hip-Hop-Ropa-De-Calle-Acero-Inoxidable-316-Corona-Anillos-De-Sello-Para-Hombres-8.jpg",
    ],
    colors: ["Plateado"],
    sizes: [
      "#4",
      "#5",
      "#6",
      "#7",
      "#8",
      "#9",
      "#10",
      "#11",
      "#12",
      "#13",
      "#14",
      "#15",
    ],
    trending: false,
    active: true,
  },

  {
    id: 358,
    name: "NH35 - Anillo hombres delgado",
    price: 130,
    category: "caballero",
    material: "acero-316",
    description:
      "Hip Hop Ropa De Calle Acero Inoxidable 316 Geométrico Anillos De Sello Para Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/30/1773999826351034368/Hip-Hop-Ropa-De-Calle-Acero-Inoxidable-316-Geom-trico-Anillos-De-Sello-Para-Hombres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/30/1773999828725010432/Hip-Hop-Ropa-De-Calle-Acero-Inoxidable-316-Geom-trico-Anillos-De-Sello-Para-Hombres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/3/30/1773999826376200192/Hip-Hop-Ropa-De-Calle-Acero-Inoxidable-316-Geom-trico-Anillos-De-Sello-Para-Hombres-2.jpg",
      "",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: ["#5", "#6", "#8", "#9", "#10", "#11", "#12", "#13"],
    trending: false,
    active: true,
  },

  {
    id: 359,
    name: "NH36 - Anillo megro",
    price: 30,
    category: "caballero",
    material: "acero-316",
    description:
      "Hip Hop Ropa De Calle Acero Inoxidable 316 Geométrico Anillos De Sello Para Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/3/13/1899992910796034048/NH42913164.jpg",
    ],
    colors: ["Negro"],
    sizes: ["#5", "#6", "#7", "#8", "#9", "#11", "#12"],
    trending: false,
    active: true,
  },

  {
    id: 360,
    name: "NH37 - Cadena simple",
    price: 110,
    category: "caballero",
    material: "acero-304",
    description:
      "Estilo Simple Geométrico Acero Inoxidable Chapados en oro de 18k Pulsera Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/14/1713134935537225728/Joyer-a-Al-Por-Mayor-Estilo-Simple-Geom-trico-Acero-Inoxidable-Chapados-en-oro-de-18k-Pulsera-Collar.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/16/1713762872783409152/NH34684471.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/16/1713762975560634368/NH34684472.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 361,
    name: "NH38 - Pulsera simple",
    price: 75,
    category: "caballero",
    material: "acero-304",
    description:
      "Estilo Simple Geométrico Acero Inoxidable Chapados en oro de 18k Pulsera Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/14/1713134935537225728/Joyer-a-Al-Por-Mayor-Estilo-Simple-Geom-trico-Acero-Inoxidable-Chapados-en-oro-de-18k-Pulsera-Collar.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/16/1713762637935939584/NH34684469.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2023/10/16/1713762743137472512/NH34684470.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 362,
    name: "NH39 - Cadena araña",
    price: 50,
    category: "caballero",
    material: "acero-304",
    description: "Casual Estilo Clásico Araña Acero Inoxidable Enchapado",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/19/1770043508397449216/Casual-Estilo-Cl-sico-Ara-a-Acero-Inoxidable-Enchapado-V-spera-De-Todos-Los-Santos-Unisexo-Collar-Colgante.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/19/1770043150514266112/Casual-Estilo-Cl-sico-Ara-a-Acero-Inoxidable-Enchapado-V-spera-De-Todos-Los-Santos-Unisexo-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/19/1770043697141129216/Casual-Estilo-Cl-sico-Ara-a-Acero-Inoxidable-Enchapado-V-spera-De-Todos-Los-Santos-Unisexo-Collar-Colgante-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/infringement/2024/3/19/1770043237520908288/NH34280811.jpg",
    ],
    colors: ["Dorado", "Plateado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 363,
    name: "NH40 - Cadena moto",
    price: 150,
    category: "caballero",
    material: "acero-304",
    description:
      "Casual Hip Hop Punk Motocicleta Cráneo Acero Inoxidable 304 Hombres Collares Con Colgante Para Hombre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/30/1873613830081351680/Casual-Hip-Hop-Punk-Motocicleta-Cr-neo-Acero-Inoxidable-304-Hombres-Collares-Con-Colgante-Para-Hombre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/30/1873614115986083840/Casual-Hip-Hop-Punk-Motocicleta-Cr-neo-Acero-Inoxidable-304-Hombres-Collares-Con-Colgante-Para-Hombre-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/30/1873613822783262720/Casual-Hip-Hop-Punk-Motocicleta-Cr-neo-Acero-Inoxidable-304-Hombres-Collares-Con-Colgante-Para-Hombre-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/30/1873613831356420096/Casual-Hip-Hop-Punk-Motocicleta-Cr-neo-Acero-Inoxidable-304-Hombres-Collares-Con-Colgante-Para-Hombre-4.jpg",
    ],
    colors: ["Dorado", "Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 364,
    name: "NH41 - Cadena pesas",
    price: 80,
    category: "caballero",
    material: "acero-304",
    description:
      "Hombres Hip Hop Rock Cadena De Eslabones Cubanos Cadena De Eslabones Cubanos Barra Con Pesas Acero Inoxidable 304 Recubrimiento PVD Chapado En Oro Auténtico De 18 Quilates Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/2/1863394994610638848/Hombres-Hip-Hop-Rock-Cadena-De-Eslabones-Cubanos-Cadena-De-Eslabones-Cubanos-Barra-Con-Pesas-Acero-Inoxidable-304-Recubrimiento-PVD-Chapado-En-Oro-Aut-ntico-De-18-Quilates-Collar-Colgante-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/12/2/1863401478421614592/NH41376503.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 365,
    name: "NH42 - Cadena simple",
    price: 120,
    category: "caballero",
    material: "acero-316",
    description:
      "Básico Estilo Simple Acero Inoxidable 316 Color Sólido Collares De Colgante Para Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/7/1887774498246234112/B-sico-Estilo-Simple-Acero-Inoxidable-316-Color-S-lido-Collares-De-Colgante-Para-Hombres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/7/1887774497512230912/B-sico-Estilo-Simple-Acero-Inoxidable-316-Color-S-lido-Collares-De-Colgante-Para-Hombres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/2/7/1887774497822609408/B-sico-Estilo-Simple-Acero-Inoxidable-316-Color-S-lido-Collares-De-Colgante-Para-Hombres-3.jpg",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 366,
    name: "NH43 - Cadena estilo simple",
    price: 50,
    category: "caballero",
    material: "acero-304",
    description:
      "Estilo Simple Geométrico Acero Inoxidable 304 Chapados En Oro De 18k Unisexo Collar",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/7/1854348695768797184/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapados-En-Oro-De-18k-Unisexo-Collar-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/7/1854340038146527232/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapados-En-Oro-De-18k-Unisexo-Collar-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/7/1854340137488617472/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapados-En-Oro-De-18k-Unisexo-Collar-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/11/7/1854340201464336384/Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapados-En-Oro-De-18k-Unisexo-Collar-9999.jpg",
    ],
    colors: ["Plateado", "Dorado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 367,
    name: "NH44 - Pulsera marcuerna",
    price: 40,
    category: "caballero",
    material: "acero-304",
    description:
      "Pulsera De Mancuerna De Acero De Titanio Que No Se Decolora, Moda Masculina, Piedra Volcánica, Accesorios Multifuncionales De Tendencia, Patrón Geométrico, Material Mixto",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/15/1967427720510050304/Pulsera-De-Mancuerna-De-Acero-De-Titanio-Que-No-Se-Decolora-Moda-Masculina-Piedra-Volc-nica-Accesorios-Multifuncionales-De-Tendencia-Patr-n-Geom-trico-Material-Mixto.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/15/1967427824298102784/Pulsera-De-Mancuerna-De-Acero-De-Titanio-Que-No-Se-Decolora-Moda-Masculina-Piedra-Volc-nica-Accesorios-Multifuncionales-De-Tendencia-Patr-n-Geom-trico-Material-Mixto-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/9/15/1967426953883553792/Pulsera-De-Mancuerna-De-Acero-De-Titanio-Que-No-Se-Decolora-Moda-Masculina-Piedra-Volc-nica-Accesorios-Multifuncionales-De-Tendencia-Patr-n-Geom-trico-Material-Mixto-4.jpg",
    ],
    colors: ["Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 368,
    name: "NH45 - Pulsera hombres",
    price: 85,
    category: "caballero",
    material: "acero-304",
    description:
      "Estilo Vintage Estilo Simple Geométrico Acero Inoxidable 304 Chapado De Larga Duración. Hombres Pulsera Pulseras De Cadena Para Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/2/1819262621912797184/Estilo-Vintage-Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapado-De-Larga-Duraci-n-Hombres-Pulsera-Pulseras-De-Cadena-Para-Hombres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/2/1819262620398653440/Estilo-Vintage-Estilo-Simple-Geom-trico-Acero-Inoxidable-304-Chapado-De-Larga-Duraci-n-Hombres-Pulsera-Pulseras-De-Cadena-Para-Hombres-5.jpg",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: ["7mm", "9mm", "11mm"],
    trending: false,
    active: true,
  },

  {
    id: 369,
    name: "NH46 - Pulsera estilo simple",
    price: 70,
    category: "caballero",
    material: "acero-304",
    description:
      "Estilo Simple Estilo Clásico Viajar Diariamente Forma De C Acero Inoxidable 304 Hombres Brazalete Pulseras De Cadena Para Hombres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/7/1821032790150483968/Estilo-Simple-Estilo-Cl-sico-Viajar-Diariamente-Forma-De-C-Acero-Inoxidable-304-Hombres-Brazalete-Pulseras-De-Cadena-Para-Hombres.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/7/1821032747171450880/Estilo-Simple-Estilo-Cl-sico-Viajar-Diariamente-Forma-De-C-Acero-Inoxidable-304-Hombres-Brazalete-Pulseras-De-Cadena-Para-Hombres-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/7/1821032746986901504/Estilo-Simple-Estilo-Cl-sico-Viajar-Diariamente-Forma-De-C-Acero-Inoxidable-304-Hombres-Brazalete-Pulseras-De-Cadena-Para-Hombres-2.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/25/1915693215349084160/Estilo-Simple-Estilo-Cl-sico-Viajar-Diariamente-Forma-De-C-Acero-Inoxidable-304-Hombres-Brazalete-Pulseras-De-Cadena-Para-Hombres-3.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2024/8/7/1821032746647162880/Estilo-Simple-Estilo-Cl-sico-Viajar-Diariamente-Forma-De-C-Acero-Inoxidable-304-Hombres-Brazalete-Pulseras-De-Cadena-Para-Hombres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/25/1915588478482124800/Estilo-Simple-Estilo-Cl-sico-Viajar-Diariamente-Forma-De-C-Acero-Inoxidable-304-Hombres-Brazalete-Pulseras-De-Cadena-Para-Hombres-5.jpg",
    ],
    colors: ["Plateado", "Dorado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 370,
    name: "NH47 - Collar o pulsera",
    price: 70,
    category: "caballero",
    material: "acero-304",
    description:
      "Collar De Cruz Geométrica De Acero Inoxidable 304 Chapado En Oro De 18K, Electrochapado Al Vacío (en Horno), Conjunto De Joyería Para Hombres Y Mujeres",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/29/2005447797725335552/Collar-De-Cruz-Geom-trica-De-Acero-Inoxidable-304-Chapado-En-Oro-De-18K-Electrochapado-Al-Vac-o-en-Horno-Conjunto-De-Joyer-a-Para-Hombres-Y-Mujeres-7.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/29/2005447797008109568/Collar-De-Cruz-Geom-trica-De-Acero-Inoxidable-304-Chapado-En-Oro-De-18K-Electrochapado-Al-Vac-o-en-Horno-Conjunto-De-Joyer-a-Para-Hombres-Y-Mujeres-4.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/29/2005447797003915264/Collar-De-Cruz-Geom-trica-De-Acero-Inoxidable-304-Chapado-En-Oro-De-18K-Electrochapado-Al-Vac-o-en-Horno-Conjunto-De-Joyer-a-Para-Hombres-Y-Mujeres-5.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/29/2005447454413164544/NH49840861.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/29/2005447462466228224/NH49840862.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/29/2005447484515684352/NH49840864.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/29/2005447470540263424/NH49840863.jpg",
    ],
    colors: ["Plateado", "Dorado"],
    sizes: ["Pulsera", "Cadena"],
    trending: false,
    active: true,
  },

  {
    id: 371,
    name: "NH48 - Pulsera",
    price: 110,
    category: "caballero",
    material: "acero-304",
    description:
      "Pulsera De Acero Inoxidable 304, Accesorios De Joyería Para Hombres, Empalme De Acero De Titanio",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/28/2005096514065666048/Pulsera-De-Acero-Inoxidable-304-Accesorios-De-Joyer-a-Para-Hombres-Empalme-De-Acero-De-Titanio-1.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/12/28/2005096888797368320/NH49834657.jpg",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 372,
    name: "NH49 - Pulsera cuero",
    price: 145,
    category: "caballero",
    material: "acero-316",
    description:
      "Hombres Punk Estilo Simple Estilo Clásico Cuerda Geométrico Acero Inoxidable 304 Acero Inoxidable 316 Cuerda De Cuero Recubrimiento PVD Pulsera",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/3/1929753313402818560/Hombres-Punk-Estilo-Simple-Estilo-Cl-sico-Cuerda-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuerda-De-Cuero-Recubrimiento-PVD-Pulsera-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/3/1929753312857559040/Hombres-Punk-Estilo-Simple-Estilo-Cl-sico-Cuerda-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuerda-De-Cuero-Recubrimiento-PVD-Pulsera-9999.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/6/3/1929753312836587520/Hombres-Punk-Estilo-Simple-Estilo-Cl-sico-Cuerda-Geom-trico-Acero-Inoxidable-304-Acero-Inoxidable-316-Cuerda-De-Cuero-Recubrimiento-PVD-Pulsera-9999.jpg",
    ],
    colors: ["Dorado", "Plateado", "Negro"],
    sizes: null,
    trending: false,
    active: true,
  },

  {
    id: 373,
    name: "NH50 - Pulsera cuero",
    price: 30,
    category: "caballero",
    material: "acero-304",
    description:
      "Hip Hop Color Sólido Acero Inoxidable 304 Hombres Collar De Cadena Collares De Cadena Para Hombre",
    images: [
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/12/1910982072902750208/Hip-Hop-Color-S-lido-Acero-Inoxidable-304-Hombres-Collar-De-Cadena-Collares-De-Cadena-Para-Hombre.jpg",
      "https://img.nihaojewelry.com/fit-in/800x800/filters:format(webp)/product/2025/4/12/1910982130989666304/Hip-Hop-Color-S-lido-Acero-Inoxidable-304-Hombres-Collar-De-Cadena-Collares-De-Cadena-Para-Hombre-1.png",
    ],
    colors: ["Plateado"],
    sizes: null,
    trending: false,
    active: true,
  },
];

// ── Inicializar productos con persistencia ─────────────────
// Si ya hay productos guardados en localStorage, los usa.
// Si no, usa PRODUCTS_BASE como punto de partida.
let PRODUCTS = (() => {
  try {
    const saved = localStorage.getItem("noa_products");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Verificar que sea un array válido con productos
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Error cargando productos guardados:", e);
  }
  return JSON.parse(JSON.stringify(PRODUCTS_BASE));
})();
