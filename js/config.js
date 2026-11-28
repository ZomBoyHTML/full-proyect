/* ==========================================================
   CONFIGURACIÓN DE LA MAQUETA
   Edita SOLO este archivo para cambiar los datos del sitio.
   Los textos largos de cada página están en los .html (busca
   los comentarios <!-- INDICACIÓN: ... -->).
========================================================== */
window.SITE = {
  /* Marca */
  nombre: "Tu Marca",                 // aparece en cabecera, animación de entrada y pie
  barra: ">> TEXTO DE LA BARRA SUPERIOR <<", // franja de color de arriba (enlaza a "pedir")

  /* Contacto */
  direccion: "Calle Lorem 123, Ciudad",
  telefono: "+00 0 0000 0000",
  whatsapp: "+00 0 0000 0000",        // se usa para el enlace wa.me
  correo: "contacto@tudominio.com",

  /* Enlaces */
  pedir: "#",                         // botón de pedidos / compra / reserva (URL completa)
  ruta: "",                           // enlace "Cómo llegar" (URL de Google Maps)
  mapa: "",                           // URL para incrustar el mapa (Google Maps > Compartir > Incorporar un mapa > copia el src del iframe)
  formulario: "",                     // correo suscripciones, ej: "https://formsubmit.co/ajax/tu@correo.com" (el primer envío pide activar el correo)
  redes: { facebook: "", instagram: "" },

  /* Horario (formato 24 h "HH:MM"; dow: 0 = domingo ... 6 = sábado) */
  zona: "",                           // opcional, ej: "America/Santiago"; vacío = hora del visitante
  horario: [
    { dias: "Lunes a viernes", dow: [1, 2, 3, 4, 5], abre: "09:00", cierra: "18:00" },
    { dias: "Sábado y domingo", dow: [0, 6], abre: "10:00", cierra: "14:00" }
  ],

  /* Menú de arriba: [archivo sin .html, texto] */
  nav: [
    ["index", "Inicio"], ["ingresa", "Ingresa"], ["carta", "Carta"],
    ["combos", "Combos"], ["delivery", "Delivery"], ["blog", "Blog"], ["contacto", "Contacto"]
  ],

  /* Imágenes de las galerías de Carta y Combos: rutas, ej: ["img/carta-1.jpg", "img/carta-2.jpg"]
     Mientras estén vacías se muestran bloques de relleno. */
  carta: [],
  combos: [],

  /* Entradas del blog (de la más nueva a la más antigua).
     id: sin espacios ni tildes; foto: ruta opcional; enlace: artículo original (opcional).
     El texto completo de cada entrada va en js/articulos.js con el mismo id. */
  posts: [
    { id: "articulo-1", titulo: "Lorem ipsum dolor sit amet consectetur", fecha: "01 ene 2026 · 3 min", foto: "", enlace: "",
      resumen: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
    { id: "articulo-2", titulo: "Sed do eiusmod tempor incididunt ut labore", fecha: "15 dic 2025 · 2 min", foto: "", enlace: "",
      resumen: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip." },
    { id: "articulo-3", titulo: "Ut enim ad minim veniam quis nostrud", fecha: "02 dic 2025 · 4 min", foto: "", enlace: "",
      resumen: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore." },
    { id: "articulo-4", titulo: "Duis aute irure dolor in reprehenderit", fecha: "20 nov 2025 · 3 min", foto: "", enlace: "",
      resumen: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia." }
  ]
};
