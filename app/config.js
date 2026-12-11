// ─────────────────────────────────────────────────────────────
//  Todo lo que quieras cambiar está en este archivo.
// ─────────────────────────────────────────────────────────────

export const restaurante = {
  // Nombre del "restaurante" (provisional, cámbialo cuando decidas)
  nombre: "Maison Dulce",
  subtitulo: "Pastelería de autor",
  // Para usar un logo real: pon la imagen en /public (ej. /public/logo.png)
  // y escribe aquí "/logo.png". Si lo dejas en null se muestra el monograma.
  logo: null,
  monograma: "MD",
  ciudad: "Pasto · Desde 2026",
};

// Número de WhatsApp con indicativo de país (57 = Colombia), sin + ni espacios
export const whatsapp = {
  numero: "573122349074",
  mensaje: "¡Sí, quiero ser tu novia! 💛",
};

// Cada postre tiene un nombre corto y elegante, como en una carta de autor.
// Leídos en orden, los nombres forman el mensaje (campo "frase", que es como
// se escribe ese pedazo dentro de la oración completa).
// Fotos: Unsplash (licencia libre). Para usar fotos propias, guárdalas en
// /public/postres/ y cambia  imagen: "/postres/archivo.jpg".
const foto = (id) => `https://images.unsplash.com/photo-${id}?w=640&h=640&fit=crop&q=80&auto=format`;

export const secciones = [
  {
    titulo: "Para comenzar",
    postres: [
      {
        nombre: "Contigo",
        frase: "Contigo",
        plato: "Tarta de fresas",
        opciones: ["Con extra de chantilly", "Con fresas bañadas en chocolate"],
        descripcion: "Masa de mantequilla, crema pastelera de vainilla y fresas frescas del día.",
        precio: "16.000",
        imagen: foto("1503485838016-53579610c389"),
      },
      {
        nombre: "La vida",
        frase: "la vida",
        plato: "Volcán de chocolate",
        opciones: ["Tibio, con helado de vainilla", "Con frutos rojos y salsa de chocolate"],
        descripcion: "Corazón tibio de chocolate al 70 % con helado artesanal de vainilla.",
        precio: "19.000",
        imagen: foto("1673551490812-eaee2e9bf0ef"),
      },
      {
        nombre: "Sabe más dulce",
        frase: "sabe más dulce.",
        plato: "Tres leches",
        opciones: ["Con extra de arequipe", "Bien frío, con canela"],
        descripcion: "Bizcocho esponjoso bañado en tres leches, con frambuesas y arequipe.",
        precio: "15.000",
        imagen: foto("1673974798330-23e8f4c9ae05"),
      },
    ],
  },
  {
    titulo: "Especialidades de la casa",
    postres: [
      {
        nombre: "Eres la respuesta",
        frase: "Eres la respuesta",
        plato: "Tiramisú clásico",
        opciones: ["Con un shot extra de café", "Con doble capa de cacao"],
        descripcion: "Mascarpone, bizcotelas bañadas en café colombiano y cacao amargo.",
        precio: "18.000",
        imagen: foto("1571877227200-a0d98ea607e9"),
      },
      {
        nombre: "A mis oraciones",
        frase: "a mis oraciones,",
        plato: "Cheesecake de caramelo",
        opciones: ["Con extra de caramelo salado", "Con frutos rojos"],
        descripcion: "Queso crema horneado lentamente, base de galleta y caramelo salado.",
        precio: "17.000",
        imagen: foto("1708175313856-8573b2bf8a3a"),
      },
      {
        nombre: "Por eso hoy",
        frase: "por eso hoy",
        plato: "Crème brûlée",
        opciones: ["Con doble costra de caramelo", "Con frutos del bosque"],
        descripcion: "Crema de vainilla con costra de azúcar caramelizada al momento.",
        precio: "16.000",
        imagen: foto("1786229527541-a29d0a99fa38"),
      },
    ],
  },
  {
    titulo: "Para terminar",
    postres: [
      {
        nombre: "Quiero",
        frase: "quiero",
        plato: "Pavlova de frutos rojos",
        opciones: ["Con extra de chantilly", "Con más frutos rojos"],
        descripcion: "Merengue crujiente, crema chantilly, frutos rojos y hojas de menta.",
        precio: "18.000",
        imagen: foto("1634324040880-63dbf9a4e5ac"),
      },
      {
        nombre: "Preguntarte",
        frase: "preguntarte",
        plato: "Macarons de la casa",
        opciones: ["Caja de seis, para compartir", "Solo de frambuesa y rosa"],
        descripcion: "Seis macarons de frambuesa, pistacho, vainilla y rosa.",
        precio: "14.000",
        imagen: foto("1558326567-98ae2405596b"),
      },
      {
        nombre: "Algo especial",
        frase: "algo especial…",
        plato: "Dulce de chilacuán",
        opciones: ["Con quesillo, como en Pasto", "Bien frío, con su almíbar"],
        descripcion: "La receta de la casa: chilacuán nariñense cocido a fuego lento en almíbar de panela y canela.",
        precio: "15.000",
        // Foto: Crista Castellanos, CC BY-SA 4.0, Wikimedia Commons (crédito en el pie de la carta)
        imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Chilacuan_papayuela_dulce_colombia_crista_castellanos.jpg/960px-Chilacuan_papayuela_dulce_colombia_crista_castellanos.jpg",
        encuadre: { posicion: "50% 84%", zoom: 1.3 }, // muestra solo el plato del dulce
        destacado: true,
      },
    ],
  },
];

// ── Portada de la carta ──────────────────────────────────────
export const portada = {
  bienvenida: "Bienvenida",
  texto: "Una selección de postres hechos a mano, pensados para una noche especial.",
  temporada: "Temporada 2026",
  boton: "Conoce nuestros postres",
};

export const comoLoQuieres = {
  titulo: "¿Cómo lo quieres?",
  texto: "Excelente elección. Personaliza tu postre:",
  // Cada postre tiene sus dos opciones (campo "opciones" arriba);
  // esta se agrega siempre al final de todas:
  opcionSiempre: "Con una dosis extra de amor",
  volver: "← Mejor elijo otro postre",
  preparando: "El chef está preparando tu pedido…",
  // Mensaje antes del texto final
  listo: "Tu postre viene con una nota del chef. Léela con calma.",
};

export const final = {
  intro: "¿Leíste los nombres de los postres en orden? Esconden un mensaje para ti:",
  pregunta1: "¿Te gustaría que comencemos juntos un camino lleno de bendiciones?",
  cita: "…amiga mía, paloma mía, perfecta mía…",
  citaRef: "Cantares 5:2",
  pregunta2: "¿Quieres ser mi paloma?",
  preguntaFinal: "¿Quieres ser mi novia?",
};

// Encuadre opcional de la foto (para recortar fotos verticales)
export const estiloFoto = (p) =>
  p.encuadre
    ? { objectPosition: p.encuadre.posicion, transform: `scale(${p.encuadre.zoom || 1})`, transformOrigin: p.encuadre.posicion }
    : undefined;
