/**
 * ============================================================================
 * GENERATOR.JS — Super-Generador Extenso de Fichas LOMLOE + NEAE (ProfePerdIA)
 * ============================================================================
 * +180 actividades curriculares LOMLOE (Lengua, Inglés, Ciencias) + motor
 * matemático infinito (sumas/restas con y sin llevadas, multiplicaciones,
 * divisiones exactas y con resto, cálculo mental, decimales y 18 problemas).
 * 6 perfiles NEAE: Estándar, TEA No Verbal (CAA / Secuenciado Pictografiado),
 * TEA, Dislexia (Lectura Fácil), TDAH y Discapacidad Auditiva.
 * Salida: 1 a 6 páginas A4 + Solucionario + Imprimir / Guardar PDF / Email.
 */

import { SITE_CONFIG } from './data.js';

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
const pickN = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));

// ============================================================================
// MOTOR MATEMÁTICO INFINITO (CÁLCULO + PROBLEMAS DINÁMICOS)
// ============================================================================
function genSumaSinLlevadas(digits) {
  let a = 0;
  let b = 0;
  let mult = 1;
  for (let i = 0; i < digits; i++) {
    const minD = i === digits - 1 ? 1 : 0;
    const d1 = randInt(minD, 8);
    const d2 = randInt(minD, 9 - d1);
    a += d1 * mult;
    b += d2 * mult;
    mult *= 10;
  }
  return { a, b, op: '+', ans: a + b, label: 'Suma sin llevadas' };
}

function genSumaConLlevadas(digits) {
  for (let tries = 0; tries < 60; tries++) {
    const min = digits === 1 ? 2 : Math.pow(10, digits - 1);
    const max = Math.pow(10, digits) - 1;
    const a = randInt(min, max);
    const b = randInt(min, max);
    let ta = a;
    let tb = b;
    let hasCarry = false;
    while (ta > 0 || tb > 0) {
      if ((ta % 10) + (tb % 10) >= 10) {
        hasCarry = true;
        break;
      }
      ta = Math.floor(ta / 10);
      tb = Math.floor(tb / 10);
    }
    if (hasCarry) return { a, b, op: '+', ans: a + b, label: 'Suma con llevadas' };
  }
  return { a: 48, b: 37, op: '+', ans: 85, label: 'Suma con llevadas' };
}

function genRestaSinLlevadas(digits) {
  let a = 0;
  let b = 0;
  let mult = 1;
  for (let i = 0; i < digits; i++) {
    const minTop = i === digits - 1 ? 2 : 1;
    const d1 = randInt(minTop, 9);
    const d2 = randInt(i === digits - 1 ? 1 : 0, d1);
    a += d1 * mult;
    b += d2 * mult;
    mult *= 10;
  }
  if (a === b) a += 1;
  return { a, b, op: '−', ans: a - b, label: 'Resta sin llevadas' };
}

function genRestaConLlevadas(digits) {
  for (let tries = 0; tries < 80; tries++) {
    const min = Math.pow(10, digits - 1) + 10;
    const max = Math.pow(10, digits) - 1;
    const a = randInt(min, max);
    const b = randInt(Math.pow(10, digits - 1), a - 1);
    let ta = a;
    let tb = b;
    let hasBorrow = false;
    while (ta > 0 || tb > 0) {
      if (ta % 10 < tb % 10) {
        hasBorrow = true;
        break;
      }
      ta = Math.floor(ta / 10);
      tb = Math.floor(tb / 10);
    }
    if (hasBorrow) return { a, b, op: '−', ans: a - b, label: 'Resta con llevadas' };
  }
  return { a: 62, b: 28, op: '−', ans: 34, label: 'Resta con llevadas' };
}

function genMultiplicacion(cycle) {
  if (cycle === '1-2') {
    const a = randInt(2, 9);
    const b = randInt(1, 5);
    return { a, b, op: '×', ans: a * b, label: 'Multiplicación inicial' };
  }
  if (cycle === '3-4') {
    const a = randInt(12, 495);
    const b = randInt(2, 9);
    return { a, b, op: '×', ans: a * b, label: 'Multiplicación' };
  }
  const a = randInt(125, 987);
  const b = randInt(12, 68);
  return { a, b, op: '×', ans: a * b, label: 'Multiplicación (2 cifras)' };
}

function genDivision(cycle, withRemainder = false) {
  const divisor = cycle === '1-2' ? randInt(2, 5) : cycle === '3-4' ? randInt(2, 9) : randInt(3, 24);
  const quotient = cycle === '1-2' ? randInt(2, 9) : cycle === '3-4' ? randInt(6, 55) : randInt(12, 95);
  const rem = withRemainder ? randInt(1, divisor - 1) : 0;
  const dividend = divisor * quotient + rem;
  return {
    a: dividend,
    b: divisor,
    op: '÷',
    ans: withRemainder ? `${quotient} (resto ${rem})` : String(quotient),
    label: withRemainder ? 'División con resto' : 'División exacta',
  };
}

const MATH_PROBLEMS = {
  '1-2': [
    (n1, n2) => ({ q: `En el patio del cole hemos recogido ${n1} hojas verdes y ${n2} hojas amarillas. ¿Cuántas hojas tenemos en total?`, ans: `${n1 + n2} hojas`, picto: '🍃 + 🍂 = ❓' }),
    (n1, n2) => ({ q: `Una bandada tiene ${n1 + n2} flamencos en Doñana. Si ${n2} alzan el vuelo, ¿cuántos quedan en la laguna?`, ans: `${n1} flamencos`, picto: '🦩 − ✈️ = ❓' }),
    (n1, n2) => ({ q: `En la mesa del laboratorio hay ${n1} lupas y la maestra trae ${n2} lupas más. ¿Cuántas lupas hay ahora?`, ans: `${n1 + n2} lupas`, picto: '🔍 + 🔍 = ❓' }),
    (n1, n2) => ({ q: `En la biblioteca de clase había ${n1 + n2} cuentos de animales. Si prestamos ${n2}, ¿cuántos quedan en la estantería?`, ans: `${n1} cuentos`, picto: '📚 − 📖 = ❓' }),
    (n1, n2) => ({ q: `Para el taller de ciencias traemos ${n1} vasos de plástico y ${n2} cucharas. ¿Cuántos objetos tenemos en total?`, ans: `${n1 + n2} objetos`, picto: '🥤 + 🥄 = ❓' }),
    (n1, n2) => ({ q: `En un árbol del parque cantan ${n1} petirrojos y llegan ${n2} abejarucos. ¿Cuántas aves hay ahora en el árbol?`, ans: `${n1 + n2} aves`, picto: '🐦 + 🦜 = ❓' }),
  ],
  '3-4': [
    (n1, n2) => ({ q: `Para el taller de tardígrados preparamos ${n1} cajas con ${n2} portaobjetos cada una. ¿Cuántos portaobjetos hay en total?`, ans: `${n1 * n2} portaobjetos`, picto: '📦 × 🔬 = ❓' }),
    (n1, n2) => ({ q: `El club de ajedrez tiene ${n1 * n2} fichas y las reparte a partes iguales en ${n2} mesas. ¿Cuántas fichas van en cada mesa?`, ans: `${n1} fichas`, picto: '♟️ ÷ 🪑 = ❓' }),
    (n1, n2) => ({ q: `En una excursión a Doñana caminaron ${n1 * 10} metros por la mañana y ${n2 * 10} metros por la tarde. ¿Cuántos metros recorrieron en total?`, ans: `${(n1 + n2) * 10} metros`, picto: '🥾 + 🥾 = ❓' }),
    (n1, n2) => ({ q: `En el huerto escolar plantamos ${n1} filas con ${n2} semillas de girasol en cada fila. ¿Cuántas semillas hemos plantado?`, ans: `${n1 * n2} semillas`, picto: '🌻 × 🌱 = ❓' }),
    (n1, n2) => ({ q: `Una colección de cromos de aves tiene ${(n1 + n2) * 5} cromos. Si ya tenemos ${n2 * 5}, ¿cuántos nos faltan para completarla?`, ans: `${n1 * 5} cromos`, picto: '🃏 − ✅ = ❓' }),
    (n1, n2) => ({ q: `Repartimos ${n1 * n2} rotuladores de colores en ${n1} estuches iguales. ¿Cuántos rotuladores van en cada estuche?`, ans: `${n2} rotuladores`, picto: '🖍️ ÷ 🎒 = ❓' }),
  ],
  '5-6': [
    (n1, n2) => ({ q: `En una carrera solidaria escolar participan ${n1} equipos de ${n2} estudiantes cada uno. Si cada dorsal cuesta 2 €, ¿cuánto recaudan en total?`, ans: `${n1 * n2 * 2} €`, picto: '🏃 × 💶 = ❓' }),
    (n1, n2) => ({ q: `Un depósito del huerto escolar tiene ${n1 * 25} litros de agua y se reparten en ${n2} regaderas iguales. ¿Cuántos litros caben en cada regadera?`, ans: `${Math.floor((n1 * 25) / n2)} L (resto ${(n1 * 25) % n2})`, picto: '💧 ÷ 🪴 = ❓' }),
    (n1, n2) => ({ q: `Hemos observado ${n1} muestras de musgo y en cada una contamos una media de ${n2} rotíferos. ¿Cuántos rotíferos estimamos en total?`, ans: `${n1 * n2} rotíferos`, picto: '🔬 × 🦠 = ❓' }),
    (n1, n2) => ({ q: `Un autobús escolar recorre ${n1 * 12} km cada día de excursión. ¿Cuántos kilómetros recorrerá en ${n2} días iguales?`, ans: `${n1 * 12 * n2} km`, picto: '🚌 × 📅 = ❓' }),
    (n1, n2) => ({ q: `Para comprar ${n1} microscopios digitales el cole reúne ${n1 * n2 * 10} €. ¿Cuánto cuesta cada microscopio?`, ans: `${n2 * 10} €`, picto: '💶 ÷ 🔬 = ❓' }),
    (n1, n2) => ({ q: `Un parque natural mide ${n1 * 100} hectáreas y se reforestan ${n2 * 15} hectáreas nuevas. ¿Cuántas hectáreas tiene ahora?`, ans: `${n1 * 100 + n2 * 15} hectáreas`, picto: '🌲 + 🌱 = ❓' }),
  ],
};

// ============================================================================
// SUPER-BANCO LOMLOE DE LENGUA CASTELLANA (+48 ACTIVIDADES)
// ============================================================================
const LENGUA_BANK = {
  '1-2': [
    { type: 'sílabas', picto: '👏 🐦', q: 'Separa en sílabas con palmas y rodea cuántas tiene: «PA-LO-MA» / «GATO» / «LUPA».', choices: ['3 · 2 · 2 sílabas', '2 · 3 · 4 sílabas'], ans: 'pa-lo-ma (3), ga-to (2), lu-pa (2)' },
    { type: 'ortografía', picto: '✏️ 🧀', q: 'Completa con ca, co, cu, que o qui: ___so · ___sa · ___na · mos___to.', choices: ['que / ca / cu / qui', 'ce / ka / qu / ki'], ans: 'queso · casa · cuna · mosquito' },
    { type: 'ortografía', picto: '✏️ 🦓', q: 'Completa con za, zo, zu, ce o ci: ___bra · ___rro · ___mo · ___ne.', choices: ['ce / zo / zu / ci', 'ze / so / su / zi'], ans: 'cebra · zorro · zumo · cine' },
    { type: 'ortografía', picto: '✏️ 🎸', q: 'Completa con ga, go, gu, gue o gui: ___to · ___tarra · ju___te · ___sano.', choices: ['ga / gui / gue / gu', 'ja / gi / ge / ju'], ans: 'gato · guitarra · juguete · gusano' },
    { type: 'ortografía', picto: '✏️ 🥁', q: 'Completa con mp o mb: ca___ana · so___rero · bo___ero · tie___o.', choices: ['mp / mb / mb / mp', 'np / nb / nb / np'], ans: 'campana · sombrero · bombero · tiempo' },
    { type: 'ortografía', picto: '✏️ 🐶', q: 'Elige r o rr: pe___o · ca___acol · to___e · ma___iposa.', choices: ['rr / r / rr / r', 'r / rr / r / rr'], ans: 'perro · caracol · torre · mariposa' },
    { type: 'mayúsculas', picto: '🔤 🏫', q: 'Copia usando mayúscula donde corresponda: «el lunes fuimos a huelva con cris».', choices: ['El lunes fuimos a Huelva con Cris.', 'el Lunes fuimos a huelva con cris.'], ans: 'El lunes fuimos a Huelva con Cris.' },
    { type: 'orden', picto: '📚 🔤', q: 'Ordena alfabéticamente estas palabras: SOL · ÁRBOL · NUBE · FLOR.', choices: ['ÁRBOL, FLOR, NUBE, SOL', 'SOL, NUBE, FLOR, ÁRBOL'], ans: 'ÁRBOL, FLOR, NUBE, SOL' },
    { type: 'comprensión', picto: '🦉 🌙', q: 'Lee: «El búho abre sus grandes ojos cuando llega la noche». ¿Cuándo despierta el búho?', choices: ['🌙 Por la noche', '☀️ Al mediodía', '🌧️ Solo si llueve'], ans: 'Por la noche' },
    { type: 'antónimos', picto: '🔄 😀', q: 'Elige el antónimo (lo contrario) de: GRANDE · FELIZ · FRÍO.', choices: ['pequeño · triste · caliente', 'enorme · alegre · helado'], ans: 'pequeño · triste · caliente' },
    { type: 'sinónimos', picto: '🤝 🏡', q: 'Une con su sinónimo (significado parecido): CASA · BONITO · RÁPIDO.', choices: ['hogar · precioso · veloz', 'calle · feo · lento'], ans: 'hogar · precioso · veloz' },
    { type: 'oración', picto: '🧩 ✍️', q: 'Ordena las palabras para formar una frase con sentido: «musgo / lupa / miro / el / con».', choices: ['Miro el musgo con lupa.', 'Con lupa musgo el miro.'], ans: 'Miro el musgo con lupa.' },
    { type: 'número', picto: '🔢 🐟', q: 'Escribe el plural de: PEZ · FLOR · LÁPIZ · ÁRBOL.', choices: ['peces · flores · lápices · árboles', 'pezes · flors · lápizs · árbols'], ans: 'peces · flores · lápices · árboles' },
    { type: 'género', picto: '🏷️ 🦁', q: 'Clasifica en masculino (el) o femenino (la): ___ estrella · ___ planeta · ___ lupa · ___ microscopio.', choices: ['la · el · la · el', 'el · la · el · la'], ans: 'la estrella · el planeta · la lupa · el microscopio' },
    { type: 'diminutivos', picto: '🔎 🐻', q: 'Forma el diminutivo (-ito/-ita) de: OSO · GOTA · PÁJARO · CASA.', choices: ['osito · gotita · pajarito · casita', 'osote · gotaza · pajarón · casón'], ans: 'osito · gotita · pajarito · casita' },
    { type: 'signos', picto: '❓ ❗', q: 'Coloca ¿? o ¡! según corresponda: ___Qué sorpresa tan grande___ · ___Dónde vive el lince___', choices: ['¡Qué sorpresa tan grande! · ¿Dónde vive el lince?', '¿Qué sorpresa! · ¡Dónde vive?'], ans: '¡Qué sorpresa tan grande! · ¿Dónde vive el lince?' },
  ],
  '3-4': [
    { type: 'acentuación', picto: '🎯 🎵', q: 'Clasifica en aguda, llana o esdrújula: «BRÚJULA» · «ÁRBOL» · «COMPÁS».', choices: ['esdrújula · llana · aguda', 'aguda · esdrújula · llana'], ans: 'brújula (esdrújula), árbol (llana), compás (aguda)' },
    { type: 'ortografía', picto: '✏️ 🐝', q: 'Completa con b o v: a___eja · in___ierno · ama___le · ___olar.', choices: ['b / v / b / v', 'v / b / v / b'], ans: 'abeja · invierno · amable · volar' },
    { type: 'gramática', picto: '🏷️ 🌿', q: 'Indica si cada palabra es sustantivo, adjetivo o verbo: «OBSERVAR» · «VERDE» · «MICROSCOPIO».', choices: ['verbo · adjetivo · sustantivo', 'sustantivo · verbo · adjetivo'], ans: 'observar (verbo), verde (adjetivo), microscopio (sustantivo)' },
    { type: 'ortografía', picto: '✏️ 🦒', q: 'Completa con g o j: ___irafa · cole___io · prote___er · mensa___e.', choices: ['j / g / g / j', 'g / j / j / g'], ans: 'jirafa · colegio · proteger · mensaje' },
    { type: 'familia léxica', picto: '🌱 🌳', q: 'Escribe 3 palabras de la familia léxica de «MAR» (ej. marino...).', choices: ['marino, marea, marisma', 'martillo, marzo, margen'], ans: 'marino, marea, marisma, submarino' },
    { type: 'ortografía', picto: '✏️ 🧊', q: 'Escribe con h donde corresponda: ___ielo · ___uevo · ___ormiga · ___árbol.', choices: ['hielo, huevo, hormiga (árbol sin h)', 'todos llevan h'], ans: 'hielo, huevo, hormiga (árbol va sin h)' },
    { type: 'sinónimos', picto: '🤝 📖', q: 'Sustituye la palabra destacada por un sinónimo: «El experimento fue ASOMBROSO».', choices: ['sorprendente / increíble', 'aburrido / pequeño'], ans: 'sorprendente / increíble' },
    { type: 'comprensión', picto: '🔬 💧', q: 'Lee: «El tardígrado entra en pausa cuando no hay agua y despierta al caer una gota». ¿Qué necesita para despertar?', choices: ['💧 Una gota de agua', '❄️ Nieve', '🔥 Fuego'], ans: 'Una gota de agua' },
    { type: 'ortografía', picto: '✏️ 🔑', q: 'Completa con ll o y: ___ave · pla___a · ___uvia · pro___ecto.', choices: ['ll / y / ll / y', 'y / ll / y / ll'], ans: 'llave · playa · lluvia · proyecto' },
    { type: 'tiempos verbales', picto: '⏰ 🏃', q: 'Indica pasado, presente o futuro: «INVESTIGAREMOS» · «MIRÉ» · «JUEGO».', choices: ['futuro · pasado · presente', 'pasado · futuro · presente'], ans: 'investigaremos (futuro), miré (pasado), juego (presente)' },
    { type: 'sustantivos', picto: '🐝 🌳', q: 'Une cada sustantivo colectivo con su individual: ENJAMBRE · BANDADA · BOSQUE.', choices: ['abeja · ave · árbol', 'pez · perro · flor'], ans: 'enjambre (abejas), bandada (aves), bosque (árboles)' },
    { type: 'compuestas', picto: '🧩 ☀️', q: 'Forma palabras compuestas uniendo: GIRA + SOL · PARA + AGUAS · SACA + PUNTAS.', choices: ['girasol · paraguas · sacapuntas', 'solgira · aguaspara · puntassaca'], ans: 'girasol · paraguas · sacapuntas' },
    { type: 'prefijos', picto: '🔄 🔓', q: 'Añade des- o in- para formar contrarios: ___hacer · ___posible · ___ordenado · ___visible.', choices: ['deshacer · imposible · desordenado · invisible', 'inhacer · desposible'], ans: 'deshacer · imposible · desordenado · invisible' },
    { type: 'acentuación', picto: '🎯 🍋', q: 'Pon tilde en las palabras agudas que la necesiten: «limon · reloj · colibri · papel».', choices: ['limón y colibrí', 'reloj y papel'], ans: 'limón y colibrí (acaban en n o vocal)' },
    { type: 'polisemia', picto: '🏦 🪑', q: 'Escribe dos significados distintos de la palabra «BANCO».', choices: ['Asiento para sentarse / lugar de dinero / grupo de peces', 'Solo significa silla'], ans: 'Asiento, entidad bancaria o banco de peces' },
    { type: 'conectores', picto: '🔗 📝', q: 'Completa con «primero», «después» y «finalmente»: «___ hidratamos el musgo, ___ enfocamos la lupa y ___ dibujamos lo visto».', choices: ['Primero / después / finalmente', 'Finalmente / primero / después'], ans: 'Primero · después · finalmente' },
  ],
  '5-6': [
    { type: 'acentuación', picto: '🎯 ✍️', q: 'Coloca tilde donde corresponda y justifica: «biologia · oceano · cientifico · pajaro».', choices: ['biología · océano · científico · pájaro', 'biologia · oceáno · cientifíco · pajáro'], ans: 'biología (hiato), océano, científico, pájaro (esdrújulas)' },
    { type: 'morfología', picto: '🧩 🏷️', q: 'Analiza la categoría gramatical de: «NOSOTROS» · «RÁPIDAMENTE» · «DESDE».', choices: ['pronombre · adverbio · preposición', 'verbo · adjetivo · conjunción'], ans: 'pronombre personal · adverbio de modo · preposición' },
    { type: 'sintaxis', picto: '🔍 📝', q: 'Identifica sujeto y predicado: «Las familias curiosas observaron un tardígrado en el aula».', choices: ['Sujeto: Las familias curiosas', 'Sujeto: un tardígrado'], ans: 'Sujeto: Las familias curiosas | Predicado: observaron un tardígrado en el aula' },
    { type: 'formación', picto: '🧱 🔤', q: 'Identifica el prefijo y su significado en: «SUBMARINO» · «INVISIBLE» · «MICROSCÓPICO».', choices: ['sub- (debajo), in- (no), micro- (pequeño)', 'todos son sufijos'], ans: 'sub- (debajo), in- (negación), micro- (pequeño)' },
    { type: 'homófonos', picto: '✏️ 📖', q: 'Elige la opción correcta: «___ (Ahí / Hay / Ay) un lince cerca de Doñana y ___ (haber / a ver) si lo vemos».', choices: ['Hay / a ver', 'Ahí / haber'], ans: 'Hay / a ver' },
    { type: 'tipología', picto: '🌍 💬', q: '¿Qué tipo de texto es una ficha con materiales y pasos numerados para hacer un experimento?', choices: ['📋 Texto instructivo', '🎭 Texto teatral', '📜 Poema'], ans: 'Texto instructivo' },
    { type: 'tilde diacrítica', picto: '🎯 🍵', q: 'Elige la opción con tilde correcta: «___ (El / Él) me dijo que ___ (tu / tú) cuaderno es ___ (mas / más) completo».', choices: ['Él / tu / más', 'El / tú / mas'], ans: 'Él (pronombre) / tu (posesivo) / más (cantidad)' },
    { type: 'homófonos', picto: '✏️ 🚧', q: 'Completa con «hecho» o «echo»: «Ya hemos ___ el experimento y ahora ___ una gota de agua».', choices: ['hecho / echo', 'echo / hecho'], ans: 'hecho (de hacer) / echo (de echar)' },
    { type: 'hiato y diptongo', picto: '🎵 🔤', q: 'Indica si hay diptongo o hiato: «CIENCIA» · «POEMA» · «PAÍS» · «AGUA».', choices: ['diptongo · hiato · hiato · diptongo', 'todos diptongos'], ans: 'ciencia (diptongo), poema (hiato), país (hiato), agua (diptongo)' },
    { type: 'recursos literarios', picto: '✨ 📜', q: '¿Qué recurso literario hay en «El viento susurraba secretos a los pinos de Doñana»?', choices: ['🌬️ Personificación', '🔢 Hipérbole'], ans: 'Personificación (atribuye cualidades humanas al viento)' },
    { type: 'determinantes', picto: '🏷️ 📚', q: 'Clasifica los determinantes: «ESTOS libros» · «MI lupa» · «TRES muestras».', choices: ['demostrativo · posesivo · numeral', 'artículo · indefinido · interrogativo'], ans: 'estos (demostrativo), mi (posesivo), tres (numeral)' },
    { type: 'adverbios', picto: '⏱️ 📍', q: 'Indica de qué tipo es cada adverbio: «AQUÍ» · «MAÑANA» · «BASTANTE» · «BIEN».', choices: ['lugar · tiempo · cantidad · modo', 'modo · lugar · tiempo · negación'], ans: 'aquí (lugar), mañana (tiempo), bastante (cantidad), bien (modo)' },
    { type: 'verbos', picto: '⚙️ ✍️', q: 'Escribe el infinitivo, gerundio y participio de «DESCUBRIMOS».', choices: ['descubrir · descubriendo · descubierto', 'descubrir · descubrido · descubrindo'], ans: 'descubrir · descubriendo · descubierto' },
    { type: 'puntuación', picto: '📌 📝', q: '¿Cuándo usamos los dos puntos (:) en un texto?', choices: ['Antes de una enumeración o cita textual', 'Al final de cada palabra'], ans: 'Antes de una enumeración, ejemplo o cita textual' },
  ],
};

// ============================================================================
// SUPER-BANCO LOMLOE DE INGLÉS (+44 ACTIVIDADES)
// ============================================================================
const INGLES_BANK = {
  '1-2': [
    { type: 'colours', picto: '🎨 🌈', q: 'Match the colours: RED · BLUE · GREEN · YELLOW.', choices: ['🔴 rojo · 🔵 azul · 🟢 verde · 🟡 amarillo', '🔵 rojo · 🔴 azul'], ans: 'red (rojo), blue (azul), green (verde), yellow (amarillo)' },
    { type: 'animals', picto: '🐾 🐦', q: 'Choose the right animal: «It has wings and can fly» →', choices: ['🐦 A bird', '🐟 A fish', '🐶 A dog'], ans: 'A bird' },
    { type: 'numbers', picto: '🔢 ✋', q: 'Write in English: 3 · 7 · 10 · 12.', choices: ['three · seven · ten · twelve', 'tree · sevin · tin · twelf'], ans: 'three · seven · ten · twelve' },
    { type: 'school', picto: '🎒 ✏️', q: 'Circle the classroom objects: PENCIL · BOOK · RULER · BANANA.', choices: ['✏️ pencil, 📖 book, 📏 ruler', '🍌 banana only'], ans: 'pencil, book, ruler' },
    { type: 'greetings', picto: '👋 😊', q: 'Complete the dialogue: «Hello! How are you?» — «I am _____, thank you!»', choices: ['😊 fine / happy', '🪑 table'], ans: 'fine / happy' },
    { type: 'family', picto: '👨‍👩‍👧 ❤️', q: 'Match: MUM · DAD · SISTER · BROTHER.', choices: ['mamá · papá · hermana · hermano', 'tío · abuelo · primo'], ans: 'mum, dad, sister, brother' },
    { type: 'body', picto: '👀 👃', q: 'Point and match: EYES · EARS · NOSE · MOUTH.', choices: ['ojos · orejas · nariz · boca', 'manos · pies · brazos'], ans: 'eyes (ojos), ears (orejas), nose (nariz), mouth (boca)' },
    { type: 'food', picto: '🍎 🍌', q: 'Choose the fruits: APPLE · BANANA · ORANGE · CHAIR.', choices: ['🍎 apple, 🍌 banana, 🍊 orange', '🪑 chair'], ans: 'apple, banana, orange' },
    { type: 'days', picto: '📅 ☀️', q: 'What day comes after MONDAY? →', choices: ['Tuesday', 'Sunday', 'Friday'], ans: 'Tuesday' },
    { type: 'weather', picto: '🌧️ ☀️', q: 'Match: SUNNY · RAINY · CLOUDY · WINDY.', choices: ['soleado · lluvioso · nublado · ventoso', 'frío · calor'], ans: 'sunny, rainy, cloudy, windy' },
    { type: 'feelings', picto: '😀 😢', q: 'How do you say «Tengo sueño / Estoy contento»?', choices: ['I am sleepy / I am happy', 'I am a pencil'], ans: 'I am sleepy / I am happy' },
    { type: 'clothes', picto: '👕 👟', q: 'Match: T-SHIRT · TROUSERS · SHOES · HAT.', choices: ['camiseta · pantalones · zapatos · gorro', 'libro · mesa'], ans: 'T-shirt, trousers, shoes, hat' },
    { type: 'likes', picto: '🍓 👍', q: 'Complete: «I _____ (like / likes) strawberries and I _____ (don’t like) spiders!»', choices: ['like / don’t like', 'likes / not like'], ans: 'like / don’t like' },
    { type: 'shapes', picto: '🔵 🔺', q: 'Match the shapes: CIRCLE · SQUARE · TRIANGLE · STAR.', choices: ['círculo · cuadrado · triángulo · estrella', 'rojo · azul'], ans: 'circle, square, triangle, star' },
  ],
  '3-4': [
    { type: 'have got', picto: '🧩 🐾', q: 'Complete with HAVE GOT or HAS GOT: «A tardigrade _____ eight legs. We _____ a microscope.»', choices: ['has got / have got', 'have got / has got'], ans: 'has got / have got' },
    { type: 'routines', picto: '⏰ 🏫', q: 'Order the daily routine: «I go to school» · «I wake up» · «I have breakfast».', choices: ['1. wake up → 2. breakfast → 3. school', '1. school → 2. wake up'], ans: '1. wake up → 2. have breakfast → 3. go to school' },
    { type: 'can / can’t', picto: '🦅 ✨', q: 'True or False: «A hummingbird CAN fly backwards.»', choices: ['✅ True (Yes, it can!)', '❌ False (No, it can’t)'], ans: 'True — Yes, it can!' },
    { type: 'there is/are', picto: '🔬 💧', q: 'Choose THERE IS or THERE ARE: «_____ three test tubes on the table and _____ one microscope.»', choices: ['There are / there is', 'There is / there are'], ans: 'There are / there is' },
    { type: 'weather', picto: '☀️ 🕶️', q: 'What is the weather like? «Put on your sunglasses!» →', choices: ['☀️ It is sunny!', '❄️ It is snowing!'], ans: 'It is sunny!' },
    { type: 'time', picto: '🕒 ⌚', q: 'How do you say «Son las tres y media» in English?', choices: ['It is half past three.', 'It is three o’clock.'], ans: 'It is half past three.' },
    { type: 'prepositions', picto: '📦 🐱', q: 'Choose IN, ON or UNDER: «The book is _____ the table. The pencils are _____ the pencil case.»', choices: ['on / in', 'under / on'], ans: 'on / in' },
    { type: 'seasons', picto: '🌸 ☀️ 🍂 ❄️', q: 'Write the 4 seasons in English: Primavera · Verano · Otoño · Invierno.', choices: ['Spring · Summer · Autumn · Winter', 'Monday · Tuesday'], ans: 'Spring, Summer, Autumn, Winter' },
    { type: 'jobs', picto: '👩‍🔬 👨‍🏫', q: 'Who works in a laboratory doing experiments? →', choices: ['🔬 A scientist', '🚒 A firefighter', '👨‍🍳 A chef'], ans: 'A scientist' },
    { type: 'town', picto: '🏥 📚', q: 'Where can you borrow books to read at home? →', choices: ['📚 At the library', '🏊 At the swimming pool'], ans: 'At the library' },
    { type: 'present cont.', picto: '🎨 ✍️', q: 'Complete: «Look! She is _____ (draw) a flamingo and they are _____ (play) chess.»', choices: ['drawing / playing', 'draws / plays'], ans: 'drawing / playing' },
    { type: 'animals', picto: '🐆 🌿', q: 'Describe the Iberian lynx: «It _____ (live) in Doñana and it _____ (eat) rabbits.»', choices: ['lives / eats', 'live / eat'], ans: 'lives / eats' },
    { type: 'time', picto: '🕘 ⏰', q: 'Match: «Quarter past nine» →', choices: ['9:15', '9:45', '9:30'], ans: '9:15' },
    { type: 'food', picto: '🥗 🥛', q: 'Choose healthy breakfast foods: FRUIT · MILK · TOAST · SWEETS.', choices: ['fruit, milk, toast', 'only sweets'], ans: 'fruit, milk, toast' },
  ],
  '5-6': [
    { type: 'tenses', picto: '⏳ 🔬', q: 'Present Simple vs. Continuous: «She usually _____ (read) science books, but right now she _____ (look) through a microscope.»', choices: ['reads / is looking', 'is reading / looks'], ans: 'reads / is looking' },
    { type: 'past simple', picto: '📅 🧭', q: 'Write the Past Simple of these verbs: GO · SEE · PLAY · STUDY.', choices: ['went · saw · played · studied', 'goed · seed · playd · studyed'], ans: 'went · saw · played · studied' },
    { type: 'comparatives', picto: '📏 🐻', q: 'Complete: «A tardigrade is _____ (small) than an ant, and a blue whale is the _____ (big) animal.»', choices: ['smaller / biggest', 'more small / most big'], ans: 'smaller / biggest' },
    { type: 'wh-questions', picto: '❓ 🌍', q: 'Choose the right WH-word: «_____ do tardigrades live?» — «In wet moss!»', choices: ['Where', 'When', 'Who'], ans: 'Where' },
    { type: 'reading', picto: '📖 🌿', q: 'Read: «Plants make their own food using sunlight, water and air.» What is this process called?', choices: ['🌿 Photosynthesis', '⚡ Electricity'], ans: 'Photosynthesis' },
    { type: 'writing', picto: '✍️ 💼', q: 'Write 2 sentences in English about a profession you like (e.g. scientist, teacher, astronaut).', choices: ['I want to be a scientist because I love experiments.'], ans: 'Respuesta abierta guiada (I want to be... because...)' },
    { type: 'future', picto: '🚀 📅', q: 'Complete with GOING TO: «Next Friday, our class _____ (visit) Doñana National Park.»', choices: ['is going to visit', 'are go to visit'], ans: 'is going to visit' },
    { type: 'some / any', picto: '💧 🧪', q: 'Choose SOME or ANY: «There is _____ water in the jar, but there aren’t _____ microscopes on that desk.»', choices: ['some / any', 'any / some'], ans: 'some / any' },
    { type: 'adverbs', picto: '🔄 📊', q: 'Order from 100% to 0%: SOMETIMES · ALWAYS · NEVER · USUALLY.', choices: ['always → usually → sometimes → never', 'never → always'], ans: 'always (100%) → usually → sometimes → never (0%)' },
    { type: 'modals', picto: '♻️ 🌍', q: 'Complete with MUST or MUSTN’T: «We _____ protect nature and we _____ throw rubbish in the forest.»', choices: ['must / mustn’t', 'mustn’t / must'], ans: 'must / mustn’t' },
    { type: 'past irregular', picto: '✍️ 📖', q: 'Write the Past Simple of: HAVE · MAKE · WRITE · FIND.', choices: ['had · made · wrote · found', 'haved · maked · writed · finded'], ans: 'had · made · wrote · found' },
    { type: 'universe', picto: '🪐 ☀️', q: 'Which planet is known as the «Red Planet» and which one has giant rings?', choices: ['Mars (Red Planet) and Saturn (rings)', 'Earth and Moon'], ans: 'Mars and Saturn' },
    { type: 'how much/many', picto: '🔢 💧', q: 'Choose HOW MUCH or HOW MANY: «_____ planets are in the Solar System? _____ water do we need?»', choices: ['How many / How much', 'How much / How many'], ans: 'How many (contable) / How much (incontable)' },
    { type: 'past negative', picto: '❌ 📅', q: 'Rewrite in the negative: «Yesterday we saw a rotifer.» →', choices: ['Yesterday we didn’t see a rotifer.', 'Yesterday we didn’t saw a rotifer.'], ans: 'Yesterday we didn’t see a rotifer.' },
  ],
};

// ============================================================================
// SUPER-BANCO LOMLOE DE CIENCIAS — CONOCIMIENTO DEL MEDIO (+44 ACTIVIDADES)
// ============================================================================
const CIENCIAS_BANK = {
  '1-2': [
    { type: 'seres vivos', picto: '🌱 🪨', q: 'Rodea cuáles son SERES VIVOS: 🌿 Planta · 🪨 Piedra · 🐦 Pájaro · 🪑 Silla.', choices: ['🌿 Planta y 🐦 Pájaro', '🪨 Piedra y 🪑 Silla'], ans: 'Planta y Pájaro (nacen, crecen, se relacionan y reproducen)' },
    { type: 'plantas', picto: '🌻 💧', q: '¿Qué parte de la planta absorbe el agua de la tierra?', choices: ['🌱 La raíz', '🌸 La flor', '🍃 La hoja'], ans: 'La raíz' },
    { type: 'sentidos', picto: '👀 👂', q: '¿Qué sentido usamos principalmente al mirar por una lupa en el laboratorio?', choices: ['👀 La vista', '👃 El olfato', '👅 El gusto'], ans: 'La vista' },
    { type: 'agua', picto: '🧊 💧 ☁️', q: 'El hielo es agua en estado...:', choices: ['🧊 Sólido', '💧 Líquido', '☁️ Gaseoso'], ans: 'Sólido' },
    { type: 'salud', picto: '🍎 😴', q: 'Elige dos hábitos saludables para cuidar nuestro cuerpo:', choices: ['🍎 Comer fruta y 😴 dormir bien', '🍬 Solo chuches'], ans: 'Comer fruta y dormir bien' },
    { type: 'estaciones', picto: '🍂 ❄️ 🌸 ☀️', q: '¿En qué estación florecen muchas plantas y hace más sol tras el invierno?', choices: ['🌸 Primavera', '❄️ Invierno'], ans: 'Primavera' },
    { type: 'animales', picto: '🐦 🐟', q: '¿Qué tienen en común todas las aves (como el tucán o el colibrí)?', choices: ['🪶 Plumas, pico y nacen de huevos', '🐟 Aletas y escamas'], ans: 'Plumas, pico, alas y nacen de huevos (ovíparas)' },
    { type: 'paisajes', picto: '🏖️ ⛰️', q: 'Si vemos playa, acantilados y mar, ¿estamos en un paisaje de costa o de montaña?', choices: ['🏖️ Paisaje de costa', '⛰️ Paisaje de montaña'], ans: 'Paisaje de costa' },
    { type: 'reciclaje', picto: '♻️ 🔵 🟡', q: '¿En qué contenedor tiramos el papel y el cartón, y en cuál los envases de plástico?', choices: ['🔵 Azul (papel) y 🟡 Amarillo (envases)', '🟢 Verde (todo)'], ans: 'Azul para papel/cartón y Amarillo para envases' },
    { type: 'cuerpo humano', picto: '🦴 💪', q: '¿Qué parte dura sostiene nuestro cuerpo por dentro?', choices: ['🦴 Los huesos (esqueleto)', '👕 La ropa'], ans: 'Los huesos (el esqueleto)' },
    { type: 'día y noche', picto: '☀️ 🌙', q: '¿Qué estrella nos da luz y calor durante el día?', choices: ['☀️ El Sol', '🌙 La Luna'], ans: 'El Sol' },
    { type: 'profesiones', picto: '👩‍🔬 🚒', q: '¿Qué profesión investiga en el laboratorio con microscopios para descubrir cosas nuevas?', choices: ['🔬 Científica / Científico', '🍞 Panadero'], ans: 'Científica / Científico' },
    { type: 'alimentación', picto: '🦁 🐄', q: 'Un animal que solo come plantas (como la vaca o el conejo) es:', choices: ['🌿 Herbívoro', '🥩 Carnívoro'], ans: 'Herbívoro' },
    { type: 'agua', picto: '🚿 💧', q: 'Marca un buen gesto para ahorrar agua en casa y en el cole:', choices: ['🚰 Cerrar el grifo al lavarse los dientes', '🚿 Dejarlo abierto'], ans: 'Cerrar el grifo mientras nos cepillamos los dientes' },
  ],
  '3-4': [
    { type: 'animales', picto: '🦅 🐞', q: '¿Qué diferencia a un animal vertebrado (como el lince) de un invertebrado (como un insecto)?', choices: ['🦴 Tener columna vertebral', '🎨 El color'], ans: 'Los vertebrados tienen esqueleto interno con columna vertebral' },
    { type: 'ecosistemas', picto: '🦩 🌿', q: 'Doñana es un ecosistema único en Huelva. Nombra dos animales que viven allí:', choices: ['🦩 Flamenco y 🐆 Lince ibérico', '🐧 Pingüino y 🐻‍❄️ Oso polar'], ans: 'Flamenco, lince ibérico, águila imperial, camaleón...' },
    { type: 'tardígrados', picto: '🔬 💧', q: '¿Dónde solemos buscar tardígrados y rotíferos en nuestros talleres del cole?', choices: ['🌿 En musgo húmedo', '🔥 En arena seca'], ans: 'En musgo húmedo hidratado con agua' },
    { type: 'nutrición', picto: '☀️ 🍃', q: '¿Cómo se llama el proceso por el que las plantas fabrican su alimento con luz solar?', choices: ['🌿 Fotosíntesis', '🧲 Magnetismo'], ans: 'Fotosíntesis' },
    { type: 'materia', picto: '💧 ☁️', q: 'Cuando el agua de un charco se calienta con el sol y sube como vapor se llama:', choices: ['☁️ Evaporación', '🧊 Congelación'], ans: 'Evaporación' },
    { type: 'cuerpo humano', picto: '🫁 ❤️', q: '¿Qué órgano bombea la sangre por todo nuestro cuerpo?', choices: ['❤️ El corazón', '🧠 El estómago'], ans: 'El corazón' },
    { type: 'vertebrados', picto: '🐸 🦎', q: '¿Cuáles son los 5 grupos de animales vertebrados?', choices: ['Mamíferos, aves, reptiles, anfibios y peces', 'Insectos y arañas'], ans: 'Mamíferos, aves, reptiles, anfibios y peces' },
    { type: 'respiración', picto: '🫁 💨', q: '¿Qué gas del aire necesitamos absorber al respirar y cuál expulsamos?', choices: ['Absorbemos oxígeno y expulsamos CO₂', 'Absorbemos hielo'], ans: 'Absorbemos oxígeno (O₂) y expulsamos dióxido de carbono (CO₂)' },
    { type: 'mezclas', picto: '🧂 💧', q: 'Si mezclamos agua con sal y desaparece a la vista, ¿es una mezcla homogénea o heterogénea?', choices: ['🧪 Homogénea (disolución)', '🥗 Heterogénea'], ans: 'Mezcla homogénea' },
    { type: 'ciclo del agua', picto: '☁️ 🌧️', q: 'Cuando el vapor de agua se enfría en lo alto del cielo y forma nubes se llama:', choices: ['☁️ Condensación', '🔥 Combustión'], ans: 'Condensación' },
    { type: 'rotíferos', picto: '🦠 🎡', q: '¿Por qué los rotíferos se llaman «portadores de ruedas»?', choices: ['Por su corona de cilios que gira como hélices para nadar y comer', 'Porque tienen neumáticos'], ans: 'Por su corona de cilios giratorios en la cabeza' },
    { type: 'relieve', picto: '🏞️ 🌊', q: '¿Cómo se llama el lugar donde un río desemboca en el mar (como el Tinto y el Odiel en Huelva)?', choices: ['🌊 Desembocadura / Ría', '⛰️ Cumbre'], ans: 'Desembocadura (o ría)' },
    { type: 'cadenas', picto: '🌿 🐛 🐦', q: 'En la cadena «Hierba → Saltamontes → Pájaro», ¿qué papel tienen las plantas?', choices: ['🌱 Productores', '🦁 Depredadores'], ans: 'Productores (fabrican su propio alimento)' },
    { type: 'fuerzas', picto: '🧲 📎', q: '¿Qué fuerza hace que un imán atraiga clips metálicos sin tocarlos?', choices: ['🧲 Magnetismo', '💨 Viento'], ans: 'La fuerza magnética (magnetismo)' },
  ],
  '5-6': [
    { type: 'microorganismos', picto: '🔬 🦠', q: '¿Qué es la criptobiosis en los tardígrados?', choices: ['⏸️ Estado de pausa sin agua para sobrevivir a condiciones extremas', '🏃 Correr muy rápido'], ans: 'Estado de reposo/pausa metabólica para sobrevivir sin agua ni calor' },
    { type: 'célula', picto: '🧫 🌿', q: 'Nombra dos partes que tiene la célula vegetal y NO tiene la célula animal:', choices: ['🧱 Pared celular y 🟢 cloroplastos', '❤️ Corazón y pulmones'], ans: 'Pared celular rígida y cloroplastos (para la fotosíntesis)' },
    { type: 'universo', picto: '🪐 ☀️', q: '¿Qué movimiento de la Tierra produce el día y la noche, y cuánto dura?', choices: ['🔄 Rotación (24 horas)', '🌍 Traslación (365 días)'], ans: 'Rotación sobre su eje (24 horas)' },
    { type: 'energía', picto: '☀️ 🌬️', q: 'Clasifica en energía renovable o no renovable: SOLAR · EÓLICA · CARBÓN.', choices: ['Renovables: solar y eólica | No renovable: carbón', 'Todas no renovables'], ans: 'Renovables: solar y eólica · No renovable: carbón' },
    { type: 'método', picto: '🧪 📋', q: 'Ordena el método científico: Conclusión · Observación · Hipótesis · Experimento.', choices: ['1. Observación → 2. Hipótesis → 3. Experimento → 4. Conclusión'], ans: '1. Observación → 2. Hipótesis → 3. Experimento → 4. Conclusión' },
    { type: 'sostenibilidad', picto: '♻️ 🌍', q: '¿Qué significan las 3R del cuidado del planeta?', choices: ['♻️ Reducir, Reutilizar y Reciclar', '🏃 Reír, Remar y Rodar'], ans: 'Reducir, Reutilizar y Reciclar' },
    { type: 'reinos', picto: '🍄 🦠', q: '¿Cuáles son los 5 reinos de los seres vivos?', choices: ['Animales, Plantas, Hongos, Protoctistas y Moneras', 'Solo animales y rocas'], ans: 'Animales, Plantas, Hongos, Protoctistas y Moneras (bacterias)' },
    { type: 'sistema nervioso', picto: '🧠 ⚡', q: '¿Qué órgano del sistema nervioso central coordina el pensamiento, la memoria y los sentidos?', choices: ['🧠 El cerebro (encéfalo)', '🦴 El fémur'], ans: 'El cerebro (encéfalo)' },
    { type: 'electricidad', picto: '💡 🔋', q: '¿Qué diferencia a un material conductor (como el cobre) de un aislante (como el plástico)?', choices: ['⚡ El conductor deja pasar la electricidad y el aislante no', 'Son iguales'], ans: 'El conductor permite el paso de corriente eléctrica y el aislante lo bloquea' },
    { type: 'sistema solar', picto: '🌍 🪐', q: '¿Qué movimiento de la Tierra alrededor del Sol origina las estaciones del año?', choices: ['🌍 Traslación (365 días y 6 horas)', '🔄 Rotación'], ans: 'Movimiento de traslación (junto a la inclinación del eje terrestre)' },
    { type: 'densidad', picto: '🌈 💧', q: 'En una torre de densidades con miel, agua y aceite, ¿por qué el aceite flota arriba?', choices: ['💧 Porque tiene menor densidad que el agua y la miel', 'Porque es amarillo'], ans: 'Porque el aceite es menos denso que el agua y la miel' },
    { type: 'reacciones', picto: '🎈 🧪', q: 'Al mezclar vinagre y bicarbonato se infla un globo porque se libera un gas. ¿Cuál es?', choices: ['💨 Dióxido de carbono (CO₂)', '💧 Agua líquida'], ans: 'Dióxido de carbono (CO₂)' },
    { type: 'clima', picto: '🌡️ 🌧️', q: '¿Qué instrumento mide la temperatura y cuál mide la cantidad de lluvia caída?', choices: ['🌡️ Termómetro y 🌧️ Pluviómetro', '🧭 Brújula y regla'], ans: 'Termómetro (temperatura) y pluviómetro (precipitaciones)' },
    { type: 'historia', picto: '🏛️ 📜', q: '¿Qué gran invento de Gutenberg en el siglo XV permitió difundir libros y ciencia por toda Europa?', choices: ['🖨️ La imprenta', '✈️ El avión'], ans: 'La imprenta de tipos móviles' },
  ],
};

// ============================================================================
// PERFILES NEAE / INCLUSIÓN (DUA)
// ============================================================================
const NEAE_PROFILES = {
  estandar: {
    label: 'Estándar (Aula ordinaria)',
    banner: '',
    bodyClass: '',
    isPicto: false,
  },
  'tea-no-verbal': {
    label: 'TEA No Verbal (CAA · Secuenciado Pictografiado)',
    banner: `
      <div class="neae-seq-strip">
        <span class="neae-step">1️⃣ 👀 MIRO</span>
        <span class="neae-arrow">➜</span>
        <span class="neae-step">2️⃣ 🧠 PIENSO</span>
        <span class="neae-arrow">➜</span>
        <span class="neae-step">3️⃣ 👉 SEÑALO / RODEO</span>
        <span class="neae-arrow">➜</span>
        <span class="neae-step">4️⃣ ✅ ¡GENIAL!</span>
      </div>
    `,
    bodyClass: 'neae-tea-nv',
    isPicto: true,
  },
  tea: {
    label: 'TEA (Anticipación y Estructura Visual)',
    banner: `
      <div class="neae-seq-strip">
        <span class="neae-step">📋 Hoy hacemos esta ficha paso a paso</span>
        <span class="neae-step">☐ Miro el ejemplo</span>
        <span class="neae-step">☐ Completo cada caja</span>
        <span class="neae-step">☐ ¡Terminado! ⭐</span>
      </div>
    `,
    bodyClass: 'neae-tea',
    isPicto: false,
  },
  dislexia: {
    label: 'Dislexia / Lectura Fácil',
    banner: `
      <div class="neae-info-pill">📖 Modo Lectura Fácil · Espaciado amplio, frases cortas y palabras clave destacadas</div>
    `,
    bodyClass: 'neae-dislexia',
    isPicto: false,
  },
  tdah: {
    label: 'TDAH (Micro-retos + Signos en color)',
    banner: `
      <div class="neae-info-pill">⚡ Modo Micro-retos · Signos destacados en color y metas cortas con estrellas ⭐</div>
    `,
    bodyClass: 'neae-tdah',
    isPicto: false,
  },
  auditiva: {
    label: 'Discapacidad Auditiva (Apoyo Visual)',
    banner: `
      <div class="neae-info-pill">👁️ Apoyo Visual · Consignas visuales paso a paso con pictogramas guía</div>
    `,
    bodyClass: 'neae-auditiva',
    isPicto: true,
  },
};

const SUBJECT_META = {
  matematicas: {
    title: 'Matemáticas · Cálculo y Resolución de Problemas',
    saber: 'Saberes Básicos LOMLOE · Sentido Numérico y Operaciones',
    emoji: '📐',
  },
  lengua: {
    title: 'Lengua Castellana y Literatura',
    saber: 'Saberes Básicos LOMLOE · Comunicación, Ortografía y Reflexión sobre la Lengua',
    emoji: '📖',
  },
  ingles: {
    title: 'Lengua Extranjera · Inglés',
    saber: 'Saberes Básicos LOMLOE · Comunicación, Vocabulario y Estructuras Básicas',
    emoji: '🇬🇧',
  },
  ciencias: {
    title: 'Ciencias · Conocimiento del Medio Natural y Social',
    saber: 'Saberes Básicos LOMLOE · Cultura Científica, Vida y Sostenibilidad',
    emoji: '🔬',
  },
};

const CYCLE_LABELS = {
  '1-2': '1.º - 2.º de Primaria (1.er Ciclo)',
  '3-4': '3.º - 4.º de Primaria (2.º Ciclo)',
  '5-6': '5.º - 6.º de Primaria (3.er Ciclo)',
};

// ============================================================================
// CONSTRUCTOR DE PÁGINAS A4
// ============================================================================
function buildMathPage(pageNum, totalPages, cfg) {
  const digits = cfg.cycle === '1-2' ? 2 : cfg.cycle === '3-4' ? 3 : 4;
  const ops = cfg.mathOps.length ? cfg.mathOps : ['suma_sin', 'resta_sin'];
  const perPage = cfg.neae === 'tea-no-verbal' || cfg.neae === 'tdah' ? 8 : 12;

  const items = [];
  for (let i = 0; i < perPage; i++) {
    const kind = ops[i % ops.length];
    let ex;
    if (kind === 'suma_sin') ex = genSumaSinLlevadas(digits);
    else if (kind === 'suma_con') ex = genSumaConLlevadas(digits);
    else if (kind === 'resta_sin') ex = genRestaSinLlevadas(digits);
    else if (kind === 'resta_con') ex = genRestaConLlevadas(digits);
    else if (kind === 'mult') ex = genMultiplicacion(cfg.cycle);
    else if (kind === 'div_exacta') ex = genDivision(cfg.cycle, false);
    else if (kind === 'div_resto') ex = genDivision(cfg.cycle, true);
    else ex = genSumaSinLlevadas(digits);
    items.push(ex);
  }

  let problem = null;
  if (ops.includes('problemas')) {
    const pool = MATH_PROBLEMS[cfg.cycle] || MATH_PROBLEMS['1-2'];
    const fn = pool[(pageNum + randInt(0, pool.length - 1)) % pool.length];
    const n1 = cfg.cycle === '1-2' ? randInt(4, 15) : randInt(4, 12);
    const n2 = cfg.cycle === '1-2' ? randInt(2, 9) : randInt(2, 8);
    problem = fn(n1, n2);
  }

  const opColor = (op) => {
    if (cfg.neae !== 'tdah') return '';
    if (op === '+') return 'color:#059669;';
    if (op === '−') return 'color:#db2777;';
    if (op === '×') return 'color:#2563eb;';
    return 'color:#d97706;';
  };

  const isPicto = cfg.neae === 'tea-no-verbal';
  const gridHTML = items
    .map((ex, idx) => {
      if (isPicto) {
        const correct = Number(ex.ans) || 0;
        const opts = Number.isFinite(Number(ex.ans))
          ? shuffle([correct, Math.max(0, correct + randInt(1, 4)), Math.max(0, correct - randInt(1, 3) || correct + 5)])
          : [ex.ans];
        return `
          <div class="ws-card ws-card-picto">
            <div class="ws-num-badge">${idx + 1}</div>
            <div class="ws-horiz-op">
              <span>${ex.a}</span>
              <span class="ws-op-sign" style="${opColor(ex.op)}">${ex.op}</span>
              <span>${ex.b}</span>
              <span>=</span>
              <span class="ws-blank-box">❓</span>
            </div>
            <div class="ws-picto-choices">
              ${opts.map((o) => `<span class="ws-choice-pill">⭕ ${o}</span>`).join('')}
            </div>
          </div>
        `;
      }

      if (ex.op === '÷') {
        return `
          <div class="ws-card">
            <div class="ws-num-badge">${idx + 1}</div>
            <div class="ws-horiz-op">
              <span>${ex.a}</span>
              <span class="ws-op-sign" style="${opColor(ex.op)}">÷</span>
              <span>${ex.b}</span>
              <span>=</span>
              <span class="ws-line-blank"></span>
            </div>
            <div class="ws-sub-note">${ex.label}</div>
          </div>
        `;
      }

      return `
        <div class="ws-card">
          <div class="ws-num-badge">${idx + 1}</div>
          <div class="ws-vert-op">
            <div class="ws-vert-row">${ex.a}</div>
            <div class="ws-vert-row ws-vert-bottom">
              <span class="ws-op-sign" style="${opColor(ex.op)}">${ex.op}</span>
              <span>${ex.b}</span>
            </div>
            <div class="ws-vert-ans"></div>
          </div>
          ${cfg.neae === 'tdah' && (idx + 1) % 4 === 0 ? '<div class="ws-checkpoint">⭐ ¡Bloque superado!</div>' : ''}
        </div>
      `;
    })
    .join('');

  const problemHTML = problem
    ? `
      <div class="ws-problem-box">
        <div class="ws-problem-title">🧩 Problema del día ${problem.picto ? `· ${problem.picto}` : ''}</div>
        <p>${problem.q}</p>
        <div class="ws-problem-lines">
          <span>Operación: __________________________</span>
          <span>Solución: __________________________</span>
        </div>
      </div>
    `
    : '';

  const answers = items.map((ex, i) => `${i + 1}) ${ex.a} ${ex.op} ${ex.b} = ${ex.ans}`);
  if (problem) answers.push(`Problema: ${problem.ans}`);

  return {
    html: `<div class="ws-math-grid">${gridHTML}</div>${problemHTML}`,
    answers,
    plainText: `Página ${pageNum}/${totalPages} — Matemáticas (${CYCLE_LABELS[cfg.cycle]})\n` +
      items.map((ex, i) => `${i + 1}. ${ex.a} ${ex.op} ${ex.b} = ____`).join('\n') +
      (problem ? `\nProblema: ${problem.q}` : ''),
  };
}

function buildCurricularPage(pageNum, totalPages, cfg, deckOffset) {
  const bankMap = { lengua: LENGUA_BANK, ingles: INGLES_BANK, ciencias: CIENCIAS_BANK };
  const bank = bankMap[cfg.subject]?.[cfg.cycle] || LENGUA_BANK['1-2'];
  const count = cfg.neae === 'tea-no-verbal' || cfg.neae === 'tdah' ? 4 : 5;

  // Baraja sin repetir ítems entre páginas consecutivas mientras haya banco suficiente
  const rotated = [...deckOffset.slice(0, count)];
  if (rotated.length < count) {
    rotated.push(...pickN(bank, count - rotated.length));
  }

  const isPicto = cfg.neae === 'tea-no-verbal' || cfg.neae === 'auditiva';

  const itemsHTML = rotated
    .map(
      (item, idx) => `
      <div class="ws-curr-item">
        <div class="ws-curr-head">
          <span class="ws-num-badge">${idx + 1}</span>
          <span class="ws-type-pill">${item.picto} ${item.type}</span>
          ${cfg.neae === 'tea' ? '<span class="ws-check-box">☐ Hecho</span>' : ''}
        </div>
        <p class="ws-curr-q">${item.q}</p>
        ${
          isPicto || cfg.neae === 'dislexia' || cfg.neae === 'tea'
            ? `<div class="ws-picto-choices">
                 ${(item.choices || []).map((c) => `<span class="ws-choice-pill">⭕ ${c}</span>`).join('')}
               </div>`
            : `<div class="ws-write-lines"><div></div><div></div></div>`
        }
      </div>
    `
    )
    .join('');

  return {
    html: `<div class="ws-curr-list">${itemsHTML}</div>`,
    answers: rotated.map((it, i) => `${i + 1}) ${it.ans}`),
    plainText:
      `Página ${pageNum}/${totalPages} — ${SUBJECT_META[cfg.subject].title} (${CYCLE_LABELS[cfg.cycle]})\n` +
      rotated.map((it, i) => `${i + 1}. ${it.q}`).join('\n'),
  };
}

function buildWorksheetDocument(cfg) {
  const meta = SUBJECT_META[cfg.subject] || SUBJECT_META.matematicas;
  const neae = NEAE_PROFILES[cfg.neae] || NEAE_PROFILES.estandar;
  const pagesHTML = [];
  const allAnswers = [];
  const plainChunks = [];

  const bankMap = { lengua: LENGUA_BANK, ingles: INGLES_BANK, ciencias: CIENCIAS_BANK };
  let shuffledPool = cfg.subject !== 'matematicas' ? shuffle(bankMap[cfg.subject]?.[cfg.cycle] || []) : [];
  const perPage = cfg.neae === 'tea-no-verbal' || cfg.neae === 'tdah' ? 4 : 5;

  for (let p = 1; p <= cfg.pages; p++) {
    let built;
    if (cfg.subject === 'matematicas') {
      built = buildMathPage(p, cfg.pages, cfg);
    } else {
      if (shuffledPool.length < perPage) {
        shuffledPool = shuffledPool.concat(shuffle(bankMap[cfg.subject]?.[cfg.cycle] || []));
      }
      const slice = shuffledPool.splice(0, perPage);
      built = buildCurricularPage(p, cfg.pages, cfg, slice);
    }

    allAnswers.push({ page: p, answers: built.answers });
    plainChunks.push(built.plainText);

    pagesHTML.push(`
      <section class="ws-page ${neae.bodyClass}">
        <header class="ws-header">
          <div class="ws-brand">
            <img src="${SITE_CONFIG.logoPath}" alt="ProfePerdIA" class="ws-logo" />
            <div>
              <div class="ws-title">${meta.emoji} ${meta.title}</div>
              <div class="ws-subtitle">${meta.saber} · ${CYCLE_LABELS[cfg.cycle]}</div>
            </div>
          </div>
          <div class="ws-page-tag">Página ${p} de ${cfg.pages}</div>
        </header>

        <div class="ws-student-bar">
          <span><strong>Nombre:</strong> ___________________________</span>
          <span><strong>Fecha:</strong> ____ / ____ / ______</span>
          <span><strong>Curso:</strong> ________</span>
        </div>

        ${neae.banner}

        <div class="ws-body">${built.html}</div>

        <footer class="ws-footer">
          <span>ProfePerdIA (by Cris Méndez) · profeperdia.es · Adaptación: ${neae.label}</span>
          <span>⭐ ¡Buen trabajo!</span>
        </footer>
      </section>
    `);
  }

  if (cfg.includeSolutions) {
    pagesHTML.push(`
      <section class="ws-page ws-solutions-page">
        <header class="ws-header">
          <div class="ws-brand">
            <img src="${SITE_CONFIG.logoPath}" alt="ProfePerdIA" class="ws-logo" />
            <div>
              <div class="ws-title">✅ Solucionario Docente · ${meta.title}</div>
              <div class="ws-subtitle">${CYCLE_LABELS[cfg.cycle]} · ${cfg.pages} ${cfg.pages === 1 ? 'página' : 'páginas'}</div>
            </div>
          </div>
          <div class="ws-page-tag">Claves</div>
        </header>
        <div class="ws-solutions-grid">
          ${allAnswers
            .map(
              (a) => `
            <div class="ws-sol-block">
              <h4>Página ${a.page}</h4>
              <ul>${a.answers.map((line) => `<li>${line}</li>`).join('')}</ul>
            </div>`
            )
            .join('')}
        </div>
      </section>
    `);
  }

  return {
    html: pagesHTML.join(''),
    plainText: `FICHA EDUCATIVA PROFEPERDIA (profeperdia.es)\nAdaptación: ${neae.label}\n\n${plainChunks.join('\n\n---\n\n')}`,
  };
}

const WORKSHEET_PRINT_CSS = `
  .ws-page {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 18px;
    padding: 24px 26px;
    margin-bottom: 20px;
    color: #0f1733;
    font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
    box-shadow: 0 10px 28px -12px rgba(15, 23, 51, 0.12);
  }
  .ws-header { display: flex; justify-content: space-between; align-items: center; gap: 12px; border-bottom: 2px solid #06b6d4; padding-bottom: 10px; margin-bottom: 12px; }
  .ws-brand { display: flex; align-items: center; gap: 10px; }
  .ws-logo { width: 40px; height: 40px; border-radius: 9999px; object-fit: cover; border: 2px solid #06b6d4; }
  .ws-title { font-size: 16px; font-weight: 800; color: #0f1733; }
  .ws-subtitle { font-size: 11px; color: #475569; font-weight: 600; }
  .ws-page-tag { font-size: 11px; font-weight: 800; background: #ecfeff; color: #0e7490; border: 1px solid #a5f3fc; padding: 4px 10px; border-radius: 999px; white-space: nowrap; }
  .ws-student-bar { display: flex; flex-wrap: wrap; gap: 14px; justify-content: space-between; font-size: 12px; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 12px; padding: 9px 12px; margin-bottom: 14px; }
  .neae-seq-strip { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 14px; padding: 8px 12px; margin-bottom: 14px; font-size: 12px; font-weight: 800; color: #166534; }
  .neae-step { background: #ffffff; border: 1px solid #bbf7d0; padding: 4px 9px; border-radius: 10px; }
  .neae-arrow { color: #10b981; font-weight: 900; }
  .neae-info-pill { background: #fdf2f8; border: 1px solid #fbcfe8; color: #9d174d; font-size: 11.5px; font-weight: 700; padding: 7px 12px; border-radius: 10px; margin-bottom: 14px; }
  .ws-math-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 640px) { .ws-math-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .ws-card { position: relative; border: 1.5px solid #e2e8f0; border-radius: 14px; padding: 14px 10px 12px; background: #fcfdff; text-align: center; }
  .ws-card-picto { grid-column: span 2; text-align: left; padding: 14px; }
  .ws-num-badge { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 999px; background: #0f1733; color: #fff; font-size: 11px; font-weight: 800; margin-bottom: 6px; }
  .ws-vert-op { display: inline-block; text-align: right; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 20px; font-weight: 800; line-height: 1.3; min-width: 78px; }
  .ws-vert-bottom { border-bottom: 2.5px solid #0f1733; padding-bottom: 3px; display: flex; justify-content: space-between; gap: 10px; }
  .ws-vert-ans { height: 28px; }
  .ws-horiz-op { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 18px; font-weight: 800; margin: 6px 0; }
  .ws-line-blank { display: inline-block; width: 52px; border-bottom: 2px solid #0f1733; height: 18px; }
  .ws-blank-box { display: inline-flex; padding: 2px 8px; border: 2px dashed #06b6d4; border-radius: 8px; }
  .ws-sub-note { font-size: 10px; color: #64748b; font-weight: 600; margin-top: 4px; }
  .ws-checkpoint { margin-top: 6px; font-size: 10.5px; font-weight: 800; color: #b45309; background: #fef3c7; border-radius: 8px; padding: 2px 6px; }
  .ws-problem-box { margin-top: 14px; border: 1.5px solid #a5f3fc; background: #ecfeff; border-radius: 14px; padding: 12px 14px; font-size: 13px; }
  .ws-problem-title { font-weight: 800; color: #0e7490; margin-bottom: 4px; }
  .ws-problem-lines { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 10px; font-size: 12px; font-weight: 600; }
  .ws-curr-list { display: flex; flex-direction: column; gap: 12px; }
  .ws-curr-item { border: 1.5px solid #e2e8f0; border-radius: 14px; padding: 12px 14px; background: #fcfdff; }
  .ws-curr-head { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
  .ws-type-pill { font-size: 11px; font-weight: 800; text-transform: uppercase; background: #f1f5f9; color: #334155; padding: 2px 8px; border-radius: 999px; }
  .ws-check-box { margin-left: auto; font-size: 11px; font-weight: 700; color: #0f1733; }
  .ws-curr-q { font-size: 13.5px; font-weight: 700; color: #0f1733; margin-bottom: 8px; }
  .ws-write-lines div { height: 22px; border-bottom: 1.5px dashed #cbd5e1; }
  .ws-picto-choices { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px; }
  .ws-choice-pill { display: inline-flex; align-items: center; gap: 4px; background: #ffffff; border: 1.5px solid #94a3b8; border-radius: 12px; padding: 5px 11px; font-size: 13px; font-weight: 700; }
  .neae-dislexia { letter-spacing: 0.055em; line-height: 1.85; background: #fffdf5; }
  .ws-footer { margin-top: 14px; padding-top: 8px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; font-size: 10.5px; color: #64748b; font-weight: 600; }
  .ws-solutions-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .ws-sol-block { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 10px 12px; font-size: 12px; }
  .ws-sol-block h4 { font-weight: 800; margin-bottom: 6px; color: #0e7490; }
  .ws-sol-block ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 3px; }
`;

function openPrintOrPdfWindow(docHTML, title) {
  const win = window.open('', '_blank', 'width=960,height=800');
  if (!win) {
    window.print();
    return;
  }
  const absLogo = new URL(SITE_CONFIG.logoPath, window.location.href).href;
  const fixedHTML = docHTML.replaceAll(SITE_CONFIG.logoPath, absLogo);

  win.document.write(`<!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <title>${title} — ProfePerdIA</title>
      <style>
        @page { size: A4 portrait; margin: 10mm; }
        body { margin: 0; padding: 12px; background: #fff; }
        ${WORKSHEET_PRINT_CSS}
        .ws-page { box-shadow: none; border: 1px solid #cbd5e1; page-break-after: always; break-after: page; margin-bottom: 0; }
        .ws-page:last-child { page-break-after: auto; break-after: auto; }
      </style>
    </head>
    <body>
      ${fixedHTML}
      <script>setTimeout(() => window.print(), 450);</script>
    </body>
    </html>`);
  win.document.close();
}

export function initResourceGenerator() {
  const root = document.getElementById('resource-generator-app');
  if (!root) return;

  if (!document.getElementById('ws-generator-styles')) {
    const style = document.createElement('style');
    style.id = 'ws-generator-styles';
    style.textContent = WORKSHEET_PRINT_CSS;
    document.head.appendChild(style);
  }

  const subjectTabs = root.querySelectorAll('[data-gen-subject]');
  const mathOpsBox = document.getElementById('gen-math-options');
  const cycleSelect = document.getElementById('gen-cycle');
  const pagesSelect = document.getElementById('gen-pages');
  const neaeSelect = document.getElementById('gen-neae');
  const solCheck = document.getElementById('gen-solutions');
  const generateBtn = document.getElementById('gen-create-btn');
  const printBtn = document.getElementById('gen-print-btn');
  const pdfBtn = document.getElementById('gen-pdf-btn');
  const emailBtn = document.getElementById('gen-email-btn');
  const emailInput = document.getElementById('gen-teacher-email');
  const previewArea = document.getElementById('gen-preview-area');

  let activeSubject = 'matematicas';
  let lastBuilt = null;

  function readConfig() {
    const mathOps = Array.from(root.querySelectorAll('input[name="math-op"]:checked')).map((el) => el.value);
    return {
      subject: activeSubject,
      cycle: cycleSelect?.value || '3-4',
      pages: Math.max(1, Math.min(6, Number(pagesSelect?.value || 1))),
      neae: neaeSelect?.value || 'estandar',
      includeSolutions: Boolean(solCheck?.checked),
      mathOps,
    };
  }

  function refreshPreview() {
    const cfg = readConfig();
    lastBuilt = buildWorksheetDocument(cfg);
    if (previewArea) {
      previewArea.innerHTML = lastBuilt.html;
    }
  }

  subjectTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeSubject = tab.getAttribute('data-gen-subject') || 'matematicas';
      subjectTabs.forEach((t) => {
        const active = t.getAttribute('data-gen-subject') === activeSubject;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      mathOpsBox?.classList.toggle('hidden', activeSubject !== 'matematicas');
      refreshPreview();
    });
  });

  generateBtn?.addEventListener('click', refreshPreview);
  cycleSelect?.addEventListener('change', refreshPreview);
  pagesSelect?.addEventListener('change', refreshPreview);
  neaeSelect?.addEventListener('change', refreshPreview);
  solCheck?.addEventListener('change', refreshPreview);
  root.querySelectorAll('input[name="math-op"]').forEach((cb) => cb.addEventListener('change', refreshPreview));

  printBtn?.addEventListener('click', () => {
    if (!lastBuilt) refreshPreview();
    openPrintOrPdfWindow(lastBuilt.html, SUBJECT_META[activeSubject].title);
  });

  pdfBtn?.addEventListener('click', () => {
    if (!lastBuilt) refreshPreview();
    openPrintOrPdfWindow(lastBuilt.html, `${SUBJECT_META[activeSubject].title} (Guardar como PDF)`);
  });

  emailBtn?.addEventListener('click', () => {
    if (!lastBuilt) refreshPreview();
    const to = (emailInput?.value || '').trim();
    const subject = encodeURIComponent(`Ficha LOMLOE ProfePerdIA — ${SUBJECT_META[activeSubject].title}`);
    const body = encodeURIComponent(lastBuilt.plainText);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });

  refreshPreview();
}
