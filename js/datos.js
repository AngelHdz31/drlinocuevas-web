/* =====================================================================
   AQUÍ CAMBIAS EL CONTENIDO. Guarda el archivo y recarga la página.
   Escribe siempre entre comillas y deja la coma al final de cada línea.
   Lo que quede vacío ("") aparece resaltado en amarillo en la página.
   ===================================================================== */

const DATOS = {
  whatsapp: "527773600691", // 52 + 10 dígitos, sin + ni espacios
  telefono: "777 360 0691", // se usa en el botón Llamar
  direccion: "Jiutepec Centro, Morelos",
  notaDireccion: "La dirección exacta se proporciona al agendar tu cita.",
  horario: "Lunes a viernes de 8:00 a.m. a 6:00 p.m.\nSábados y domingos de 8:00 a.m. a 2:00 p.m.", // \n = renglón nuevo
  horarioGoogle: ["Mo-Fr 08:00-18:00", "Sa-Su 08:00-14:00"], // el mismo horario para Google; cámbialos juntos
  cedula: "",
  formacion: "Endodoncista",
  pagos: "Aceptamos tarjetas, efectivo y transferencia.",
  fotoDoctor: "", // ejemplo: "imagenes/doctor.jpg"
};

/* Cada bloque { } es una tarjeta. Copia, borra o cambia el orden.
   "pagina" es el archivo que abre "Conocer más"; sin esa línea se abre una ventana con "detalle". */
const TRATAMIENTOS = [
  {
    nombre: "Endodoncia",
    imagen: "imagenes/endodoncia.webp",
    pagina: "endodoncia-jiutepec.html",
    resumen: "Tratamos el nervio dañado para conservar el diente.",
    detalle: [
      "Cuando la caries o un golpe llegan al nervio, se limpia el interior de la raíz y se sella. Se realiza con anestesia local.",
      "Después, el diente suele necesitar una reconstrucción o una corona que lo proteja.",
    ],
  },
  {
    nombre: "Limpieza y revisión",
    imagen: "imagenes/limpieza.webp",
    pagina: "limpieza-dental-jiutepec.html",
    resumen: "Retiramos sarro y placa, y revisamos dientes y encías.",
    detalle: [
      "El sarro es placa endurecida que el cepillo ya no puede quitar. En la limpieza se retira con instrumentos especiales y después se pulen los dientes.",
      "En la misma visita se revisan caries, encías y restauraciones anteriores. Cada cuánto conviene repetirla depende de tu boca; el doctor te lo indica.",
    ],
  },
  {
    nombre: "Resinas",
    imagen: "imagenes/resinas.webp",
    pagina: "resinas-dentales-jiutepec.html",
    resumen: "Reparamos caries y fracturas pequeñas con material del color de tu diente.",
    detalle: [
      "Se limpia la zona con caries y se reconstruye el diente con una resina que se endurece con luz. El tono se elige para que se parezca al diente natural.",
      "Cuando el daño es muy extenso, puede convenir más una corona. Eso se define en la valoración.",
    ],
  },
  {
    nombre: "Blanqueamiento",
    imagen: "imagenes/blanqueamiento.webp",
    pagina: "blanqueamiento-dental-jiutepec.html",
    resumen: "Aclaramos el tono de tus dientes, con revisión previa.",
    detalle: [
      "Se aplica un gel que aclara manchas del esmalte. Antes se revisa que no haya caries ni encías inflamadas.",
      "Puede haber sensibilidad temporal. El resultado varía entre personas, y las coronas o resinas no cambian de color.",
    ],
  },
  {
    nombre: "Ortodoncia",
    imagen: "imagenes/ortodoncia.webp",
    pagina: "ortodoncia-jiutepec.html",
    resumen: "Alineamos dientes y mordida poco a poco, con controles periódicos.",
    detalle: [
      "Los brackets y el arco aplican una fuerza ligera que mueve los dientes a su lugar. Se ajustan en citas de control.",
      "La duración depende de cada caso. Al terminar se usan retenedores para conservar la posición.",
    ],
  },
  {
    nombre: "Coronas",
    imagen: "imagenes/coronas.webp",
    pagina: "coronas-dentales-jiutepec.html",
    resumen: "Cubrimos un diente debilitado para devolverle forma y función.",
    detalle: [
      "La corona es una cubierta hecha a la medida. Se prepara el diente, se toma un registro y se coloca cuando está lista.",
      "Se usa en dientes muy desgastados, fracturados o con endodoncia. El material se elige según la zona y la mordida.",
    ],
  },
  {
    nombre: "Implantes",
    imagen: "imagenes/implantes.webp",
    pagina: "implantes-dentales-jiutepec.html",
    resumen: "Reemplazamos un diente perdido con una raíz artificial fija.",
    detalle: [
      "Se coloca un tornillo, generalmente de titanio, en el hueso. Tras un periodo de cicatrización recibe una corona.",
      "No todas las personas son candidatas desde el primer día: se revisan hueso, encías y salud general.",
    ],
  },
  {
    nombre: "Muelas del juicio",
    imagen: "imagenes/muelas-del-juicio.webp",
    pagina: "muelas-del-juicio-jiutepec.html",
    resumen: "Valoramos si conviene retirarlas o solo vigilarlas.",
    detalle: [
      "No siempre hay que extraerlas. Se recomienda cuando duelen, se infectan o no tienen espacio para salir bien.",
      "La radiografía muestra su posición. Con ella se planea la extracción y recibes indicaciones para tu recuperación.",
    ],
  },
];

/* Guarda las fotos en imagenes/instagram y agrega una línea por publicación:
   { imagen: "imagenes/instagram/1.jpg", enlace: "https://www.instagram.com/p/...", texto: "Qué se ve en la foto" },
   Mientras esté vacío se muestran 6 recuadros en blanco. */
const INSTAGRAM = {
  usuario: "drlinocuevas",
  publicaciones: [],
};
