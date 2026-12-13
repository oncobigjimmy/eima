import type { Language } from './copy';
import { programReview } from './program-reviewed';

export type ProgramFaq = {
  q: string;
  a: string[];
  icon: string;
  cta?: string;
  short?: string;
};

// Phosphor Icons, regular weight (MIT): github.com/phosphor-icons/core
const icons = {
  stethoscope: "M220,160a12,12,0,1,1-12-12A12,12,0,0,1,220,160Zm-4.55,39.29A48.08,48.08,0,0,1,168,240H144a48.05,48.05,0,0,1-48-48V151.49A64,64,0,0,1,40,88V40a8,8,0,0,1,8-8H72a8,8,0,0,1,0,16H56V88a48,48,0,0,0,48.64,48c26.11-.34,47.36-22.25,47.36-48.83V48H136a8,8,0,0,1,0-16h24a8,8,0,0,1,8,8V87.17c0,32.84-24.53,60.29-56,64.31V192a32,32,0,0,0,32,32h24a32.06,32.06,0,0,0,31.22-25,40,40,0,1,1,16.23.27ZM232,160a24,24,0,1,0-24,24A24,24,0,0,0,232,160Z",
  "shield": "M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z",
  "clipboard": "M168,152a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,152Zm-8-40H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm56-64V216a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V48A16,16,0,0,1,56,32H92.26a47.92,47.92,0,0,1,71.48,0H200A16,16,0,0,1,216,48ZM96,64h64a32,32,0,0,0-64,0ZM200,48H173.25A47.93,47.93,0,0,1,176,64v8a8,8,0,0,1-8,8H88a8,8,0,0,1-8-8V64a47.93,47.93,0,0,1,2.75-16H56V216H200Z",
  "battery": "M200,56H32A24,24,0,0,0,8,80v96a24,24,0,0,0,24,24H200a24,24,0,0,0,24-24V80A24,24,0,0,0,200,56Zm8,120a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8H200a8,8,0,0,1,8,8ZM64,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0Zm192,0v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0Z",
  "gear": "M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z",
  "hourglass": "M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.6A16.05,16.05,0,0,0,200,75.64ZM184,216H72V180l56-42,56,42.35Zm0-140.36L128,118,72,76V40H184Z",
  "steps": "M208.06,184H152a8,8,0,0,0-8,8v12a36,36,0,0,0,72.05,0V192A8,8,0,0,0,208.06,184Zm-8,20a20,20,0,0,1-40,0v-4h40ZM104,160h-56a8,8,0,0,0-8,8v12A36,36,0,0,0,112,180V168A8,8,0,0,0,104,160Zm-8,20a20,20,0,0,1-40,0v-4H96ZM76,16C64.36,16,53.07,26.31,44.2,45c-13.93,29.38-18.56,73,.29,96a8,8,0,0,0,6.2,2.93h50.55a8,8,0,0,0,6.2-2.93c18.85-23,14.22-66.65.29-96C98.85,26.31,87.57,16,76,16ZM97.15,128H54.78c-11.4-18.1-7.21-52.7,3.89-76.11C65.14,38.22,72.17,32,76,32s10.82,6.22,17.3,19.89C104.36,75.3,108.55,109.9,97.15,128Zm57.61,40h50.55a8,8,0,0,0,6.2-2.93c18.85-23,14.22-66.65.29-96C202.93,50.31,191.64,40,180,40s-22.89,10.31-31.77,29c-13.93,29.38-18.56,73,.29,96A8.05,8.05,0,0,0,154.76,168Zm8-92.11C169.22,62.22,176.25,56,180,56s10.82,6.22,17.29,19.89c11.1,23.41,15.29,58,3.9,76.11H158.85C147.45,133.9,151.64,99.3,162.74,75.89Z",
  "refresh": "M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z",
  "home": "M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z",
  "chat": "M168,112a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,112Zm-8,24H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm72-8A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z",
  "people": "M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z"
};

const esProgram = {
  meta: {
    title: 'Programa Empenta: ejercicio oncológico en Mallorca | Eima Salut',
    description: "Programa de ejercicio adaptado para personas con cáncer en Mallorca. Valoración inicial, plan personalizado y seguimiento continuo durante 12 semanas.",
    ogTitle: 'Ejercicio durante y después del cáncer | Eima Salut',
    ogDescription: "Conoce cómo funciona Empenta: ejercicio adaptado, seguimiento y ajustes según tu tratamiento, fatiga y respuesta para ayudarte a mantener fuerza y autonomía.",
    imageAlt: 'Eima Salut — Programa Empenta de ejercicio oncológico'
  },
  hero: {
    eyebrow: '',
    srTitle:
      'Más fuerza, menos efectos secundarios y más vitalidad durante y después del cáncer',
    phrases: ['Más vitalidad', 'Más fuerza', 'Menos efectos secundarios'],
    line1: 'durante y después',
    line2: 'del cáncer',
    desktopParagraph: [
      'Te acompañamos <strong class="font-semibold">durante 12 semanas</strong> con un programa de',
      'ejercicio adaptado a tu situación, tus tratamientos y tus objetivos.'
    ],
    mobileParagraph:
      'Te acompañamos <strong class="font-semibold">durante 12 semanas</strong> con un programa de ejercicio adaptado a tu situación, tus tratamientos y tus objetivos.',
    cta: 'Cuéntanos tu caso'
  },
  steps: {
    headingPrefix: 'Cómo funciona',
    headingHighlight: 'Empenta',
    intro:
      'Un proceso para que no tengas que improvisar <strong>qué hacer, cuánto hacer ni cómo saber si lo estás haciendo bien.</strong>',
    badge: 'Valoración + plan + seguimiento',
    sideParagraphs: [
      '<strong style="color: #4083a7;">Empenta</strong> es un programa de <strong>acompañamiento de 12 semanas,</strong> en el cual adaptamos el ejercicio a <strong>tu punto de partida, tu evolución y tus objetivos.</strong>',
      'Donde valoramos tu punto de partida, diseñamos un plan progresivo y lo adaptamos según cómo vas evolucionando.'
    ],
    items: [
      {
        number: '1',
        title: 'Nos cuentas tu caso',
        body:
          'Empezamos con una <strong>breve llamada</strong> para entender tu situación y ver si podemos ayudarte. Si encaja, te enviamos un formulario para recoger la <strong>información importante antes de empezar</strong>.',
        icon: 'call'
      },
      {
        number: '2',
        title: 'Hacemos una valoración inicial en tu casa',
        body:
          'Vamos a tu domicilio para conocerte y <strong>valorar desde dónde partimos</strong>. Revisamos tu historia, tus síntomas, tu tratamiento y tu condición física para <strong>adaptar el plan a ti desde el principio</strong>.',
        icon: 'home'
      },
      {
        number: '3',
        title: 'Preparamos el terreno para empezar bien',
        body:
          'Antes de empezar, te enseñamos a utilizar la aplicación, a consultar tus ejercicios y a comunicarte con nosotros. Así <strong>sabrás qué hacer desde el primer día.</strong>',
        icon: 'phone'
      },
      {
        number: '4',
        title: 'Empiezas con un plan adaptado a ti',
        body:
          'Preparamos un <strong>plan de fuerza, ejercicio aeróbico y movilidad</strong> adaptado a tu situación y a las actividades que quieres recuperar o mantener. Para ayudarte con la técnica, <strong>revisaremos vídeos de tus ejercicios</strong> para orientarte sobre cómo realizarlos.',
        icon: 'checklist'
      },
      {
        number: '5',
        title: 'Te acompañamos de forma online',
        body:
          'Durante las 12 semanas combinamos <strong>seguimiento online</strong> y <strong>revaloraciones presenciales periódicas</strong> para medir tus progresos y ajustar el plan. Lo adaptamos a tus necesidades y a lo que quieras conseguir en cada momento. Incluso, con tu autorización, podemos <strong>compartir tu evolución con tu oncólogo/a.</strong>',
        icon: 'support'
      }
    ],
    closing:
      'Porque <strong>tu cuerpo cambia</strong> semana a semana. Y <strong>el plan también</strong> debe hacerlo.',
    cta: 'Cuéntanos tu caso'
  },
  slogan1: {
    topHtml: 'La <strong>medicina</strong> se centrará en que vivas <span class="slogan-accent">más.</span>',
    bottomHtml: '<strong>Nosotros</strong> en que vivas <span class="slogan-accent">mejor.</span>'
  },
  fit: {
    eyebrow: 'Si tengo cáncer o he pasado un cáncer',
    titlePrefix: '¿Cómo sé si',
    titleHighlight: 'este programa es para mí?',
    yesTitle: 'Esto encaja contigo si...',
    noTitle: 'Quizá <strong>no</strong> sea lo que buscas si...',
    yesItems: [
      'Te han dicho que te iría bien hacer ejercicio, pero no sabes bien por dónde empezar.',
      'Te notas con menos fuerza, menos energía o más inseguridad desde el diagnóstico y los tratamientos.',
      'Quieres recuperar <em>cosas normales</em> como: subir escaleras, llevar la compra o jugar con tus hijos/nietos.',
      'Buscas una guía clara y un seguimiento continuado para no tener que ir a ciegas.'
    ],
    noItems: [
      'Buscas únicamente sesiones presenciales puntuales, sin un programa de seguimiento.',
      'Prefieres que todo el ejercicio se haga acompañado presencialmente, sin realizar actividades por tu cuenta.',
      'No quieres trabajar con un plan que se revise y adapte a lo largo de las semanas.',
      'Esperas mejorar sin constancia, sin adaptación y sin revisar tus hábitos del día a día.'
    ]
  },
  doubtCta: {
    text: '¿Aún dudas de si podemos ayudarte?',
    cta: 'Cuéntanos tu caso'
  },
  slogan2: {
    topHtml:
      "Tu <span class='slogan-accent'>salud</span> y tu <span class='slogan-accent'>tiempo</span> son lo <br class='parallax-mobile-break' /><strong>más valioso</strong> que tienes.",
    bottomHtml:
      'Con nuestro programa <strong>Empenta</strong>, cuidarás de <span class="slogan-accent">ambos.</span>'
  },
  faq: {
    eyebrow: 'Preguntas frecuentes',
    titleHighlight: 'Dudas habituales',
    titleRest: 'sobre',
    titleProgram: 'nuestro programa',
    bottomText: '¿Todavía tienes dudas?',
    bottomCta: 'Escríbenos',
    faqs: [
      {
        q: '¿Es <strong>seguro hacer ejercicio</strong> durante los tratamientos del cáncer?',
        a: [
          'En la mayoría de casos, <strong>sí.</strong> Hacer ejercicio durante el tratamiento oncológico puede ser seguro cuando está <strong>adaptado</strong> a tu situación, tus síntomas y el momento de tu tratamiento.',
          'Por eso en nuestro programa Empenta no trabajamos con pautas genéricas. Primero <strong>valoramos tu caso</strong>, entendemos cómo estás y <strong>ajustamos el ejercicio a ti, no tú al ejercicio.</strong>',
          'No te vamos a exigir de más porque sí. Nuestro objetivo es ayudarte a <strong>moverte con criterio y seguridad, para que el ejercicio sume</strong> dentro del proceso en lugar de convertirse en una carga más.',
          'Si esta es una de las dudas que te frenan, podemos orientarte antes de empezar.'
        ],
        cta: 'Cuéntanos tu caso',
        icon: icons.shield
      },
      {
        q: '¿El ejercicio puede ayudarme con la <strong>fatiga oncológica?</strong>',
        a: [
          'Sí. El ejercicio adaptado puede ayudar a muchas personas con cáncer a manejar mejor la <strong>fatiga oncológica</strong>, especialmente cuando se ajusta a su nivel de energía, síntomas y momento del tratamiento.',
          'La fatiga oncológica no es simplemente estar cansado. A veces aparece aunque hayas descansado, y puede hacer que <strong>tareas normales</strong> —caminar, ducharte, salir de casa o subir unas escaleras— se sientan <strong>más pesadas de lo habitual.</strong>',
          'No significa que el cansancio desaparezca de golpe, ni que todos los días vayas a sentirte igual. Pero con una pauta bien ajustada, el ejercicio puede ayudarte a conservar <strong>fuerza</strong>, tolerar mejor el <strong>esfuerzo</strong> y sentir que recuperas algo de <strong>control</strong> sobre tu cuerpo.',
          'Si la fatiga te está limitando, podemos ayudarte a valorar por dónde empezar.'
        ],
        cta: 'Cuéntanos tu caso',
        icon: icons.battery
      },
      {
        q: '¿Necesito la <strong>derivación de mi oncólogo</strong> para empezar este programa de ejercicio?',
        a: [
          'No es necesario. Aquí lo importante no es que tu oncólogo conozca nuestro programa, sino que el ejercicio esté bien adaptado a tu situación clínica real y se ajuste a tu día a día.',
          'En la valoración inicial <strong>revisamos la información médica</strong> que tengas disponible: informes, analíticas, PET-TAC, electrocardiogramas, pruebas recientes, medicación e indicaciones específicas de tu equipo médico.',
          'Además, cuando sea necesario y posible, y siempre con tu autorización, <strong>podemos coordinarnos con tu oncólogo/a para compartir tu evolución</strong> y ajustar mejor el plan según el momento del tratamiento: quimioterapia, inmunoterapia, radioterapia o cirugía.',
          'La idea es formar un pequeño <strong>equipo alrededor de ti</strong>: que oncología tenga información útil sobre tu evolución y que nosotros podamos adaptar el ejercicio a lo que esté ocurriendo en tu tratamiento.',
          'Si quieres que revisemos tu situación antes de empezar, puedes escribirnos {{reviewLink}}.'
        ],
        icon: icons.clipboard
      },
      {
        q: '¿El ejercicio físico <strong>sustituye al tratamiento médico</strong> contra el cáncer?',
        a: [
          'No. Nuestro programa no sustituye a la oncología ni a la medicación, la quimioterapia, la radioterapia, la cirugía, la inmunoterapia ni ningún tratamiento indicado por tu equipo médico.',
          'No tienes que elegir entre el tratamiento médico o hacer ejercicio. <strong>Puedes hacer las dos cosas a la vez</strong>, porque cada una tiene su papel.',
          'El tratamiento oncológico se dirige contra la enfermedad. El ejercicio adaptado busca <strong>ayudarte a cuidar el resto</strong>: tus músculos, tu energía, tu movilidad, tu sistema inmune, tu metabolismo, tu tolerancia al esfuerzo y tu autonomía.',
          'La idea es <strong>crear sinergia</strong>, es decir, que el tratamiento médico haga su parte contra el cáncer y que el ejercicio —junto con otros pilares como la nutrición, el descanso y la gestión emocional— ayude a que tu cuerpo llegue al proceso en las mejores condiciones posibles dentro de tu situación.',
          'Si quieres saber cómo podríamos ayudarte sin interferir con tu tratamiento, puedes escribirnos {{writeLink}}.'
        ],
        icon: icons.stethoscope
      },
      {
        q: '¿La valoración es <strong>presencial</strong> o todo es <strong>online?</strong>',
        a: [
          '<strong>La valoración inicial</strong> la hacemos <strong>de forma presencial</strong> en tu casa, para conocerte bien antes de pautar ejercicio. En esa primera visita revisamos tu situación, tus síntomas, tus limitaciones, el momento del proceso oncológico y tu punto de partida físico.',
          'Después, el <strong>seguimiento del programa</strong> es principalmente <strong>online</strong>. Esto nos permite ajustar mejor el ejercicio a tu energía, síntomas y horarios, sin añadir más desplazamientos innecesarios.',
          'Mucha gente piensa que online significa distante. En nuestro programa Empenta lo usamos justo para lo contrario: para poder estar más pendientes de <strong>cómo evolucionas entre una visita y otra.</strong>',
          'Antes de empezar, te explicamos cómo sería el proceso en tu caso.'
        ],
        cta: 'Cuéntanos tu caso',
        icon: icons.home
      },
      {
        q: '¿Y si tengo <strong>dudas</strong> o no se me da bien la <strong>tecnología?</strong>',
        a: [
          '<strong>No estarás solo/a.</strong> Durante el proceso tendrás acompañamiento para resolver dudas, ajustar el ejercicio y revisar cómo vas evolucionando.',
          'Si no sabes si estás haciendo bien un ejercicio, si una semana tienes más fatiga, si aparece algún dolor o si algo te preocupa, <strong>no tienes que quedarte con la duda.</strong>',
          'Y si la tecnología no se te da bien, tampoco pasa nada. Te lo explicamos <strong>paso a paso</strong> y usamos <strong>herramientas sencillas.</strong> No necesitas dominar ninguna aplicación para poder empezar. Y si al principio necesitas que te ayude un familiar, puede participar sin ningún problema.',
          'La parte online no está pensada para complicarte aún más la vida, sino para poder <strong>acompañarte mejor sin obligarte a desplazarte más.</strong>',
          'Si esta es una de las cosas que te frenan, lo vemos contigo desde el principio para ponértelo lo más fácil posible.'
        ],
        cta: 'Cuéntanos tu caso',
        icon: icons.chat
      },
      {
        q: '¿Puedo hacer ejercicio si tengo <strong>metástasis, dolor o anemia</strong> por el cáncer?',
        a: [
          '<strong>Precisamente por eso no damos pautas genéricas.</strong>',
          'Si tienes dolor, anemia, metástasis óseas, bajada importante de defensas, neuropatía u otros efectos secundarios del tratamiento, el ejercicio no se elimina automáticamente, pero sí <strong>debe adaptarse con más precisión.</strong>',
          'En situaciones como metástasis óseas, anemia importante o dolor nuevo, puede ser necesaria una <strong>valoración médica</strong> antes de empezar o continuar determinados ejercicios. Y si aparecen fiebre u otros síntomas agudos, lo prioritario es consultar con tu <strong>equipo médico</strong> antes de entrenar.',
          'En algunos casos habrá que bajar la intensidad. En otros, cambiar el tipo de ejercicio, reducir la duración, modificar posiciones o evitar ciertos movimientos. Y en momentos concretos, puede tener sentido pausar, priorizar movilidad suave o centrarnos solo en mantener actividad básica.',
          'No se trata de forzar ni de entrenar pase lo que pase. Se trata de encontrar la forma más <strong>segura, útil y realista</strong> de moverte según tu situación actual.',
          'Si tienes dudas sobre tu caso concreto, puedes explicarnos tu situación {{situationLink}}.'
        ],
        // TODO: escribir la respuesta corta directa; [CA-revisar] para CA.
        short: '',
        icon: icons.gear
      },
      {
        q: '<strong>¿Cuándo empezar a hacer ejercicio:</strong> durante o después del tratamiento del cáncer?',
        a: [
          'En general, si tu situación lo permite, suele tener más sentido <strong>empezar poco a poco durante el tratamiento oncológico</strong> que esperar al momento perfecto.',
          'Muchas veces ese momento perfecto tarda mucho en llegar. Y mientras tanto, pueden pasar semanas o meses en los que podrías haber empezado a moverte, aunque fuera poco, para conservar mejor tu <strong>fuerza, movilidad, energía y autonomía.</strong>',
          'Siempre empezamos conservadores, con <strong>una dosis adaptada a ti.</strong> En algunas situaciones puede ser necesario esperar, modificar el ejercicio o consultar previamente con tu equipo médico. Por eso valoramos tu caso y decidimos qué tiene sentido para ti.',
          'Si no sabes si es buen momento para empezar, puedes preguntarnos {{askLink}}.'
        ],
        icon: icons.hourglass
      },
      {
        q: '¿Qué pasa si <strong>nunca he hecho ejercicio</strong> y me diagnostican cáncer?',
        a: [
          'No pasa nada. Nuestro programa Empenta también está pensado para personas que <strong>nunca han hecho ejercicio</strong> o que llevan mucho tiempo sin moverse.',
          'A muchas personas les sobran las ganas y les falta saber <strong>qué hacer, cuánto hacer o cómo empezar sin miedo.</strong> Y cuando todo parece demasiado confuso, es fácil bloquearse y acabar sin hacer nada.',
          'Por eso no buscamos que lo hagas perfecto desde el primer día. Primero entendemos tu punto de partida, te explicamos cómo funciona todo y empezamos con una <strong>dosis asumible para ti.</strong>',
          'Si partes de cero, puedes contarnos tu caso {{caseLink}} y vemos si este programa encaja contigo.'
        ],
        icon: icons.steps
      },
      {
        q: '¿Qué pasa si una semana <strong>me encuentro peor?</strong>',
        a: [
          'Si una semana te encuentras peor, <strong>nos avisas y ajustamos el plan.</strong> No tienes que esperar a la siguiente cita para saber qué hacer, qué reducir o qué evitar.',
          'Durante el tratamiento hay semanas mejores y semanas más difíciles. Por eso el ejercicio <strong>no puede ser rígido.</strong>',
          'Si tienes más fatiga, dolor, mal descanso, efectos secundarios o menos energía, bajamos la carga, modificamos los ejercicios o cambiamos el objetivo de esa semana. Ya <strong>volveremos a progresar cuando tu cuerpo esté preparado.</strong>',
          'La idea no es que tú encajes en una rutina cerrada, sino que <strong>el plan encaje contigo.</strong> Nuestro objetivo es que puedas seguir avanzando sin sentir que estás fallando cada vez que tienes una semana complicada. Así que no te preocupes, iremos ajustando el plan a cómo estés cada semana.'
        ],
        cta: 'Cuéntanos tu caso',
        icon: icons.refresh
      }
    ]
  }
};

const caProgram = {
  meta: {
    title: 'Programa Empenta: exercici oncològic a Mallorca | Eima Salut',
    description: "Programa d’exercici adaptat per a persones amb càncer a Mallorca. Valoració inicial, pla personalitzat i seguiment continu durant 12 setmanes.",
    ogTitle: 'Com funciona Empenta | Eima Salut',
    ogDescription: "Coneix com funciona Empenta: exercici adaptat, seguiment i ajustos segons el tractament, la fatiga i la resposta de cada persona.",
    imageAlt: 'Eima Salut — Programa Empenta d’exercici oncològic'
  },
  hero: {
    eyebrow:
      'Servei especialitzat de fisioteràpia oncològica i exercici físic a domicili a Mallorca.',
    srTitle:
      'Servei especialitzat de fisioteràpia oncològica i exercici físic a domicili a Mallorca. Menys efectes secundaris durant i després del càncer',
    phrases: ['Més vitalitat', 'Més força', 'Menys efectes secundaris'],
    line1: 'durant i després',
    line2: 'del càncer',
    desktopParagraph: [
      'Ajudam persones amb càncer a recuperar la seva vitalitat',
      'i a reduir l’impacte dels efectes secundaris en el seu dia a dia',
      'amb el nostre <strong class="font-semibold">programa de 12 setmanes</strong>.'
    ],
    mobileParagraph:
      'Ajudam persones amb càncer a recuperar la seva vitalitat i a reduir l’impacte dels efectes secundaris en el seu dia a dia amb el nostre <strong class="font-semibold">programa de 12 setmanes</strong>.',
    cta: 'Parlem del teu cas'
  },
  steps: {
    headingPrefix: 'Com funciona',
    headingHighlight: 'Empenta',
    intro:
      'Un procés de 12 setmanes perquè no hagis d’improvisar què fer, quant fer ni estar pensant tot el temps si ho estàs fent bé.',
    badge: 'Programa de 12 setmanes',
    sideParagraphs: [
      'No treballam amb sessions soltes. <strong>És un acompanyament</strong> estructurat per ajudar-te a començar o reprendre l’exercici amb seguretat.',
      'On valoram el teu punt de partida, dissenyam un pla progressiu i l’adaptam segons com vas evolucionant.'
    ],
    items: [
      {
        number: '1',
        title: 'Ens expliques el teu cas',
        body:
          'Començam amb una <strong>breu telefonada</strong> per entendre la teva situació i veure si Empenta et pot ajudar de veritat. Si veim que sí, t’enviam un formulari inicial per recollir la <strong>informació important abans de començar</strong>.',
        icon: 'call'
      },
      {
        number: '2',
        title: 'Feim una valoració inicial a ca teva',
        body:
          'Venim al teu domicili per conèixer-te bé i <strong>valorar des d’on partim</strong>. Revisam la teva història, els teus símptomes, el moment del procés oncològic en què et trobes (quimioteràpia, radioteràpia, immunoteràpia, postcirurgia, etc.) i la teva condició física actual per <strong>ajustar el pla a tu des del principi</strong>.',
        icon: 'home'
      },
      {
        number: '3',
        title: 'Preparam el terreny per començar bé',
        body:
          'Abans d’arrencar de veritat, no cercam que ho facis perfecte. T’explicam <strong>com funciona el programa</strong>, com registrar l’activitat a l’app i com començar a poc a poc per arribar preparat/ada a la primera setmana real.',
        icon: 'phone'
      },
      {
        number: '4',
        title: 'Comences amb un pla adaptat a tu',
        body:
          'Dissenyam un pla d’exercici ajustat a la teva situació actual. Prioritzam una dosi assumible per a tu i l’anam adaptant segons <strong>la teva tolerància, els teus símptomes i la teva evolució</strong>.',
        icon: 'checklist'
      },
      {
        number: '5',
        title: 'T’acompanyam en línia',
        body:
          'Durant el programa feim <strong>seguiment online continu</strong>, ajustam la pauta segons com et trobes i recollim dades per valorar la teva evolució amb criteri. Si ho autoritzes, podrem <strong>compartir aquesta informació amb el teu oncòleg/òloga</strong> o equip mèdic perquè també tengui una visió clara del teu progrés.',
        icon: 'support'
      }
    ],
    closing:
      'Perquè <strong>el teu cos canvia</strong> setmana a setmana. I <strong>el pla també</strong> ho ha de fer.',
    cta: 'Explica’ns el teu cas'
  },
  slogan1: {
    topHtml: 'La <strong>medicina</strong> se centrarà que visquis <span class="slogan-accent">més.</span>',
    bottomHtml: '<strong>Nosaltres</strong>, que visquis <span class="slogan-accent">millor.</span>'
  },
  fit: {
    eyebrow: 'Si tenc càncer o he passat un càncer',
    titlePrefix: 'Com sé si',
    titleHighlight: 'el programa és per a mi?',
    yesTitle: 'Això encaixa amb tu si...',
    noTitle: 'Això <span class="font-bold">NO</span> encaixa amb tu si...',
    yesItems: [
      'T’han dit que t’aniria bé fer exercici, però no saps ben bé per on començar.',
      'Et notes amb menys força, menys energia o més inseguretat des del diagnòstic i els tractaments.',
      'Vols recuperar <em>coses normals</em> com: pujar escales, dur la compra o jugar amb els teus fills/nets.',
      'Cerques una guia clara i un seguiment real per no anar a cegues.'
    ],
    noItems: [
      'Cerques sessions soltes sense implicar-te en el que fas fora d’elles.',
      'No vols reservar un mínim de temps al dia per moure’t pel teu compte.',
      'Esperes millorar sense constància, sense adaptació i sense revisar hàbits.',
      'Prefereixes una solució passiva en lloc de participar en el teu procés.'
    ]
  },
  doubtCta: {
    text: 'Encara dubtes de si podem ajudar-te?',
    cta: 'Explica’ns el teu cas'
  },
  slogan2: {
    topHtml:
      "La teva <span class='slogan-accent'>salut</span> i el teu <span class='slogan-accent'>temps</span> són el <br class='parallax-mobile-break' /><strong>més valuós</strong> que tens.",
    bottomHtml:
      'Amb el nostre programa <strong>Empenta</strong>, cuidaràs <span class="slogan-accent">ambdós.</span>'
  },
  faq: {
    eyebrow: 'Preguntes freqüents',
    titleHighlight: 'Dubtes habituals',
    titleRest: 'sobre',
    titleProgram: 'el nostre programa',
    bottomText: 'Encara tens dubtes?',
    bottomCta: 'Escriu-nos',
    faqs: [
      {
        q: 'És segur <strong>fer exercici</strong> durant els tractaments del càncer?',
        a: [
          'En la majoria de casos, <strong>sí.</strong> Fer exercici durant el tractament oncològic pot ser segur quan està <strong>adaptat</strong> a la teva situació, als teus símptomes i al moment del tractament.',
          'Per això, amb el nostre programa Empenta no treballam amb pautes genèriques. Primer <strong>valoram el teu cas</strong>, entenem com estàs i <strong>ajustam l’exercici a tu, no tu a l’exercici.</strong>',
          'No t’exigirem més del compte perquè sí. El nostre objectiu és ajudar-te a <strong>moure’t amb criteri i seguretat, perquè l’exercici sumi</strong> dins el procés en lloc de convertir-se en una càrrega més.',
          'Si aquest és un dels dubtes que et frenen, et podem orientar abans de començar.'
        ],
        cta: 'Vull saber si això encaixa amb mi',
        icon: icons.shield
      },
      {
        q: 'L’exercici em pot ajudar amb la <strong>fatiga oncològica?</strong>',
        a: [
          'Sí. L’exercici adaptat pot ajudar moltes persones amb càncer a gestionar millor la <strong>fatiga oncològica</strong>, especialment quan s’ajusta al seu nivell d’energia, als seus símptomes i al moment del tractament.',
          'La fatiga oncològica no és simplement estar cansat. A vegades apareix encara que hagis descansat, i pot fer que <strong>tasques normals</strong> —caminar, dutxar-te, sortir de casa o pujar unes escales— se sentin <strong>més pesades de l’habitual.</strong>',
          'No significa que el cansament desaparegui de cop, ni que tots els dies t’hagis de sentir igual. Però amb una pauta ben ajustada, l’exercici pot ajudar-te a conservar <strong>força</strong>, tolerar millor l’<strong>esforç</strong> i sentir que recuperes una mica de <strong>control</strong> sobre el teu cos.',
          'Si la fatiga t’està limitant, podem ajudar-te a valorar per on començar.'
        ],
        cta: 'Vull orientació per començar',
        icon: icons.battery
      },
      {
        q: 'Necessit la <strong>derivació del meu oncòleg</strong> per començar aquest programa d’exercici?',
        a: [
          'No és necessari. Aquí el que importa no és que el teu oncòleg conegui el nostre programa, sinó que l’exercici estigui ben adaptat a la teva situació clínica real i s’ajusti al teu dia a dia.',
          'A la valoració inicial <strong>revisam la informació mèdica</strong> que tenguis disponible: informes, analítiques, PET-TAC, electrocardiogrames, proves recents, medicació i indicacions específiques del teu equip mèdic.',
          'A més, quan sigui necessari i possible, i sempre amb la teva autorització, <strong>ens podem coordinar amb el teu oncòleg o oncòloga per compartir la teva evolució</strong> i ajustar millor el pla segons el moment del tractament: quimioteràpia, immunoteràpia, radioteràpia o cirurgia.',
          'La idea és formar un petit <strong>equip al teu voltant</strong>: que oncologia tengui informació útil sobre la teva evolució i que noltros puguem adaptar l’exercici al que passi durant el teu tractament.',
          'Si vols que revisem la teva situació abans de començar, ens pots escriure {{reviewLink}}.'
        ],
        icon: icons.clipboard
      },
      {
        q: 'L’exercici físic <strong>substitueix el tractament mèdic</strong> contra el càncer?',
        a: [
          'No. El nostre programa no substitueix l’oncologia ni la medicació, la quimioteràpia, la radioteràpia, la cirurgia, la immunoteràpia ni cap tractament indicat pel teu equip mèdic.',
          'No has de triar entre el tractament mèdic i fer exercici. <strong>Pots fer totes dues coses alhora</strong>, perquè cadascuna té el seu paper.',
          'El tractament oncològic actua contra la malaltia. L’exercici adaptat cerca <strong>ajudar-te a cuidar la resta</strong>: els músculs, l’energia, la mobilitat, el sistema immunitari, el metabolisme, la tolerància a l’esforç i l’autonomia.',
          'La idea és <strong>crear sinergia</strong>, és a dir, que el tractament mèdic faci la seva part contra el càncer i que l’exercici —juntament amb altres pilars com la nutrició, el descans i la gestió emocional— ajudi el teu cos a afrontar el procés en les millors condicions possibles dins la teva situació.',
          'Si vols saber com et podríem ajudar sense interferir en el teu tractament, ens pots escriure {{writeLink}}.'
        ],
        icon: icons.stethoscope
      },
      {
        q: 'La valoració és <strong>presencial</strong> o tot és <strong>online?</strong>',
        a: [
          '<strong>La valoració inicial</strong> la feim <strong>de manera presencial</strong> a ca teva, per conèixer-te bé abans de pautar exercici. En aquesta primera visita revisam la teva situació, els teus símptomes, les teves limitacions, el moment del procés oncològic i el teu punt de partida físic.',
          'Després, el <strong>seguiment del programa</strong> és principalment <strong>online</strong>. Això ens permet ajustar millor l’exercici a la teva energia, als teus símptomes i als teus horaris, sense afegir més desplaçaments innecessaris.',
          'Molta gent pensa que online significa distant. Amb el nostre programa Empenta ho usam just per al contrari: per poder estar més pendents de <strong>com evoluciones entre una visita i una altra.</strong>',
          'Abans de començar, t’explicam com seria el procés en el teu cas.'
        ],
        cta: 'Vull que m’expliqueu el procés',
        icon: icons.home
      },
      {
        q: 'I si tenc <strong>dubtes</strong> o no se’m dona bé la <strong>tecnologia?</strong>',
        a: [
          '<strong>No estaràs tot sol o tota sola.</strong> Durant el procés t’acompanyarem per resoldre dubtes, ajustar l’exercici i revisar com vas evolucionant.',
          'Si no saps si fas bé un exercici, si una setmana tens més fatiga, si apareix qualque dolor o si hi ha res que et preocupa, <strong>no t’has de quedar amb el dubte.</strong>',
          'I si la tecnologia no se’t dona bé, tampoc passa res. T’ho explicam <strong>passa a passa</strong> i usam <strong>eines senzilles.</strong> No has de dominar cap aplicació per començar. I si al principi necessites que t’ajudi un familiar, pot participar sense cap problema.',
          'La part en línia no està pensada per complicar-te encara més la vida, sinó per poder <strong>acompanyar-te millor sense obligar-te a fer més desplaçaments.</strong>',
          'Si aquesta és una de les coses que et frenen, ho miram amb tu des del principi per posar-t’ho tan fàcil com puguem.'
        ],
        cta: 'Vull resoldre els meus dubtes',
        icon: icons.chat
      },
      {
        q: 'Puc fer exercici si tenc <strong>metàstasi, dolor o anèmia</strong> pel càncer?',
        a: [
          '<strong>Precisament per això no donam pautes genèriques.</strong>',
          'Si tens dolor, anèmia, metàstasis òssies, una baixada important de defenses, neuropatia o altres efectes secundaris del tractament, l’exercici no s’elimina automàticament, però sí que <strong>s’ha d’adaptar amb més precisió.</strong>',
          'En alguns casos caldrà baixar la intensitat. En altres, canviar el tipus d’exercici, reduir la durada, modificar posicions o evitar certs moviments. I en moments concrets, pot tenir sentit pausar, prioritzar mobilitat suau o centrar-nos només a mantenir activitat bàsica.',
          'No es tracta de forçar ni d’entrenar passi el que passi. Es tracta de trobar la manera més <strong>segura, útil i realista</strong> de moure’t segons la teva situació actual.',
          'Si tens dubtes sobre el teu cas concret, ens pots explicar la teva situació {{situationLink}}.'
        ],
        // TODO: escribir la respuesta corta directa; [CA-revisar] para CA.
        short: '',
        icon: icons.gear
      },
      {
        q: '<strong>Quan he de començar a fer exercici:</strong> durant o després del tractament del càncer?',
        a: [
          'En general, si la teva situació ho permet, sol tenir més sentit <strong>començar a poc a poc durant el tractament oncològic</strong> que esperar el moment perfecte.',
          'Moltes vegades aquest moment perfecte tarda molt a arribar. I mentrestant poden passar setmanes o mesos en què ja t’hauries pogut començar a moure, encara que fos poc, per conservar millor la <strong>força, la mobilitat, l’energia i l’autonomia.</strong>',
          'Sempre començam amb prudència, amb <strong>una dosi adaptada a tu.</strong> <strong>En algunes situacions pot ser necessari esperar, modificar l’exercici o consultar abans amb el teu equip mèdic. Per això valoram el teu cas i decidim què té sentit per a tu.</strong>',
          'Si no saps si és un bon moment per començar, ens ho pots demanar {{askLink}}.'
        ],
        icon: icons.hourglass
      },
      {
        q: 'Què passa si <strong>mai he fet exercici</strong> i em diagnostiquen càncer?',
        a: [
          'No passa res. El nostre programa Empenta també està pensat per a persones que <strong>mai han fet exercici</strong> o que fa molt de temps que no es mouen.',
          'A moltes persones els sobren les ganes i els falta saber <strong>què fer, quant fer o com començar sense por.</strong> I quan tot sembla massa confús, és fàcil bloquejar-se i acabar sense fer res.',
          'Per això no cercam que ho facis perfecte des del primer dia. Primer entenem el teu punt de partida, t’explicam com funciona tot i començam amb una <strong>dosi assumible per a tu.</strong>',
          'Si parteixes de zero, ens pots contar el teu cas {{caseLink}} i veim si aquest programa encaixa amb tu.'
        ],
        icon: icons.steps
      },
      {
        q: 'Què passa si una setmana <strong>em trob pitjor?</strong>',
        a: [
          'Si una setmana et trobes pitjor, <strong>ens avises i ajustam el pla.</strong> No has d’esperar a la següent cita per saber què fer, què reduir o què evitar.',
          'Durant el tractament hi ha setmanes millors i setmanes més difícils. Per això l’exercici <strong>no pot ser rígid.</strong>',
          'Si tens més fatiga, dolor, mal descans, efectes secundaris o menys energia, baixam la càrrega, modificam els exercicis o canviam l’objectiu d’aquella setmana. <strong>Ja tornarem a progressar quan el teu cos estigui preparat.</strong>',
          'La idea no és que tu encaixis en una rutina tancada, sinó que <strong>el pla encaixi amb tu.</strong> El nostre objectiu és que puguis continuar avançant sense sentir que estàs fallant cada vegada que tens una setmana complicada. Així que no et preocupis, anirem ajustant el pla a com et trobis cada setmana.'
        ],
        cta: 'Vull saber com seria el meu pla',
        icon: icons.refresh
      }
    ]
  }
};

const enProgram = {
  meta: {
    title: 'Empenta Programme: oncology exercise in Mallorca | Eima Salut',
    description: "Adapted exercise programme for people with cancer in Mallorca. Initial assessment, personalised plan and ongoing support throughout 12 weeks.",
    ogTitle: 'How Empenta works | Eima Salut',
    ogDescription: "Discover how Empenta works: adapted exercise, ongoing support and adjustments based on treatment, fatigue and each person’s response.",
    imageAlt: 'Eima Salut - Empenta oncology exercise programme'
  },
  hero: {
    eyebrow:
      'Home-based oncology physiotherapy and exercise support in Mallorca.',
    srTitle:
      'Specialist oncology physiotherapy and physical exercise service at home in Mallorca. Fewer side effects during and after cancer',
    phrases: ['More vitality', 'More strength', 'Fewer side effects'],
    line1: 'during and after',
    line2: 'cancer',
    desktopParagraph: [
      'We help people with cancer rebuild strength, energy and',
      'confidence through a <strong class="font-semibold">12-week programme</strong> adapted',
      'to their treatment, symptoms and daily life.'
    ],
    mobileParagraph:
      'We help people with cancer rebuild strength, energy and confidence through a <strong class="font-semibold">12-week programme</strong> adapted to their treatment, symptoms and daily life.',
    cta: 'Talk to us about your situation'
  },
  steps: {
    headingPrefix: 'How',
    headingHighlight: 'Empenta',
    headingSuffix: 'works',
    intro:
      'A 12-week process so you do not have to improvise what to do, how much to do, or keep wondering all the time whether you are doing it right or not.',
    badge: '12-week programme',
    sideParagraphs: [
      'We do not work through isolated sessions. <strong>It is a structured support process</strong> to help you start or return to exercise safely.',
      'We assess your starting point, build a progressive plan and adapt it as your body changes.'
    ],
    items: [
      {
        number: '1',
        title: 'We listen first',
        body:
          'We start with a <strong>short phone call</strong> to understand your situation and see whether Empenta can truly help you. If it is, we’ll send you a short form so we can understand the <strong>key details before we begin</strong>.',
        icon: 'call'
      },
      {
        number: '2',
        title: 'Initial assessment at your home',
        body:
          'We visit you at home to understand your situation properly and <strong>assess your starting point</strong>. We review your medical history, symptoms, treatment stage (chemotherapy, radiotherapy, immunotherapy, post-surgery, etc.) and current physical capacity so the <strong>plan is built around you from the start</strong>.',
        icon: 'home'
      },
      {
        number: '3',
        title: 'We set you up properly before you begin',
        body:
          'Before the first real week, the goal is not perfection. We explain <strong>how the programme works</strong>, how to use the app and how to start gradually, so you feel ready for the first week.',
        icon: 'phone'
      },
      {
        number: '4',
        title: 'You start with a plan adapted to you',
        body:
          'We design an exercise plan tailored to your current situation. We prioritise a level that feels manageable for you. We adapt it according to <strong>your tolerance, symptoms and progress</strong>.',
        icon: 'checklist'
      },
      {
        number: '5',
        title: 'We support you online',
        body:
          'Throughout the programme, we provide <strong>online follow-up</strong>, adjust your plan based on how you feel and track your progress with clear criteria. With your permission, we can <strong>share useful progress updates</strong> with your oncologist or medical team.',
        icon: 'support'
      }
    ],
    closing:
      'Your <strong>body changes</strong> week by week. Your <strong>plan</strong> should too.',
    cta: 'Tell us what’s going on'
  },
  slogan1: {
    topHtml: 'Medicine will focus on helping you live <span class="slogan-accent">longer.</span>',
    bottomHtml: '<strong>We</strong> focus on helping you live <span class="slogan-accent">better.</span>'
  },
  fit: {
    eyebrow: 'If I have or have had cancer',
    titlePrefix: 'How do I know if this',
    titleHighlight: 'programme is for me?',
    yesTitle: 'This is right for you if...',
    noTitle: 'This <span class="font-bold">is NOT</span> right for you if...',
    yesItems: [
      "You've been told that exercise would be good for you, but you don't really know where to start.",
      'You feel weaker, more tired or less confident since diagnosis or treatment.',
      'You want to get back to <em>everyday life</em>: climbing stairs, carrying shopping bags or playing with your family.',
      'You want clear guidance and real support, instead of guessing on your own.'
    ],
    noItems: [
      'You’re only looking for occasional sessions and don’t want to do anything between them.',
      'You don’t want to set aside a small amount of time to move on your own.',
      'You expect progress without consistency, adaptation or follow-up.',
      'You prefer a passive fix rather than taking part in your recovery.'
    ]
  },
  doubtCta: {
    text: 'Still unsure whether Empenta is right for you?',
    cta: 'Tell us what’s going on'
  },
  slogan2: {
    topHtml:
      "Your <span class='slogan-accent'>health</span> and your <span class='slogan-accent'>time</span> are the <br class='parallax-mobile-break' /><strong>most valuable</strong> things you have.",
    bottomHtml:
      'With our <strong>Empenta Programme</strong>, you will take care of <span class="slogan-accent">both.</span>'
  },
  faq: {
    eyebrow: 'Frequently asked questions',
    titleHighlight: 'Common questions',
    titleRest: 'about',
    titleProgram: 'our Programme',
    bottomText: 'Still have questions?',
    bottomCta: 'Write to us',
    faqs: [
      {
        q: 'Is it <strong>safe to exercise</strong> during cancer treatments?',
        a: [
          'In most cases, <strong>yes.</strong> Exercising during cancer treatment can be safe when it’s <strong>adapted</strong> to your situation, your symptoms and where you are in treatment.',
          'That’s why we don’t use generic exercise plans in our Empenta programme. First, we <strong>assess your situation</strong>, get to know how you’re feeling and <strong>build the exercise around you.</strong>',
          'We won’t push you harder for the sake of it. Our aim is to help you <strong>move safely and with guidance, so exercise supports you</strong> through treatment instead of becoming another burden.',
          'If this is one of the things holding you back, we can guide you before you start.'
        ],
        cta: 'I want to know if this is right for me',
        icon: icons.shield
      },
      {
        q: 'Can exercise help me with <strong>cancer-related fatigue?</strong>',
        a: [
          'Yes. Adapted exercise can help many people manage <strong>cancer-related fatigue</strong> better, especially when it is adjusted to their energy level, symptoms and treatment stage.',
          'Cancer-related fatigue is not the same as normal tiredness. Sometimes it appears even after you have rested, and it can make <strong>normal tasks</strong> - walking, showering, leaving the house or climbing stairs - feel <strong>heavier than usual.</strong>',
          'It doesn’t mean the fatigue will disappear overnight, or that every day will feel the same. With a well-adjusted plan, exercise can help you preserve <strong>strength</strong>, tolerate <strong>effort</strong> better and regain a sense of <strong>control</strong> over your body.',
          'If fatigue is limiting you, we can help you find a safe starting point.'
        ],
        cta: 'I want guidance to get started',
        icon: icons.battery
      },
      {
        q: 'Do I need a <strong>referral from my oncologist</strong> to start this exercise programme?',
        a: [
          'You don’t need a referral. What matters is whether the exercise is properly adapted to your clinical situation and fits into your day-to-day life, even if your oncologist hasn’t heard of our programme.',
          'At the initial assessment, we <strong>review any medical information</strong> you have available, including reports, blood tests, PET-CT scans, ECGs, recent tests, medication and specific advice from your medical team.',
          'When it’s needed and possible, and always with your permission, <strong>we can coordinate with your oncologist to share your progress</strong> and adjust the plan to where you are in treatment, whether that’s chemotherapy, immunotherapy, radiotherapy or surgery.',
          'The idea is to build a small <strong>team around you</strong> so your oncology team has useful information on your progress and we can adapt your exercise to what’s happening with your treatment.',
          'If you’d like us to review your situation before you start, you can write to us {{reviewLink}}.'
        ],
        icon: icons.clipboard
      },
      {
        q: 'Does physical exercise <strong>replace medical treatment</strong> for cancer?',
        a: [
          'No. Our programme does not replace oncology care, medication, chemotherapy, radiotherapy, surgery, immunotherapy or any treatment recommended by your medical team.',
          'You don’t have to choose between medical treatment and exercise. <strong>You can do both at the same time</strong>, because each has its own role.',
          'Cancer treatment targets the disease. Adapted exercise aims to <strong>help you look after the rest</strong>: your muscles, energy, mobility, immune system, metabolism, exercise tolerance and independence.',
          'The idea is for the two to <strong>work together</strong>. Medical treatment does its part against cancer, while exercise, alongside nutrition, rest and emotional support, helps your body cope with the process as well as possible for your situation.',
          'If you’d like to know how we could help without interfering with your treatment, you can write to us {{writeLink}}.'
        ],
        icon: icons.stethoscope
      },
      {
        q: 'Is the assessment <strong>in person</strong> or is everything <strong>online?</strong>',
        a: [
          '<strong>The initial assessment</strong> is done <strong>in person</strong> at your home, so we can get to know you well before prescribing exercise. In that first visit we review your situation, your symptoms, your limitations, the stage of the cancer process and your physical starting point.',
          'Afterwards, the <strong>programme follow-up</strong> is mainly <strong>online</strong>. This allows us to adjust your exercise around your energy, symptoms and schedule, without adding unnecessary travel.',
          'Many people think online means distant. In our Empenta programme, we use it for the opposite reason: to follow you more closely between visits.',
          'Before starting, we explain what the process would look like in your case.'
        ],
        cta: 'Show me the process',
        icon: icons.home
      },
      {
        q: 'What if I have <strong>questions</strong> or I’m not confident with <strong>technology?</strong>',
        a: [
          '<strong>You won’t be on your own.</strong> We’ll be there throughout to answer questions, adjust your exercise and review how you’re getting on.',
          'If you’re unsure whether you’re doing an exercise correctly, feel more tired one week, notice pain or have any concerns, <strong>you don’t have to figure it out on your own.</strong>',
          'If technology isn’t your thing, that’s fine too. We’ll explain everything <strong>step by step</strong> and use <strong>simple tools.</strong> You don’t need to know your way around any app to get started. A family member is welcome to help if you need support at first.',
          'The online part is there to <strong>make it easier for us to support you without asking you to travel more.</strong>',
          'If this is one of the things holding you back, we’ll work through it with you from the start to make it as easy as possible.'
        ],
        cta: 'I want to resolve my doubts',
        icon: icons.chat
      },
      {
        q: 'Can I exercise if I have <strong>metastases, pain or anaemia</strong> due to cancer?',
        a: [
          '<strong>That is exactly why we do not give generic plans.</strong>',
          'If you have pain, anaemia, bone metastases, a significant drop in defences, neuropathy or other side effects of treatment, exercise is not automatically ruled out, but it <strong>must be adapted with greater precision.</strong>',
          'In some cases we will need to lower the intensity. In others, change the type of exercise, reduce duration, modify positions or avoid certain movements. At certain times, it may make sense to pause, prioritise gentle mobility or focus only on basic activity.',
          'It is not about forcing yourself to train no matter what. It is about finding the <strong>safest, most useful and most realistic</strong> way to move according to your current situation.',
          'If you have doubts about your specific case, you can explain your situation to us {{situationLink}}.'
        ],
        // TODO: escribir la respuesta corta directa; [CA-revisar] para CA.
        short: '',
        icon: icons.gear
      },
      {
        q: '<strong>When should I start exercising:</strong> during or after cancer treatment?',
        a: [
          'In general, if your situation allows, it usually makes more sense to <strong>start gradually during cancer treatment</strong> than to wait for the perfect moment.',
          'That perfect moment can take a long time to come. In the meantime, weeks or months can pass when you could have started moving, even a little, to help maintain your <strong>strength, mobility, energy and independence.</strong>',
          'We always start cautiously, with <strong>an amount of exercise that’s right for you.</strong> <strong>In some situations, you may need to wait, modify exercise or consult your medical team beforehand. That is why we assess your case and decide what makes sense for you.</strong>',
          'If you’re not sure whether now is a good time to start, you can ask us {{askLink}}.'
        ],
        icon: icons.hourglass
      },
      {
        q: 'What happens if I have <strong>never exercised</strong> and I am diagnosed with cancer?',
        a: [
          'That’s completely fine. Our Empenta programme is also designed for people who <strong>have never exercised</strong> or haven’t been active for a long time.',
          'Many people are keen to get started but aren’t sure <strong>what to do, how much to do or how to start without feeling afraid.</strong> When it all feels confusing, it’s easy to get stuck and end up doing nothing.',
          'We don’t expect you to get it right on day one. First, we get to know your starting point, explain how everything works and start with <strong>an amount of exercise you can manage.</strong>',
          'If you’re starting from scratch, you can tell us about your situation {{caseLink}} and we’ll see whether this programme is right for you.'
        ],
        icon: icons.steps
      },
      {
        q: 'What happens if one week <strong>I feel worse?</strong>',
        a: [
          'If one week you feel worse, <strong>let us know and we’ll adjust the plan.</strong> You do not have to wait until the next appointment to know what to do, what to reduce or what to avoid.',
          'During treatment, some weeks are better and some are more difficult. That’s why exercise <strong>cannot be rigid.</strong>',
          "If you have more fatigue, pain, poor sleep, side effects or less energy, we lower the load, modify the exercises or change that week’s goal. <strong>We will progress again when your body is ready.</strong>",
          'The idea is not for you to fit into a fixed routine, but for <strong>the plan to fit you.</strong> Our goal is to help you keep moving forward without feeling that you’ve failed every time you have a difficult week. We’ll adjust the plan to how you’re feeling each week, so there’s no need to worry.'
        ],
        cta: 'See what my plan could look like',
        icon: icons.refresh
      }
    ]
  }
};

const programByLanguage = {
  es: esProgram,
  ca: caProgram,
  en: enProgram
};

export function getProgramCopy(language: Language) {
  const copy = programByLanguage[language] ?? esProgram;
  if (language === 'es') return copy;
  const review = programReview[language];
  return {
    ...copy,
    hero: {
      ...copy.hero,
      eyebrow: '',
      srTitle: language === 'ca'
        ? 'Més força, menys efectes secundaris i més vitalitat durant i després del càncer'
        : 'More strength, fewer side effects and more vitality during and after cancer',
      ...review.hero
    },
    fit: {
      ...copy.fit,
      noTitle: review.fit.noTitle,
      yesItems: copy.fit.yesItems.map((item, index) => index === 3 ? review.fit.positiveLast : item),
      noItems: review.fit.noItems
    },
    faq: {
      ...copy.faq,
      faqs: copy.faq.faqs.map((faq, index) => ({
        ...faq,
        ...(faq.cta ? { cta: review.hero.cta } : {}),
        a: index === 6 ? [...faq.a.slice(0, 2), review.medicalNote, ...faq.a.slice(2)]
          : faq.a
      }))
    },
    steps: {
      ...copy.steps, intro: review.intro, badge: review.badge, sideParagraphs: [review.side],
      items: copy.steps.items.map((item, i) => ({ ...item, body: review.bodies[i] }))
    }
  };
}
