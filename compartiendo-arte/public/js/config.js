/**
 * Fuente única de verdad para las constantes configurables del sitio.
 * Cambia valores aquí sin tocar ningún otro archivo.
 */

export const CONFIG = {
  // Logotipo institucional (URL externa, ya optimizada por Cloudinary).
  // w_300 para navbar y footer; w_240 para favicon y og:image.
  LOGO_URL:
    "https://res.cloudinary.com/dvo5crvec/image/upload/f_auto,q_auto,w_300/ISOTIPO_odzqtv.png",

  // Logotipo pequeño para favicon y tarjeta social.
  LOGO_URL_SMALL:
    "https://res.cloudinary.com/dvo5crvec/image/upload/f_auto,q_auto,w_240/ISOTIPO_odzqtv.png",

  // Enlace directo a WhatsApp. Número pendiente de confirmación por el cliente.
  WHATSAPP_URL:
    "https://wa.me/573183084857?text=%C2%A1Hola!%20Quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20la%20Corporaci%C3%B3n%20Compartiendo%20Arte",

  // Insertar aquí el código/URL del formulario de Tally cuando esté listo.
  TALLY_URL: "",

  // Insertar aquí el código de embed del asistente IA cuando esté listo.
  AI_EMBED_URL: "",

  // Perfiles de redes sociales. Si una URL queda vacía, social.js deja el
  // icono visible pero deshabilitado con el texto "Próximamente".
  // Se guardan sin parámetros de tracking (utm_source, _r, _t): solo ensucian
  // la URL y pueden caducar. Son los enlaces canónicos de cada perfil.
  SOCIAL_URLS: {
    tiktok: "https://www.tiktok.com/@compartiendo.arte",
    instagram: "https://www.instagram.com/corpo_carte",
    facebook:
      "https://www.facebook.com/people/Compartiendo-Arte-en-Norte-de-Santander/61577839050681/",
    youtube: "https://www.youtube.com/@compartiendoarte",
  },

  // Endpoints de la API. `API_CERTIFICADO` es relativo a `API_BASE`:
  // juntos forman /api/certificado (el Worker de Cloudflare).
  API_BASE: "/api",
  API_CERTIFICADO: "/certificado",
};

/**
 * Imágenes del carrusel del hero (zona visual inicial).
 *
 * - Las URLs ya están transformadas por Cloudinary (w_2000, f_auto, q_auto).
 *   NO reescribir la ruta: aunque el original sea .png, f_auto puede servir
 *   JPEG/WebP y cambiar la extensión del archivo entregado.
 * - `ancho`/`alto` son las dimensiones intrínsecas para evitar CLS.
 * - `carga` define la prioridad de descarga: solo la primera imagen es "eager"
 *   porque es el LCP; las demás esperan en "lazy".
 *
 * Las mismas imágenes están declaradas en el HTML (para pintar el hero sin
 * depender de JavaScript y entregar el LCP cuanto antes). Este array es la
 * fuente de verdad del carrusel: slider.js genera los indicadores y sus
 * etiquetas a partir de él, así que al añadir o quitar una imagen hay que
 * actualizar también el <div class="hero__slides"> del HTML.
 */
export const SLIDES = [
  {
    src: "https://res.cloudinary.com/bu3alj5z/image/upload/f_auto,q_auto,c_limit,w_2000/v1793670273/IMG_20231028_093942910.jpg",
    alt: "Dos bailarinas extienden sobre el césped sus faldas blancas con franjas amarillas, azules y rojas.",
    ancho: 2000,
    alto: 1500,
    carga: "eager",
  },
  {
    src: "https://res.cloudinary.com/bu3alj5z/image/upload/f_auto,q_auto,c_limit,w_2000/v1793670740/IMG_20231028_094703118_1.jpg",
    alt: "Dos participantes con trajes de danza folclórica y sombreros bajo un techo de palma.",
    ancho: 2000,
    alto: 1500,
    carga: "lazy",
  },
  {
    src: "https://res.cloudinary.com/bu3alj5z/image/upload/f_auto,q_auto,c_limit,w_2000/v1793671610/IMG20231102155953.jpg",
    alt: "Grupo de participantes con camisetas negras frente a un telón rojo al aire libre.",
    ancho: 2000,
    alto: 1500,
    carga: "lazy",
  },
];

/**
 * Categorías de la galería de fotografías reales.
 *
 * - `id` es el identificador interno y coincide con el que se deriva de la
 *   carpeta del publicId.
 * - `etiqueta` es el texto visible en la barra de filtros.
 * - `fraseAlt` sirve de respaldo para nuevas fotos sin descripción individual.
 */
export const CATEGORIAS = [
  { id: "clausura", etiqueta: "Clausura", fraseAlt: "Clausura del proceso formativo 2023" },
  { id: "vestuario", etiqueta: "Vestuario", fraseAlt: "Proceso formativo 2023: vestuario" },
  { id: "invitacion", etiqueta: "Invitación", fraseAlt: "Sesión de fotos para la invitación del proceso formativo 2023" },
];

/**
 * Galería de fotografías reales del proceso formativo 2023.
 *
 * DE DÓNDE SALEN LOS DATOS:
 *   Provienen de `urlsIMG.csv` (raíz del repositorio), que NO se sirve en
 *   producción. Se parseó una sola vez y el resultado quedó embebido aquí como
 *   fuente de datos de la galería. Conservar cada alt al actualizar las fotos.
 *
 * - `publicId` es el identificador de Cloudinary SIN extensión: se omite a
 *   propósito para que `f_auto` elija el mejor formato (WebP/AVIF) al servir.
 *   Forzar `.jpg` haría que Cloudinary respetara ese formato y se perdiera la
 *   entrega optimizada.
 * - `categoria` se deriva de la carpeta del publicId y coincide con un `id` de
 *   CATEGORIAS.
 *
 * Conteo verificado: 53 fotos (12 clausura + 29 vestuario + 12 invitación),
 * sin public_id duplicados y sin extensión.
 */
export const GALERIA = [
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_163736", categoria: "clausura", alt: "Participantes con trajes de danza durante la clausura al aire libre." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_163738", categoria: "clausura", alt: "Bailarina al centro del campo con el público a un lado." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_163752", categoria: "clausura", alt: "Bailarines en parejas sobre el césped frente al público." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_163806_1", categoria: "clausura", alt: "Vista general del espacio de danza al aire libre en la clausura." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_163806", categoria: "clausura", alt: "Bailarina con falda oscura al frente de la formación en el campo." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_165803", categoria: "clausura", alt: "Participantes con sombreros y trajes blancos en el campo de la clausura." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_170658", categoria: "clausura", alt: "Grupo con camisetas negras y pantalones azules en plena presentación." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_172342_1", categoria: "clausura", alt: "Participantes de la clausura alineados frente a un fondo rojo y blanco." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_172342", categoria: "clausura", alt: "Grupo de la clausura reunido junto al telón rojo y blanco." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_172527_1", categoria: "clausura", alt: "Grupo en dos niveles frente al cartel y al telón de la clausura." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_172527", categoria: "clausura", alt: "Grupo de la clausura posa de pie y de rodillas ante el telón rojo." },
  { publicId: "proceso-formativo-2023/FOTOS DE CLAUSURA/IMG_20231030_172610", categoria: "clausura", alt: "Participantes de la clausura con camisetas negras y gorras ante el telón." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_092851973", categoria: "vestuario", alt: "Pareja de baile junto a una baranda al aire libre." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_092933139", categoria: "vestuario", alt: "Pareja con sombreros y trajes de danza junto a una baranda de madera." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_093317179", categoria: "vestuario", alt: "Dos bailarinas con faldas blancas y ribetes tricolores junto a una baranda." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_093401626", categoria: "vestuario", alt: "Dos bailarinas alzan sus faldas tricolores junto a la baranda." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_093913843", categoria: "vestuario", alt: "Vista del jardín con dos bailarinas sentadas y sus faldas extendidas." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_093942910", categoria: "vestuario", alt: "Dos bailarinas extienden las faldas tricolores sobre el césped." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_094201658", categoria: "vestuario", alt: "Dos bailarinas muestran sus faldas sobre una pasarela de madera." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_094426366", categoria: "vestuario", alt: "Bailarina con falda tricolor en el centro de una pasarela." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_094517993", categoria: "vestuario", alt: "Pareja en traje de danza y sombrero sobre una pasarela al aire libre." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_094604402", categoria: "vestuario", alt: "Dos bailarinas con faldas tricolores abiertas bajo el techo de palma." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_094703118_1", categoria: "vestuario", alt: "Bailarines en blanco y negro posan bajo el techo de palma." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_094704966", categoria: "vestuario", alt: "Pareja en traje folclórico bajo un techo de palma con sombreros en el suelo." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231028_094716066", categoria: "vestuario", alt: "Dos participantes con sombreros y vestuario de danza sobre un piso de baldosas." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_150744865_BURST000_COVER_COMP", categoria: "vestuario", alt: "Bailarines con sombreros y una participante con vestido amarillo frente al cartel." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_153316", categoria: "vestuario", alt: "Bailarines con sombreros y faldas de colores frente al telón de la clausura." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_153337", categoria: "vestuario", alt: "Dos bailarinas posan con una falda extendida al fondo y otra al frente." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_153342", categoria: "vestuario", alt: "Dos bailarinas muestran el vuelo de sus faldas en el jardín." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_154148", categoria: "vestuario", alt: "Dos bailarinas con faldas de colores entre dos participantes de camisa blanca." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_154217", categoria: "vestuario", alt: "Cuatro participantes con trajes de danza y faldas de franjas multicolores." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_154218", categoria: "vestuario", alt: "Grupo de cuatro con vestuario folclórico delante del telón rojo." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_154854", categoria: "vestuario", alt: "Participante con vestido amarillo y negro junto al cartel de la clausura." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_154903", categoria: "vestuario", alt: "Participante con falda negra y blusa amarilla al lado de un cartel blanco." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG20231102150819", categoria: "vestuario", alt: "Grupo en vestuario tradicional con una participante de vestido amarillo al centro." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG20231102152347_1", categoria: "vestuario", alt: "Dos bailarinas con faldas oscuras y cintas de colores frente al telón." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG20231102153308", categoria: "vestuario", alt: "Bailarines con faldas blancas de bordes amarillos, rojos y azules." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG20231102155911", categoria: "vestuario", alt: "Grupo con camisetas negras posa de pie y en cuclillas en el jardín." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG20231102155953", categoria: "vestuario", alt: "Participantes con camisetas negras y gorras en la presentación al aire libre." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG20231102155955_01", categoria: "vestuario", alt: "Retrato de los participantes con gorras y camisetas negras al aire libre." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/HALLOWEEN", categoria: "invitacion", alt: "Grupo con camisetas negras junto a un cartel de Compartiendo Arte." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_154210905", categoria: "invitacion", alt: "Retrato de grupo con sombrero negro para la invitación al taller." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_154212826", categoria: "invitacion", alt: "Tres participantes y una acompañante posan con camisetas negras." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_154215069", categoria: "invitacion", alt: "Grupo con camisetas negras durante la sesión de fotos para la invitación." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_154220105", categoria: "invitacion", alt: "Saludo a la cámara durante la preparación de la invitación al taller." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_155505862", categoria: "invitacion", alt: "Grupo del taller de pie frente a una pared de ladrillo blanco y azul." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_155535934", categoria: "invitacion", alt: "Participantes en dos filas frente a una pared de ladrillo y un cartel." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_155537896", categoria: "invitacion", alt: "Retrato del grupo de camisetas negras junto al cartel vertical del taller." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_155544321", categoria: "invitacion", alt: "Participantes del taller con camisetas negras frente al cartel del proyecto." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_160043441", categoria: "invitacion", alt: "Participantes levantan los brazos durante la sesión de fotos de invitación." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_160057001", categoria: "invitacion", alt: "Participantes con los brazos en alto frente al cartel del taller." },
  { publicId: "proceso-formativo-2023/TOMA DE FOTOS PARA INVITACIÓN/IMG_20231012_160206347", categoria: "invitacion", alt: "Grupo pequeño junto al cartel del proyecto en la sesión de invitación." },
  { publicId: "proceso-formativo-2023/FOTOS VESTUARIO/IMG_20231102_150854", categoria: "vestuario", alt: "Grupo con sombreros y faldas oscuras frente al telón rojo." },
];

/* Base de entrega de Cloudinary (cuenta dvo5crvec, distinta de la del hero). */
const CLOUDINARY_BASE = "https://res.cloudinary.com/dvo5crvec/image/upload";

/* Miniatura 4:3 para la grilla; coincide con las dimensiones 600x450 del HTML. */
const TRANSFORM_MINIATURA = "f_auto,q_auto,c_fill,w_600,h_450,g_auto";

/* Versión grande para el lightbox: limita el ancho sin recortar. */
const TRANSFORM_GRANDE = "f_auto,q_auto,c_limit,w_1600";

/**
 * Codifica cada segmento de la ruta por separado. Los public_id contienen
 * espacios y acentos (p. ej. la carpeta "TOMA DE FOTOS PARA INVITACIÓN"); si se
 * codificara la ruta entera, Cloudinary no resolvería las barras separadoras.
 */
export const codificarRuta = (publicId) =>
  publicId.split("/").map(encodeURIComponent).join("/");

/** URL optimizada de la miniatura de una foto de la galería. */
export function urlMiniatura(foto) {
  return `${CLOUDINARY_BASE}/${TRANSFORM_MINIATURA}/${codificarRuta(foto.publicId)}`;
}

/** URL optimizada de la versión grande de una foto de la galería. */
export function urlGrande(foto) {
  return `${CLOUDINARY_BASE}/${TRANSFORM_GRANDE}/${codificarRuta(foto.publicId)}`;
}

/* ===== Videos y shorts del canal de YouTube ===== */

/**
 * Selección curada del canal. El CSV original trae 27 videos, pero varios
 * repiten el mismo título y el mismo proyecto con distinta duración; mostrar
 * los 27 en el carril hacía que la sección se leyera como un error. Esta lista
 * prioriza las piezas con identidad propia y ordena el recorrido: módulos,
 * memoria, muestra, clausura y convocatorias. El resto sigue disponible en el
 * canal (botón "Ver todo el canal").
 *
 * Para sumar una pieza basta con agregar `{ id, titulo, duracion }`: el id es
 * el fragmento `v=` de la URL de YouTube.
 */
export const VIDEOS = [
  { id: "O9M1ekZUNac", titulo: "Módulo 1 · Mi cuerpo, mi primera danza", duracion: "1:01" },
  { id: "l_EU2HU1ckM", titulo: "Módulo 2 · Raíces y memorias en movimiento", duracion: "1:17" },
  { id: "PB0-ANXa2_E", titulo: "Módulo 3 · Ritmos que nos unen", duracion: "1:49" },
  { id: "2IRfS6-MM9A", titulo: "Módulo 5 · La danza que inspira liderazgo", duracion: "1:27" },
  { id: "88Sn_P1Q_Fc", titulo: "Transforma tu Vida a Través de la Danza 2.0", duracion: "6:28" },
  { id: "7VlMvit8R14", titulo: "Transformando Culturas · Muestra de danza", duracion: "3:16" },
  { id: "LSQgRRRZJFc", titulo: "Clausura · Transforma tu vida a través de la danza", duracion: "5:34" },
  { id: "pesZSikVMHU", titulo: "Transformando Culturas · Invitación de archivo", duracion: "0:11" },
  { id: "j_xbctUKbho", titulo: "Transformando Culturas a Través de la Danza en Zonas Rurales", duracion: "3:30" },
  { id: "1BKKNPWggJM", titulo: "Fénix · Transformando tu vida a través de la pintura", duracion: "6:36" },
  { id: "YHZBdW-U1BI", titulo: "Ensayos del proceso formativo", duracion: "3:21" },
  { id: "7cYGB8KoNHM", titulo: "Proceso formativo en danza", duracion: "4:00" },
  { id: "w8FJ4CgqJoM", titulo: "Proceso formativo · Compartiendo Arte", duracion: "3:21" },
  { id: "mXIefShrhww", titulo: "Archivo · Convocatoria para organizaciones comunitarias", duracion: "4:32" },
  { id: "1N_QRJJdSwY", titulo: "Fénix · Convocatoria ICBF 2023", duracion: "2:54" },
  { id: "uaWJ0oUgO5c", titulo: "Archivo · Inscripciones de Transformando Culturas", duracion: "0:06" },
];

/**
 * Shorts (video vertical 9:16). Se muestran en un bloque estático y chico, no
 * en el carril: mezclar 16:9 con 9:16 en una misma fila rompe la alineación.
 */
export const SHORTS = [
  { id: "zrHDEDQVW-c", titulo: "31 de julio de 2026" },
  { id: "lbYfpJc45tg", titulo: "Niños, niñas y adolescentes beneficiarios del proyecto" },
  { id: "gPZ9y2ViWGg", titulo: "Proceso formativo en danza" },
  { id: "-R1rEerz0VY", titulo: "Archivo · Convocatoria de Transformando Culturas" },
  { id: "bHI2ykuXESI", titulo: "Transforma tu vida a través de la danza" },
];

const YOUTUBE_THUMB = "https://i.ytimg.com/vi";

/**
 * Videos que YouTube no permite embeber (error 150: contenido marcado como
 * "hecho para niños" o embedding desactivado por el canal). No es un problema
 * del sitio y no se arregla con parámetros: el reproductor responde con un
 * cartel de error. Para esos, la tarjeta abre YouTube en una pestaña nueva.
 *
 * Si el canal habilita el embedding más adelante, basta con sacar el id de
 * esta lista.
 */
const SIN_EMBED = new Set([
  "7VlMvit8R14",
  "LSQgRRRZJFc",
  "pesZSikVMHU",
  "j_xbctUKbho",
  "YHZBdW-U1BI",
  "w8FJ4CgqJoM",
  "zrHDEDQVW-c",
  "lbYfpJc45tg",
  "gPZ9y2ViWGg",
]);

/** Indica si el video se puede reproducir dentro del sitio. */
export const esEmbebible = (id) => !SIN_EMBED.has(id);

/** URL pública del video en YouTube (para las tarjetas externas). */
export const urlVideoYouTube = (id) => `https://www.youtube.com/watch?v=${id}`;

/**
 * Miniatura de YouTube. Se usa `hqdefault` (480×360) y no `maxresdefault`
 * (1280×720) a propósito: la de alta resolución falta en algunos videos y
 * pesa cuatro veces más. A 420 px de ancho la diferencia no se nota y en
 * conexiones rurales el ahorro sí.
 */
export const urlMiniaturaVideo = (id) => `${YOUTUBE_THUMB}/${id}/hqdefault.jpg`;

/** Respaldo liviano por si `hqdefault` no estuviera disponible. */
export const urlMiniaturaVideoAlterna = (id) => `${YOUTUBE_THUMB}/${id}/mqdefault.jpg`;

/**
 * Reproductor del visor. `youtube-nocookie` evita cookies de YouTube hasta que
 * la persona decide reproducir: el sitio publica imágenes de menores.
 */
export const urlEmbedVideo = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

/**
 * Vista previa silenciosa para el hover del carril: sin controles, en bucle y
 * sin sonido, que es lo único que el navegador permite autoreproducir.
 */
export const urlEmbedPreview = (id) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&rel=0&modestbranding=1&playsinline=1`;

/** Canal institucional, destino del botón de cierre de la sección. */
export const CANAL_YOUTUBE = "https://www.youtube.com/@compartiendoarte";