// Contenido de las piezas diseñadas. Cambia BRAND/HANDLE para renombrar la cuenta.
// Versículos: Reina-Valera 1960. Verifícalos antes de publicar.

const BRAND = 'Vida Integral';
const HANDLE = '@somos.vida.integral';
const NOMBRE_PERFIL = 'Somos Vida Integral';

const PILARES = {
  liderazgo:      { nombre: 'Liderazgo',      color: '#1F3A5F', icono: 'brujula' },
  familia:        { nombre: 'Familia',        color: '#B5573B', icono: 'casa' },
  jovenes:        { nombre: 'Jóvenes',        color: '#C98F12', icono: 'chispa' },
  educacion:      { nombre: 'Educación',      color: '#3E7D5A', icono: 'libro' },
  espiritualidad: { nombre: 'Espiritualidad', color: '#7A5C2E', icono: 'sol' },
  finanzas:       { nombre: 'Finanzas',       color: '#2E4A4F', icono: 'semilla' },
  cosmovision:    { nombre: 'Cosmovisión',    color: '#1E252B', icono: 'anillo' },
};

const V = {
  col317:  ['Y todo lo que hacéis, sea de palabra o de hecho, hacedlo todo en el nombre del Señor Jesús, dando gracias a Dios Padre por medio de él.', 'Colosenses 3:17'],
  sal241:  ['De Jehová es la tierra y su plenitud; el mundo, y los que en él habitan.', 'Salmo 24:1'],
  luc1610: ['El que es fiel en lo muy poco, también en lo más es fiel.', 'Lucas 16:10'],
  mal310:  ['Traed todos los diezmos al alfolí y haya alimento en mi casa; y probadme ahora en esto, dice Jehová de los ejércitos, si no os abriré las ventanas de los cielos, y derramaré sobre vosotros bendición hasta que sobreabunde.', 'Malaquías 3:10'],
  ex208:   ['Acuérdate del día de reposo para santificarlo.', 'Éxodo 20:8'],
  efe51516: ['Mirad, pues, con diligencia cómo andéis, no como necios sino como sabios, aprovechando bien el tiempo, porque los días son malos.', 'Efesios 5:15-16'],
  rom138:  ['No debáis a nadie nada, sino el amaros unos a otros; porque el que ama al prójimo, ha cumplido la ley.', 'Romanos 13:8'],
  deu667:  ['Y estas palabras que yo te mando hoy, estarán sobre tu corazón; y las repetirás a tus hijos, y hablarás de ellas estando en tu casa, y andando por el camino, y al acostarte, y cuando te levantes.', 'Deuteronomio 6:6-7'],
};

// Tipos de lámina: portada, punto, verso, paso, cta, lista
const PIEZAS = [
  {
    id: '02-carrusel-manifiesto', pilar: 'cosmovision', formato: 'carrusel',
    laminas: [
      { t: 'portada', titulo: 'Tu vida no tiene 6 compartimentos.', sub: 'Tiene un centro.' },
      { t: 'punto', titulo: 'Solemos vivir así:', texto: 'Fe el sábado. Todo lo demás, el resto de la semana. Y luego nos preguntamos por qué la vida se siente fragmentada.' },
      { t: 'punto', pilar: 'liderazgo', titulo: 'Liderar es servir.', texto: 'El modelo no es el jefe que manda, sino el Maestro que lava los pies.', ref: 'Marcos 10:45' },
      { t: 'punto', pilar: 'familia', titulo: 'El hogar es la primera escuela.', texto: 'La fe se aprende en la mesa, en el camino y antes de dormir.', ref: 'Deuteronomio 6:6-7' },
      { t: 'punto', pilar: 'jovenes', titulo: 'Tu identidad viene de Dios.', texto: 'No de tus notas, tus likes ni tu rendimiento.', ref: 'Jeremías 1:5' },
      { t: 'punto', pilar: 'educacion', titulo: 'Educar es formar a la persona completa.', texto: 'Mente, cuerpo, espíritu y relaciones: así creció Jesús.', ref: 'Lucas 2:52' },
      { t: 'punto', pilar: 'finanzas', titulo: 'No eres dueño: eres administrador.', texto: 'Todo lo que tienes te fue confiado.', ref: 'Salmo 24:1' },
      { t: 'punto', pilar: 'espiritualidad', titulo: 'El sábado nos recuerda a quién pertenecemos.', texto: 'Un día a la semana para detenernos y recordar quién nos creó.', ref: 'Éxodo 20:8-11' },
      { t: 'verso', v: V.col317 },
      { t: 'cta', titulo: 'Seis áreas.\nUn solo centro.', texto: 'Cada semana: una idea, un texto bíblico y un paso concreto.' },
    ],
  },
  {
    id: '03-post-bienvenida', pilar: 'cosmovision', formato: 'post',
    laminas: [{ t: 'bienvenida' }],
  },
  {
    id: '04-carrusel-finanzas-no-eres-dueno', pilar: 'finanzas', formato: 'carrusel',
    laminas: [
      { t: 'portada', titulo: 'No eres dueño de tu dinero.', sub: '(Y es una buena noticia.)' },
      { t: 'punto', titulo: 'La pregunta no es cuánto tienes.', texto: 'La pregunta es: ¿de quién es?' },
      { t: 'verso', v: V.sal241 },
      { t: 'punto', n: '1', titulo: 'Te quita presión.', texto: 'Tu valor no depende de lo que acumulas. Dios es el dueño; tú eres el administrador.' },
      { t: 'punto', n: '2', titulo: 'Ordena tus decisiones.', texto: 'Primero honro a Dios, luego planifico, después gasto.', ref: 'Proverbios 3:9' },
      { t: 'punto', n: '3', titulo: 'Te vuelve generoso.', texto: 'Si nada es realmente mío, compartir deja de sentirse como una pérdida.' },
      { t: 'punto', n: '4', titulo: 'Te hace responsable.', texto: 'Un administrador rinde cuentas: presupuesto, ahorro y nada de deudas innecesarias.' },
      { t: 'verso', v: V.luc1610 },
      { t: 'paso', texto: 'Durante 7 días anota todo lo que gastas. Arriba de la hoja escribe: “Esto no es mío, me fue confiado.”' },
      { t: 'cta', titulo: '¿Quién necesita leer esto?', texto: 'Envíaselo y guárdalo para tu próximo presupuesto.' },
    ],
  },
  {
    id: '08-carrusel-familia-culto-10-min', pilar: 'familia', formato: 'carrusel',
    laminas: [
      { t: 'portada', titulo: 'Culto familiar en 10 minutos.', sub: 'Para familias ocupadas (o sea, todas).' },
      { t: 'punto', titulo: '¿Por qué tan corto?', texto: 'Porque un hábito de 10 minutos que se cumple vale más que uno de una hora que nunca llega.' },
      { t: 'punto', n: '0–2′', titulo: 'Cantar', texto: 'Una sola canción. Que la elija un niño.' },
      { t: 'punto', n: '2–5′', titulo: 'Leer', texto: 'Un pasaje corto. Los Evangelios o Proverbios son un buen comienzo.' },
      { t: 'punto', n: '5–7′', titulo: 'Conversar', texto: 'Una sola pregunta: ¿qué nos enseña esto para hoy?' },
      { t: 'punto', n: '7–10′', titulo: 'Orar', texto: 'Cada uno ora por algo concreto: una persona, un problema, una gratitud.' },
      { t: 'verso', v: V.deu667 },
      { t: 'paso', texto: 'Elige una hora fija (después de la cena funciona bien) y hazlo 3 noches esta semana. Sin culpa si fallas una.' },
      { t: 'cta', titulo: 'Guárdalo para esta noche.', texto: 'Y compártelo con otra familia que lo necesite.' },
    ],
  },
  {
    id: '12-carrusel-finanzas-diezmo', pilar: 'finanzas', formato: 'carrusel',
    laminas: [
      { t: 'portada', titulo: 'Diezmo: qué es y por qué se da primero.', sub: 'Sin rodeos.' },
      { t: 'punto', titulo: '¿Qué es?', texto: 'La palabra lo dice todo: diezmo significa “la décima parte” de lo que recibes.' },
      { t: 'punto', titulo: 'No empezó con Moisés.', texto: 'Abraham ya lo dio siglos antes de la ley.', ref: 'Génesis 14:20' },
      { t: 'punto', n: '1', titulo: 'Reconoce al dueño.', texto: 'Devolver el diezmo es decir: todo es de Dios, yo solo administro.', ref: 'Salmo 24:1' },
      { t: 'punto', n: '2', titulo: 'Va primero, no lo que sobra.', texto: 'Las primicias son lo primero de la cosecha, no lo último.', ref: 'Proverbios 3:9' },
      { t: 'punto', n: '3', titulo: 'Es un acto de confianza.', texto: 'Es la única vez que Dios mismo dice: “probadme”.' },
      { t: 'verso', v: V.mal310 },
      { t: 'punto', titulo: '¿Y si no me alcanza?', texto: 'Empieza por ordenar tus gastos. La fidelidad se aprende en lo poco.', ref: 'Lucas 16:10' },
      { t: 'paso', texto: 'Esta semana, cuando recibas un ingreso, separa primero el 10 % antes de pagar cualquier otra cosa.' },
      { t: 'cta', titulo: '¿Tienes preguntas sobre el diezmo?', texto: 'Déjalas en los comentarios: responderemos las más repetidas.' },
    ],
  },
  {
    id: '14-carrusel-sabado-en-familia', pilar: 'espiritualidad', formato: 'carrusel',
    laminas: [
      { t: 'portada', titulo: '7 ideas para una tarde de sábado en familia.', sub: 'Sin pantallas y sin aburrirse.' },
      { t: 'punto', n: '1', titulo: 'Caminata en la naturaleza.', texto: 'Reto: encontrar 5 cosas creadas que nunca habían notado.' },
      { t: 'punto', n: '2', titulo: 'Visitar a alguien que está solo.', texto: 'Un abuelo, un vecino enfermo, un amigo que pasa un mal momento.' },
      { t: 'punto', n: '3', titulo: 'Historias bíblicas en voz alta.', texto: 'Y que los niños las actúen. Nadie las olvidará.' },
      { t: 'punto', n: '4', titulo: 'Álbum de gratitud.', texto: 'Cada uno escribe o dibuja 3 cosas de la semana por las que agradece.' },
      { t: 'punto', n: '5', titulo: 'Picnic y canto.', texto: 'Comida lista desde el viernes, un mantel y las canciones favoritas.' },
      { t: 'punto', n: '6', titulo: 'Carta a un amigo.', texto: 'Escriban a mano una nota de ánimo y llévenla juntos.' },
      { t: 'punto', n: '7', titulo: 'Ver juntos la puesta de sol.', texto: 'Despidan el día en silencio y terminen con una oración en familia.' },
      { t: 'verso', v: V.ex208 },
      { t: 'cta', titulo: 'Guárdalo para mañana.', texto: 'Y cuéntanos cuál van a probar. Feliz sábado.' },
    ],
  },
  {
    id: '16-carrusel-familia-pantallas', pilar: 'familia', formato: 'carrusel',
    laminas: [
      { t: 'portada', titulo: 'Pantallas en casa: un acuerdo que sí funciona.', sub: 'Menos peleas, más acuerdos.' },
      { t: 'punto', titulo: 'Prohibir sin explicar no funciona.', texto: 'Un acuerdo hecho entre todos, y cumplido también por los adultos, sí.' },
      { t: 'punto', n: '1', titulo: 'Zonas sin pantallas.', texto: 'La mesa y los dormitorios. Ahí se conversa y se descansa.' },
      { t: 'punto', n: '2', titulo: 'Horarios claros.', texto: 'Una hora para apagar todo, por ejemplo una hora antes de dormir.' },
      { t: 'punto', n: '3', titulo: 'Los adultos primero.', texto: 'Los hijos imitan lo que ven, no lo que escuchan.' },
      { t: 'punto', n: '4', titulo: 'Qué vemos importa.', texto: 'Elijan juntos contenidos que edifiquen.', ref: 'Salmo 101:3' },
      { t: 'punto', n: '5', titulo: 'Un día de descanso digital.', texto: 'Un día a la semana para la naturaleza, los juegos de mesa y las visitas.' },
      { t: 'verso', v: V.efe51516 },
      { t: 'paso', texto: 'Esta semana, reúnanse en familia, escriban juntos su acuerdo en una hoja y péguenla en la nevera.' },
      { t: 'cta', titulo: 'Guárdalo y compártelo.', texto: '¿Cuál de los 5 les cuesta más? Cuéntanos en los comentarios.' },
    ],
  },
  {
    id: '20-carrusel-finanzas-deudas', pilar: 'finanzas', formato: 'carrusel',
    laminas: [
      { t: 'portada', titulo: 'Deudas: un plan de 4 pasos para salir.', sub: 'Enero pasó. Las cuotas, no.' },
      { t: 'punto', titulo: 'La deuda no es solo un número.', texto: 'Quita libertad, paz y opciones.', ref: 'Proverbios 22:7' },
      { t: 'punto', n: '1', titulo: 'Haz la lista completa.', texto: 'A quién le debes, cuánto, qué interés pagas y cuál es la cuota mínima.' },
      { t: 'punto', n: '2', titulo: 'Deja de endeudarte.', texto: 'Guarda las tarjetas y no abras créditos nuevos mientras sales.' },
      { t: 'punto', n: '3', titulo: 'Ataca una deuda a la vez.', texto: 'Paga el mínimo en todas y lo extra en una: la más pequeña o la de mayor interés.' },
      { t: 'punto', n: '4', titulo: 'Celebra y sigue.', texto: 'Cuando saldes una, suma esa cuota a la siguiente.' },
      { t: 'verso', v: V.rom138 },
      { t: 'punto', titulo: 'Antes de la próxima compra:', texto: 'Siéntate y calcula los gastos, como quien va a construir una torre.', ref: 'Lucas 14:28' },
      { t: 'paso', texto: 'Hoy mismo escribe tu lista de deudas completa. Lo que no se ve no se puede pagar.' },
      { t: 'cta', titulo: 'Guárdalo y empieza hoy.', texto: 'Escribe “LIBRE” en los comentarios si hoy haces tu lista.' },
    ],
  },
];

// Portadas de reels (1080×1920). El guion completo está en ../contenido-semanas-1-2.md
const REELS = [
  { id: '01-reel-lanzamiento',            pilar: 'cosmovision',    titulo: 'Tu fe no es un área más de tu vida.' },
  { id: '05-reel-jovenes-identidad',      pilar: 'jovenes',        titulo: 'Tu identidad no es tu rendimiento.' },
  { id: '06-reel-sabado-cita',            pilar: 'espiritualidad', titulo: 'El sábado no es una regla. Es una cita.' },
  { id: '07-reel-lider-de-servicio',      pilar: 'liderazgo',      titulo: '5 señales de un líder de servicio.' },
  { id: '09-reel-que-estudiar',           pilar: 'jovenes',        titulo: '¿No sabes qué estudiar? Hazte 3 preguntas.' },
  { id: '10-reel-orar-sin-sentir',        pilar: 'espiritualidad', titulo: 'Cómo orar cuando no sientes nada.' },
  { id: '11-reel-educacion-crecer-4-dimensiones', pilar: 'educacion', titulo: 'Jesús también tuvo que crecer.' },
  { id: '13-reel-jovenes-decir-no',       pilar: 'jovenes',        titulo: 'Cómo decir que no sin perder amigos.' },
  { id: '15-reel-liderazgo-nehemias',     pilar: 'liderazgo',      titulo: 'Nehemías: un plan en 4 pasos.' },
  { id: '17-reel-jovenes-noviazgo',       pilar: 'jovenes',        titulo: 'Noviazgo con propósito: 5 preguntas.' },
  { id: '18-reel-espiritualidad-salud',   pilar: 'espiritualidad', titulo: 'Tu cuerpo también adora: 8 hábitos.' },
  { id: '19-reel-educacion-docentes',     pilar: 'educacion',      titulo: '5 prácticas de docentes que dejan huella.' },
  { id: '21-reel-jovenes-universidad',    pilar: 'jovenes',        titulo: 'Tu fe en la universidad: 4 retos reales.' },
  { id: '22-reel-espiritualidad-devocional', pilar: 'espiritualidad', titulo: '15 minutos con Dios que sí se sostienen.' },
];

module.exports = { BRAND, HANDLE, NOMBRE_PERFIL, PILARES, PIEZAS, REELS };
