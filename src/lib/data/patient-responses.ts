import type { Language } from '$lib/i18n/copy';

export type PatientCategory = 'difficult-day' | 'eima-adaptation' | 'progress';

export type PatientResponse = {
  id: string;
  category: PatientCategory;
  /** Only anonymised screenshots approved for the website belong here. */
  image: string;
  width: number;
  height: number;
  highlight: string;
  alt: string;
  lightMarkers?: boolean;
  /** Underline coordinates as percentages of the original screenshot. */
  underlines?: { x: number; y: number; width: number; height: number }[];
};

// Selected patient responses; each image appears in one narrative row only.
export const patientResponses: PatientResponse[] = [
  {
    id: 'acompanamiento-whatsapp', category: 'eima-adaptation',
    image: '/patient-responses/acompanamiento-whatsapp.png', width: 1170, height: 1178,
    highlight: 'Un gran acompañamiento, no solo ejercicio físico.',
    alt: 'Mensaje de paciente: Contactar con vosotros ha sido la mejor decisión que he tomado. Destaca el acompañamiento, el seguimiento diario, las explicaciones y los ánimos en su recuperación física y mental.',
    lightMarkers: true,
    underlines: [{ x: 7.1, y: 1.0, width: 66, height: 4.7 }, { x: 7.1, y: 6.6, width: 60, height: 4.8 }, { x: 60, y: 68.6, width: 8, height: 4.5 }, { x: 7.1, y: 74.0, width: 53, height: 4.5 }, { x: 7.1, y: 79.6, width: 62, height: 4.5 }, { x: 7.1, y: 85.2, width: 52, height: 4.5 }]
  },
  {
    id: 'acompanamiento-planificacion', category: 'eima-adaptation',
    image: '/patient-responses/acompanamiento-planificacion.jpg', width: 548, height: 216,
    highlight: 'La planificación y el seguimiento me son de gran ayuda, porque yo soy más desorganizada.',
    alt: 'Respuesta real de paciente: La planificación y el seguimiento me son de gran ayuda, porque yo soy más desorganizada.',
    underlines: [{ x: 4, y: 63, width: 90, height: 10 }, { x: 4, y: 78, width: 12, height: 10 }]
  },
  {
    id: 'progreso-fuerza-confianza', category: 'progress',
    image: '/patient-responses/progreso-fuerza-confianza.jpg', width: 545, height: 478,
    highlight: 'Mi cuerpo ha recuperado la fuerza y con ello yo he recuperado seguridad y confianza.',
    alt: 'Respuesta real de paciente: Mi cuerpo ha recuperado la fuerza y con ello yo he recuperado seguridad y confianza. Recuperar fuerza y tolerar de la mejor forma posible el tratamiento era lo que quería, y pienso que sí lo hemos conseguido.',
    underlines: [{ x: 91.5, y: 27.9, width: 5.7, height: 5 }, { x: 2.8, y: 34.1, width: 63.8, height: 5 }, { x: 38.5, y: 77.5, width: 47.5, height: 5 }, { x: 2.8, y: 83.7, width: 92.8, height: 5 }, { x: 2.8, y: 89.8, width: 53.2, height: 5 }]
  },
  {
    id: 'progreso-actividad-anterior', category: 'progress',
    image: '/patient-responses/progreso-actividad-anterior.jpg', width: 547, height: 331,
    highlight: 'Realizar la misma actividad física que antes del diagnóstico, esa es mi meta.',
    alt: 'Respuesta real de paciente: Su meta es realizar la misma actividad física que antes del diagnóstico; considera que lo están consiguiendo y que ya ha valido la pena.',
    underlines: [{ x: 3.5, y: 49.5, width: 86, height: 6.5 }, { x: 3.5, y: 58.6, width: 50.5, height: 6.5 }, { x: 40, y: 77, width: 54.5, height: 6.5 }, { x: 3.5, y: 86, width: 10, height: 6.5 }]
  },
  {
    id: 'progreso-fuerza-durante-tratamiento', category: 'progress',
    image: '/patient-responses/progreso-fuerza-durante-tratamiento.png', width: 1106, height: 531,
    highlight: 'Me encuentro muy bien durante el tratamiento y me parece irreal tener esta fuerza.',
    alt: 'Respuesta real de paciente en catalán: Se encuentra muy bien durante el tratamiento, salvo por la neuropatía; cree que aún pueden quedar momentos complicados y le parece irreal tener esta fuerza.',
    underlines: [{ x: 4, y: 38.7, width: 28.5, height: 7 }, { x: 92.5, y: 38.7, width: 4.2, height: 7 }, { x: 4, y: 50, width: 91.5, height: 7 }, { x: 4, y: 61.3, width: 19, height: 7 }, { x: 67.5, y: 72.5, width: 21, height: 7 }, { x: 4, y: 83.7, width: 46.5, height: 7 }]
  },
  {
    id: 'difficult-day-ten-hard-days',
    category: 'difficult-day',
    image: '/patient-responses/difficult-day-ten-hard-days.jpg',
    width: 989,
    height: 782,
    highlight: 'Han sido 10 días duros...ojalá ya empecemos a recuperar!!!!',
    alt: 'Respuesta real de paciente: esta semana le han condicionado mucho cansancio o falta de energía y náuseas, mareos o vértigo. Han sido 10 días duros...ojalá ya empecemos a recuperar!!!!',
    underlines: [{ x: 3.1, y: 83.1, width: 43.2, height: 4.8 }]
  },
  {
    id: 'progress-return-pilates',
    category: 'progress',
    image: '/patient-responses/progress-return-pilates.jpg',
    width: 986,
    height: 337,
    highlight: 'Volver a las clases de pilates.',
    alt: 'Respuesta de paciente sobre su pequeña victoria de la semana: volver a las clases de pilates.',
    underlines: [{ x: 3.4, y: 75.8, width: 56.6, height: 11 }]
  },
  {
    id: 'difficult-day-weak-fog',
    category: 'difficult-day',
    image: '/patient-responses/difficult-day-weak-fog.jpg',
    width: 937,
    height: 280,
    highlight: 'Muy débil y mucha “niebla”.',
    alt: 'Comentario de paciente: Hola. No he podido llegar ni a los 40 minutos. Muy débil y mucha niebla. No entiendo muy bien qué pasa, pero así va la cosa esta semana.',
    underlines: [
      { x: 86, y: 32, width: 10, height: 13 },
      { x: 3, y: 53, width: 46, height: 13 }
    ]
  },
  {
    "id": "difficult-day-2",
    "category": "difficult-day",
    "image": "/patient-responses/difficult-day-2.jpg",
    "underlines": [
      {"x": 26.332, "y": 88.09, "width": 20.603, "height": 6.17},
      {"x": 60.101, "y": 88.09, "width": 29.548, "height": 6.17}
    ],
    "width": 995,
    "height": 807,
    "highlight": "Todo el día sin energía y con asco y vómitos.",
    "alt": "Respuesta real de paciente: Todo el día sin energía y con asco y vómitos."
  },
  {
    "id": "difficult-day-4",
    "category": "difficult-day",
    "image": "/patient-responses/difficult-day-4.jpg",
    "underlines": [
      {"x": 30.409, "y": 75.33, "width": 37.787, "height": 6.44},
      {"x": 13.46, "y": 83.312, "width": 37.687, "height": 6.162}
    ],
    "width": 1003,
    "height": 779,
    "highlight": "Sensación de malestar todo el día, estómago duro sin ganas de comer.",
    "alt": "Respuesta real de paciente: Sensación de malestar todo el día, estómago duro sin ganas de comer."
  },
  {
    "id": "difficult-day-1",
    "category": "difficult-day",
    "image": "/patient-responses/difficult-day-1.jpg",
    "underlines": [
      {"x": 68.663, "y": 81.07, "width": 26.048, "height": 6.78},
      {"x": 3.693, "y": 89.02, "width": 51.896, "height": 6.78}
    ],
    "width": 1002,
    "height": 740,
    "highlight": "Hemos ido a caminar pero estaba muy cansada. He hecho lo que he podido.",
    "alt": "Respuesta real de paciente: Hemos ido a caminar pero estaba muy cansada. He hecho lo que he podido."
  },
  {
    "id": "difficult-day-5",
    "category": "difficult-day",
    "image": "/patient-responses/difficult-day-5.jpg",
    "underlines": [
      {"x": 12.463, "y": 86.368, "width": 77.567, "height": 4.876},
      {"x": 4.187, "y": 92.139, "width": 70.09, "height": 4.876}
    ],
    "width": 1003,
    "height": 1005,
    "highlight": "He estado en la cama con dolores abdominales. No tengo fuerzas para nada.",
    "alt": "Respuesta real de paciente: He estado en la cama con dolores abdominales. No tengo fuerzas para nada."
  },
  {
    "id": "difficult-day-6",
    "category": "difficult-day",
    "image": "/patient-responses/difficult-day-bad-day.jpg",
    "underlines": [
      {"x": 60.657, "y": 21.6, "width": 33.086, "height": 10.4},
      {"x": 3.075, "y": 36.5, "width": 27.359, "height": 10.4}
    ],
    "width": 943,
    "height": 394,
    "highlight": "Hoy no ha sido un buen día. Me he levantado muy mareado, me ha costado trabajar y sigo aún así.",
    "alt": "Respuesta real de paciente: Hoy no ha sido un buen día. Me he levantado muy mareado, me ha costado trabajar y sigo aún así. He podido solo caminar 45’ a no muy alto ritmo. No se si ya puedes ver los datos de la Whoop. Si no, te los paso."
  },
  {
    "id": "difficult-day-7",
    "category": "difficult-day",
    "image": "/patient-responses/difficult-day-mental-fog.jpg",
    "underlines": [
      {"x": 62.941, "y": 25.723, "width": 32.528, "height": 12.139},
      {"x": 4.23, "y": 43.2, "width": 24.068, "height": 11.3}
    ],
    "highlight": "Sigo con bastante “niebla” en la cabeza.",
    "alt": "Respuesta real de paciente: Caminata de la hora. Sigo con bastante “niebla” en la cabeza y quizás no voy suficientemente rápido, ya que estoy casi todo el rato en zona 0. Ojalá me vaya despejando.",
    "width": 993,
    "height": 346
  },
  {
    "id": "difficult-day-8",
    "category": "difficult-day",
    "image": "/patient-responses/difficult-day-8.png",
    "underlines": [
      {"x": 28.078, "y": 4.74, "width": 68.47, "height": 6.87}
    ],
    "width": 1072,
    "height": 780,
    "highlight": "Esta semana prácticamente no he podido entrenar.",
    "alt": "Respuesta real de paciente: Esta semana prácticamente no he podido entrenar."
  },
  {
    id: 'difficult-day-complicated-week',
    category: 'difficult-day',
    image: '/patient-responses/difficult-day-complicated-week.jpg',
    width: 1067,
    height: 393,
    underlines: [
      { x: 12.9, y: 51.1, width: 14.3, height: 10.2 },
      { x: 44.7, y: 51.1, width: 30.4, height: 10.2 },
      { x: 55.2, y: 66.4, width: 39.8, height: 10.2 },
      { x: 3.7, y: 81.7, width: 42.5, height: 10.2 }
    ],
    highlight: 'Semana más complicada. Hasta ayer viernes no me sentí más animada.',
    alt: 'Respuesta real de paciente: Esta semana fue algo más complicada. No puedo indicar un éxito. Realmente hasta ayer viernes no me sentí más animada.'
  },
  {
    "id": "eima-adaptation-1",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-1.jpg",
    "underlines": [
      {"x": 43.845, "y": 50.0, "width": 49.034, "height": 8.765},
      {"x": 3.255, "y": 61.753, "width": 44.049, "height": 8.765},
      {"x": 57.579, "y": 73.307, "width": 31.129, "height": 8.765},
      {"x": 3.357, "y": 85.06, "width": 76.094, "height": 8.765}
    ],
    "width": 983,
    "height": 502,
    "highlight": "Me encanta que sea un plan adaptable al día a día.",
    "alt": "Respuesta real de paciente: Me encanta que sea un plan adaptable al día a día."
  },
  {
    "id": "eima-adaptation-9",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-9.png",
    "underlines": [
      {"x": 3.474, "y": 46.552, "width": 51.174, "height": 7.586},
      {"x": 53.146, "y": 67.241, "width": 42.723, "height": 7.586},
      {"x": 3.286, "y": 77.586, "width": 33.146, "height": 7.586}
    ],
    "width": 1065,
    "height": 580,
    "highlight": "Me he sentido acompañada con las llamadas telefónicas.",
    "alt": "Respuesta real de paciente: Me he sentido acompañada con las llamadas telefónicas."
  },
  {
    "id": "eima-adaptation-3",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-3.jpg",
    "underlines": [
      {"x": 11.951, "y": 80.736, "width": 40.347, "height": 9.524}
    ],
    "width": 979,
    "height": 462,
    "highlight": "Creo que siempre que he tenido dudas, me las has resuelto al momento.",
    "alt": "Respuesta real de paciente: Creo que siempre que he tenido dudas, me las has resuelto al momento."
  },
  {
    "id": "eima-adaptation-2",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-2.jpg",
    "underlines": [
      {"x": 4.158, "y": 40.223, "width": 71.907, "height": 8.194},
      {"x": 47.566, "y": 72.626, "width": 49.087, "height": 8.194},
      {"x": 4.057, "y": 83.426, "width": 45.233, "height": 8.194}
    ],
    "width": 986,
    "height": 537,
    "highlight": "Me gusta saber lo que tengo que hacer al día siguiente.",
    "alt": "Respuesta real de paciente: Me gusta saber lo que tengo que hacer al día siguiente."
  },
  {
    "id": "eima-adaptation-11",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-11.jpg",
    "underlines": [
      {"x": 70.336, "y": 66.16, "width": 26.096, "height": 9.15},
      {"x": 3.058, "y": 76.52, "width": 43.425, "height": 9.15},
      {"x": 3.058, "y": 87.2, "width": 36.188, "height": 8.84}
    ],
    "width": 981,
    "height": 554,
    "highlight": "Agradezco de corazón la dedicación, porque es por mi bien y veo los resultados.",
    "alt": "Respuesta real de paciente: He de decir, que al principio casi te pillo manía, porque eres muy pesado, todos los días y a primera hora ya escribiendo, pero agradezco de corazón la dedicación, porque es por mi bien y veo los resultados."
  },
  {
    "id": "eima-adaptation-7",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-7.jpg",
    "underlines": [
      {"x": 3.301, "y": 66.491, "width": 15.655, "height": 11.609},
      {"x": 59.212, "y": 66.491, "width": 23.216, "height": 11.609},
      {"x": 3.195, "y": 82.058, "width": 92.119, "height": 11.609}
    ],
    "width": 939,
    "height": 379,
    "highlight": "El video me gustó mucho y me ayudó a entender por donde estoy y lo que me queda.",
    "alt": "Respuesta real de paciente: El video me gustó mucho y me ayudó a entender por donde estoy y lo que me queda."
  },
  {
    "id": "eima-adaptation-4",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-4.png",
    "underlines": [
      {"x": 65.983, "y": 75.993, "width": 27.027, "height": 7.599},
      {"x": 3.075, "y": 86.356, "width": 43.336, "height": 7.599}
    ],
    "width": 1073,
    "height": 579,
    "highlight": "La atención recibida, el trato individual para cada paciente, muy bueno.",
    "alt": "Respuesta real de paciente: La atención recibida, el trato individual para cada paciente, muy bueno."
  },
  {
    "id": "eima-adaptation-6",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-6.jpg",
    "underlines": [
      {"x": 38.012, "y": 65.414, "width": 56.352, "height": 11.028},
      {"x": 4.098, "y": 80.201, "width": 42.828, "height": 11.028}
    ],
    "width": 976,
    "height": 399,
    "highlight": "Saber que a diario alguien se preocupa de mi salud.",
    "alt": "Respuesta real de paciente: Saber que a diario alguien se preocupa de mi salud."
  },
  {
    "id": "eima-adaptation-8",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-8.jpg",
    "underlines": [
      {"x": 3.608, "y": 55.11, "width": 54.536, "height": 11.31}
    ],
    "highlight": "Lo dejo en manos de Jaime.",
    "alt": "Respuesta real de paciente: Lo dejo en manos de Jaime.",
    "width": 970,
    "height": 459
  },
  {
    "id": "eima-adaptation-10",
    "category": "eima-adaptation",
    "image": "/patient-responses/eima-adaptation-10.jpg",
    "underlines": [
      {"x": 2.778, "y": 54.88, "width": 87.551, "height": 8.103},
      {"x": 2.881, "y": 65.378, "width": 27.778, "height": 8.103}
    ],
    "width": 972,
    "height": 543,
    "highlight": "Tengo fe absoluta en que lo que hacemos es bueno para mi.",
    "alt": "Respuesta real de paciente: Tengo fe absoluta en que lo que hacemos es bueno para mi, así que estoy en tus manos para seguir al menos 3 meses más. Seguro que valdrá la pena."
  },
  {
    "id": "progress-12",
    "category": "progress",
    "image": "/patient-responses/progress-12.jpg",
    "underlines": [
      {"x": 76.653, "y": 31.618, "width": 15.702, "height": 5.145},
      {"x": 3.306, "y": 37.942, "width": 35.331, "height": 5.359},
      {"x": 3.306, "y": 80.493, "width": 16.529, "height": 5.145},
      {"x": 67.665, "y": 86.602, "width": 15.186, "height": 5.145},
      {"x": 3.306, "y": 92.819, "width": 29.959, "height": 5.359}
    ],
    "width": 968,
    "height": 933,
    "highlight": "He podido volver a seguir las rutinas establecidas y a sentirme «normal».",
    "alt": "Respuesta real de paciente: He podido volver a seguir las rutinas establecidas y a sentirme «normal»."
  },
  {
    "id": "progress-2",
    "category": "progress",
    "image": "/patient-responses/progress-2.jpg",
    "underlines": [
      {"x": 3.992, "y": 87.96, "width": 83.633, "height": 6.45}
    ],
    "width": 1002,
    "height": 803,
    "highlight": "Volver a hacer clase de estiramientos y ver que puedo volver a la rutina de antes del cáncer.",
    "alt": "Respuesta real de paciente: Volver a hacer clase de estiramientos y ver que puedo volver a la rutina de antes del cáncer."
  },
  {
    "id": "progress-3",
    "category": "progress",
    "image": "/patient-responses/progress-3.jpg",
    "underlines": [
      {"x": 3.553, "y": 84.4, "width": 64.8, "height": 4.8}
    ],
    "width": 985,
    "height": 834,
    "highlight": "He podido ir de viaje a buen ritmo y hacer todas las cosas que tenía planeadas.",
    "alt": "Respuesta real de paciente: He podido ir de viaje a buen ritmo y hacer todas las cosas que tenía planeadas."
  },
  {
    "id": "progress-9",
    "category": "progress",
    "image": "/patient-responses/progress-9.png",
    "underlines": [
      {"x": 4.044, "y": 48.317, "width": 87.684, "height": 12.981},
      {"x": 3.676, "y": 63.462, "width": 20.68, "height": 12.981}
    ],
    "width": 1088,
    "height": 416,
    "highlight": "Lograr salir a caminar todos los días, a pesar del tratamiento y las inyecciones.",
    "alt": "Respuesta real de paciente: Lograr salir a caminar todos los días, a pesar del tratamiento y las inyecciones."
  },
  {
    "id": "progress-1",
    "category": "progress",
    "image": "/patient-responses/progress-1.jpg",
    "underlines": [
      {"x": 3.154, "y": 37.402, "width": 89.013, "height": 10.039},
      {"x": 3.052, "y": 48.622, "width": 13.327, "height": 10.039},
      {"x": 67.65, "y": 60.039, "width": 17.904, "height": 10.039},
      {"x": 3.052, "y": 71.26, "width": 75.788, "height": 10.039}
    ],
    "width": 983,
    "height": 508,
    "highlight": "No creía que ya podría levantar tanto peso tan pronto.",
    "alt": "Respuesta real de paciente: No creía que ya podría levantar tanto peso tan pronto."
  },
  {
    id: 'progress-pilates',
    category: 'progress',
    image: '/patient-responses/progress-pilates.jpg',
    width: 992,
    height: 898,
    underlines: [
      { x: 44.8, y: 41.5, width: 41.3, height: 4.4 },
      { x: 3.5, y: 85.5, width: 59.3, height: 4.4 },
      { x: 23.6, y: 92.0, width: 48.5, height: 4.4 }
    ],
    highlight: 'Tengo muchas ganas. Puedo hacer ejercicio cada día, siempre hay un momento, se acabaron las excusas.',
    alt: 'Respuesta real de paciente sobre volver a Pilates tras la primera fase de quimioterapia: Es un objetivo alcanzable y real porque empiezo la semana que viene. Tengo muchas ganas. Puedo hacer ejercicio cada día, siempre hay un momento, se acabaron las excusas.'
  },
  {
    "id": "progress-11",
    "category": "progress",
    "image": "/patient-responses/progress-projects.jpg",
    "underlines": [
      {"x": 39.9, "y": 58.7, "width": 55.9, "height": 10.9},
      {"x": 4.2, "y": 74.3, "width": 4.7, "height": 10.9}
    ],
    "width": 1087,
    "height": 385,
    "highlight": "Ha sido importante volverme a sentir un poco mas yo al reactivar proyectos que había interrumpido.",
    "alt": "Respuesta real de paciente: Ha sido importante volverme a sentir un poco mas yo al reactivar proyectos que había interrumpido."
  },
  {
    id: 'progress-not-giving-up',
    category: 'progress',
    image: '/patient-responses/progress-not-giving-up.jpg',
    width: 1068,
    height: 414,
    underlines: [
      { x: 3.2, y: 50.2, width: 52.7, height: 10.6 },
      { x: 86.0, y: 64.7, width: 3.0, height: 10.6 },
      { x: 3.0, y: 79.2, width: 90.0, height: 10.6 }
    ],
    highlight: 'Algo de ejercicio hice cada día, la pequeña victoria es NO abandonarlo totalmente.',
    alt: 'Respuesta real de paciente: Final de semana complicado, por la sesion de quimio, pero algo de ejercicio hice cada dia, la pequeña victoria es NO abandonarlo totalmente.'
  },
  {
    "id": "progress-6",
    "category": "progress",
    "image": "/patient-responses/progress-6.jpg",
    "underlines": [
      {"x": 2.941, "y": 49.903, "width": 74.949, "height": 9.942},
      {"x": 60.345, "y": 72.515, "width": 33.063, "height": 9.942},
      {"x": 2.941, "y": 83.431, "width": 30.832, "height": 9.942}
    ],
    "width": 986,
    "height": 513,
    "highlight": "Me ha dado un punto más de confianza en que puedo con esto.",
    "alt": "Respuesta real de paciente: Me ha dado un punto más de confianza en que puedo con esto."
  },
  {
    "id": "progress-7",
    "category": "progress",
    "image": "/patient-responses/progress-7.jpg",
    "underlines": [
      {"x": 50.151, "y": 63.017, "width": 43.518, "height": 12.409},
      {"x": 3.819, "y": 77.129, "width": 56.683, "height": 12.409}
    ],
    "width": 995,
    "height": 411,
    "highlight": "Empiezo a notarme con más fuerza en general, incluso antes de la operación.",
    "alt": "Respuesta real de paciente: Empiezo a notarme con más fuerza en general, incluso antes de la operación."
  },
  {
    "id": "progress-4",
    "category": "progress",
    "image": "/patient-responses/progress-4.png",
    "underlines": [
      {"x": 3.777, "y": 29.867, "width": 68.461, "height": 6.305},
      {"x": 46.742, "y": 82.19, "width": 40.793, "height": 6.084},
      {"x": 3.399, "y": 88.938, "width": 39.093, "height": 6.084}
    ],
    "width": 1059,
    "height": 904,
    "highlight": "Mi físico y mi aguante. Antes de empezar me fatigaba mucho más.",
    "alt": "Respuesta real de paciente: Mi físico y mi aguante. Antes de empezar me fatigaba mucho más."
  },
  {
    "id": "progress-5",
    "category": "progress",
    "image": "/patient-responses/progress-5.jpg",
    "underlines": [
      {"x": 3.049, "y": 64.128, "width": 87.602, "height": 13.022},
      {"x": 3.049, "y": 78.87, "width": 40.244, "height": 13.022}
    ],
    "width": 984,
    "height": 407,
    "highlight": "Después del ejercicio estoy mucho mejor que antes de empezar.",
    "alt": "Respuesta real de paciente: Después del ejercicio estoy mucho mejor que antes de empezar."
  }
];

const patientCaptionTranslations: Record<string, { ca: string; en: string }> = {
  'acompanamiento-whatsapp': { ca: 'Un gran acompanyament, no només exercici físic.', en: 'Great support, not just physical exercise.' },
  'acompanamiento-planificacion': { ca: 'La planificació i el seguiment m’ajuden molt, perquè soc més desorganitzada.', en: 'Planning and follow-up help me a great deal, because I am more disorganised.' },
  'progreso-fuerza-confianza': { ca: 'El meu cos ha recuperat la força i amb això jo he recuperat seguretat i confiança.', en: 'My body has regained its strength, and with it I have regained a sense of security and confidence.' },
  'progreso-actividad-anterior': { ca: 'Fer la mateixa activitat física que abans del diagnòstic és el meu objectiu.', en: 'My goal is to do the same physical activity as before my diagnosis.' },
  'progreso-fuerza-durante-tratamiento': { ca: 'Me trob molt bé durant el tractament i em sembla irreal tenir aquesta força.', en: 'I feel very well during treatment, and having this strength feels unreal.' },
  'difficult-day-ten-hard-days': {
    ca: 'Han estat 10 dies durs...tant de bo ja comencem a recuperar!!!!',
    en: 'It’s been 10 tough days...hopefully we’ll start recovering now!!!!'
  },
  'progress-return-pilates': {
    ca: 'Tornar a les classes de pilates.',
    en: 'Returning to Pilates classes.'
  },
  'difficult-day-complicated-week': {
    ca: 'Setmana més complicada. Fins ahir divendres no em vaig sentir més animada.',
    en: 'A more difficult week. I didn’t feel more upbeat until yesterday, Friday.'
  },
  'progress-pilates': {
    ca: 'Tenc moltes ganes. Puc fer exercici cada dia, sempre hi ha un moment, s’han acabat les excuses.',
    en: 'I’m really looking forward to it. I can exercise every day, there’s always time, no more excuses.'
  },
  'difficult-day-2': {
    ca: 'Tot el dia sense energia, amb fàstic i vòmits.',
    en: 'No energy all day, feeling sick and vomiting.'
  },
  'difficult-day-4': {
    ca: 'Sensació de malestar tot el dia, panxa dura i sense ganes de menjar.',
    en: 'Feeling unwell all day, a hard stomach and no appetite.'
  },
  'difficult-day-1': {
    ca: 'Hem anat a caminar, però estava molt cansada. He fet el que he pogut.',
    en: 'We went for a walk, but I was very tired. I did what I could.'
  },
  'difficult-day-5': {
    ca: 'He estat al llit amb dolors abdominals. No tenc forces per a res.',
    en: 'I’ve been in bed with abdominal pain. I have no strength for anything.'
  },
  'difficult-day-6': {
    ca: 'Avui no ha estat un bon dia. M’he aixecat molt marejat, m’ha costat fer feina i encara seguesc igual.',
    en: 'Today has not been a good day. I woke up very dizzy, found it hard to work and still feel that way.'
  },
  'difficult-day-7': {
    ca: 'Seguesc amb bastanta “boira” al cap.',
    en: 'I still have quite a lot of “fog” in my head.'
  },
  'difficult-day-8': {
    ca: 'Aquesta setmana pràcticament no he pogut entrenar.',
    en: 'I’ve barely been able to train this week.'
  },
  'eima-adaptation-1': {
    ca: 'M’encanta que sigui un pla adaptable al dia a dia.',
    en: 'I love that the plan can adapt from day to day.'
  },
  'eima-adaptation-9': {
    ca: 'M’he sentit acompanyada amb les telefonades.',
    en: 'The phone calls have made me feel supported.'
  },
  'eima-adaptation-3': {
    ca: 'Crec que sempre que he tingut dubtes, me’ls has resolt al moment.',
    en: 'I think whenever I’ve had questions, you’ve answered them straight away.'
  },
  'eima-adaptation-2': {
    ca: 'M’agrada saber què he de fer l’endemà.',
    en: 'I like knowing what I need to do the next day.'
  },
  'eima-adaptation-11': {
    ca: 'Agraesc de tot cor la dedicació, perquè és pel meu bé i veig els resultats.',
    en: 'I sincerely appreciate the dedication, because it is for my own good and I can see the results.'
  },
  'eima-adaptation-7': {
    ca: 'El vídeo em va agradar molt i em va ajudar a entendre en quin punt estic i què em queda.',
    en: 'I really liked the video. It helped me understand where I am and what lies ahead.'
  },
  'eima-adaptation-4': {
    ca: 'L’atenció rebuda, el tracte individual per a cada pacient, molt bo.',
    en: 'The care received and the individual attention for each patient have been very good.'
  },
  'eima-adaptation-6': {
    ca: 'Saber que cada dia algú es preocupa per la meva salut.',
    en: 'Knowing that someone cares about my health every day.'
  },
  'eima-adaptation-8': {
    ca: 'Ho deix en mans de Jaime.',
    en: 'I leave it in Jaime’s hands.'
  },
  'progress-12': {
    ca: 'He pogut tornar a seguir les rutines establertes i a sentir-me «normal».',
    en: 'I’ve been able to get back to my usual routines and feel ‘normal’ again.'
  },
  'progress-2': {
    ca: 'Tornar a fer classe d’estiraments i veure que puc tornar a la rutina d’abans del càncer.',
    en: 'Going back to stretching classes and seeing that I can return to my routine from before cancer.'
  },
  'progress-3': {
    ca: 'He pogut anar de viatge a bon ritme i fer tot el que tenia planejat.',
    en: 'I’ve been able to travel at a good pace and do everything I had planned.'
  },
  'progress-9': {
    ca: 'Aconseguir sortir a caminar cada dia, malgrat el tractament i les injeccions.',
    en: 'Managing to go for a walk every day, despite the treatment and injections.'
  },
  'progress-1': {
    ca: 'No em pensava que ja podria aixecar tant de pes tan aviat.',
    en: 'I didn’t think I’d be able to lift so much weight so soon.'
  },
  'progress-11': {
    ca: 'Ha estat important tornar a sentir-me una mica més jo en reprendre projectes que havia interromput.',
    en: 'It has been important to feel a little more like myself again by restarting projects I had put on hold.'
  },
  'progress-not-giving-up': {
    ca: 'He fet un poc d’exercici cada dia; la petita victòria és NO deixar-ho del tot.',
    en: 'I did some exercise every day; the small victory is NOT giving it up completely.'
  },
  'progress-6': {
    ca: 'M’ha donat una mica més de confiança que puc amb això.',
    en: 'It’s given me a little more confidence that I can handle this.'
  },
  'progress-7': {
    ca: 'Començ a notar-me amb més força en general, fins i tot abans de l’operació.',
    en: 'I’m starting to feel stronger overall, even before the operation.'
  },
  'progress-4': {
    ca: 'La meva forma física i la meva resistència. Abans de començar em fatigava molt més.',
    en: 'My fitness and stamina. Before starting, I used to get tired much more easily.'
  },
  'progress-5': {
    ca: 'Després de l’exercici estic molt millor que abans de començar.',
    en: 'After exercising, I feel much better than before I started.'
  },
  'eima-adaptation-10': {
    ca: 'Tenc plena confiança que el que feim és bo per a mi.',
    en: 'I have complete faith that what we are doing is good for me.'
  }
};

export const patientProofCopy: Record<Language, {
  label: string;
  previous: string;
  next: string;
  position: string;
  expand: string;
  close: string;
  rows: { category: PatientCategory; title: string; subtitle?: string }[];
}> = {
  es: {
    label: 'Respuestas de nuestros pacientes', previous: 'Respuesta anterior', next: 'Respuesta siguiente', position: 'de', expand: 'Ampliar respuesta', close: 'Cerrar respuesta',
    rows: [
      { category: 'difficult-day', title: 'No todos los días van a ser iguales.', subtitle: '<span class="subtitle-line">Durante el tratamiento habrá días en que puedas hacer más y otros en los que necesites descansar.</span><span class="subtitle-line">Lo importante es saber <strong>cómo adaptar el ejercicio</strong> a cada momento, sin exigirte de más.</span>' },
      { category: 'eima-adaptation', title: 'Precisamente para esos días existe Empenta.', subtitle: 'Vemos cómo vas y ajustamos lo necesario <strong>para que no tengas que decidir <span>tú solo/a</span> qué hacer.</strong>' },
      { category: 'progress', title: 'Y poco a poco, volver a hacer cosas que antes parecían lejos.' }
    ]
  },
  ca: {
    label: 'Respostes dels nostres pacients', previous: 'Resposta anterior', next: 'Resposta següent', position: 'de', expand: 'Ampliar resposta', close: 'Tancar resposta',
    rows: [
      { category: 'difficult-day', title: 'No tots els dies seran iguals.', subtitle: '<span class="subtitle-line">Durant el tractament hi haurà dies en què podràs fer més i altres en què necessitaràs descansar.</span><span class="subtitle-line">L’important és saber <strong>com adaptar l’exercici</strong> a cada moment, sense exigir-te de més.</span>' },
      { category: 'eima-adaptation', title: 'Precisament per a aquests dies existeix Empenta.', subtitle: 'Veim com vas i ajustam el que calgui <strong>perquè no hagis de decidir <span>tot sol/a</span> què fer.</strong>' },
      { category: 'progress', title: 'I a poc a poc, tornar a fer coses que creies que trigarien molt més.' }
    ]
  },
  en: {
    label: 'Responses from our patients', previous: 'Previous response', next: 'Next response', position: 'of', expand: 'Enlarge response', close: 'Close response',
    rows: [
      { category: 'difficult-day', title: 'Not every day will be the same.', subtitle: '<span class="subtitle-line">During treatment, some days you’ll be able to do more and others you’ll need to rest.</span><span class="subtitle-line">What matters is knowing <strong>how to adapt exercise</strong> at each stage, without pushing yourself too hard.</span>' },
      { category: 'eima-adaptation', title: 'That is exactly why Empenta exists.', subtitle: 'We see how you’re doing and adjust what’s needed <strong>so you don’t have to decide what to do <span>on your own.</span></strong>' },
      { category: 'progress', title: 'And little by little, doing things again that you thought would take much longer.' }
    ]
  }
};


export type TestimonialChapter = 'recupera' | 'dificiles' | 'acompanamos';
export const testimonialChapters: TestimonialChapter[] = ['recupera', 'dificiles', 'acompanamos'];
type LocalizedText = Record<Language, string | null>;
export type WrittenTestimonial = {
  id: string; image: string; chapter: TestimonialChapter; initial: string | null;
  quote: LocalizedText; highlight: LocalizedText; featured: boolean;
  markers: NonNullable<PatientResponse['underlines']>;
  width: number; height: number; alt: string; caption: Record<Language, string>;
  /** Whiten the pale blue capture-app footer without cropping any text. */
  cleanBackground?: boolean;
  cropFormEdges?: boolean;
  lightMarkers?: boolean;
  highlightOnOpenOnly?: boolean;
};
// Home testimonials use the order in featuredIds.
// Confirmed initials are recorded below.
// Gallery responses without a home excerpt keep their screenshot caption.
// TODO [CA-revisar]: revisar las traducciones de las citas.
const examples: Record<string, { quote: LocalizedText; highlight: LocalizedText }> = {
  'acompanamiento-whatsapp': {
    quote: { es: '…un gran acompañamiento, no solo ejercicio físico.', ca: '…un gran acompanyament, no només exercici físic.', en: '…great support, not just physical exercise.' },
    highlight: { es: 'un gran acompañamiento', ca: 'un gran acompanyament', en: 'great support' }
  },
  'progreso-fuerza-confianza': {
    quote: { es: 'Mi cuerpo ha recuperado la fuerza y con ello yo he recuperado seguridad y confianza.', ca: 'El meu cos ha recuperat la força i amb això jo he recuperat seguretat i confiança.', en: 'My body has regained its strength, and with it I have regained a sense of security and confidence.' },
    highlight: { es: 'he recuperado seguridad y confianza', ca: 'he recuperat seguretat i confiança', en: 'regained a sense of security and confidence' }
  },
  'progreso-fuerza-durante-tratamiento': {
    quote: { es: '…me parece irreal tener esta fuerza.', ca: '…me sembla irreal tenir aquesta força.', en: '…having this strength feels unreal.' },
    highlight: { es: 'irreal tener esta fuerza', ca: 'irreal tenir aquesta força', en: 'this strength feels unreal' }
  },
  'progress-return-pilates': {
    quote: { es: 'Volver a las clases de pilates.', ca: 'Tornar a les classes de pilates.', en: 'Returning to Pilates classes.' },
    highlight: { es: 'Volver a las clases de pilates', ca: 'Tornar a les classes de pilates', en: 'Returning to Pilates classes' }
  },
  'progress-9': {
    quote: { es: 'Lograr salir a caminar todos los días, a pesar del tratamiento y las inyecciones.', ca: 'Aconseguir sortir a caminar cada dia, malgrat el tractament i les injeccions.', en: 'Managing to go for a walk every day, despite treatment and injections.' },
    highlight: { es: 'Lograr salir a caminar todos los días', ca: 'Aconseguir sortir a caminar cada dia', en: 'Managing to go for a walk every day' }
  },
  'progress-2': {
    quote: { es: '…puedo volver a la rutina de antes del cáncer.', ca: '…puc tornar a la rutina d’abans del càncer.', en: '…I can return to my routine from before cancer.' },
    highlight: { es: 'puedo volver a la rutina', ca: 'puc tornar a la rutina', en: 'I can return to my routine' }
  },
  'progress-3': {
    quote: { es: 'He podido ir de viaje a buen ritmo y hacer todas las cosas que tenía planeadas.', ca: 'He pogut anar de viatge a bon ritme i fer tot el que tenia planejat.', en: 'I have been able to travel at a good pace and do everything I had planned.' },
    highlight: { es: 'He podido ir de viaje a buen ritmo', ca: 'He pogut anar de viatge a bon ritme', en: 'I have been able to travel at a good pace' }
  },
  'difficult-day-weak-fog': {
    quote: { es: 'Muy débil y mucha “niebla”.', ca: 'Molt dèbil i molta “boira”.', en: 'Very weak and a lot of “fog”.' },
    highlight: { es: 'Muy débil y mucha “niebla”', ca: 'Molt dèbil i molta “boira”', en: 'Very weak and a lot of “fog”' }
  },
  'difficult-day-4': {
    quote: { es: 'Sensación de malestar todo el día, estómago duro sin ganas de comer.', ca: 'Sensació de malestar tot el dia, panxa dura i sense ganes de menjar.', en: 'Feeling unwell all day, a hard stomach and no appetite.' },
    highlight: { es: 'malestar todo el día', ca: 'malestar tot el dia', en: 'unwell all day' }
  },
  'difficult-day-1': {
    quote: { es: 'Hemos ido a caminar pero estaba muy cansada. He hecho lo que he podido.', ca: 'Hem anat a caminar, però estava molt cansada. He fet el que he pogut.', en: 'We went for a walk, but I was very tired. I did what I could.' },
    highlight: { es: 'muy cansada', ca: 'molt cansada', en: 'very tired' }
  },
  'difficult-day-5': {
    quote: { es: '…Náuseas y muchos mareos. No tengo fuerzas para nada.', ca: '…Nàusees i molts de mareigs. No tenc forces per a res.', en: '…Nausea and a lot of dizziness. I have no strength for anything.' },
    highlight: { es: 'Náuseas y muchos mareos', ca: 'Nàusees i molts de mareigs', en: 'Nausea and a lot of dizziness' }
  },
  'eima-adaptation-1': {
    quote: { es: 'Me encanta que sea un plan adaptable al día a día, y así no me frustro…', ca: 'M’encanta que sigui un pla adaptable al dia a dia, i així no em frustr…', en: 'I love that it is a plan adaptable to everyday life, so I do not get frustrated…' },
    highlight: { es: 'un plan adaptable al día a día', ca: 'un pla adaptable al dia a dia', en: 'a plan adaptable to everyday life' }
  },
  'eima-adaptation-9': {
    quote: { es: 'Me he sentido acompañada con las llamadas telefónicas…', ca: 'M’he sentit acompanyada amb les telefonades…', en: 'I have felt supported through the phone calls…' },
    highlight: { es: 'Me he sentido acompañada', ca: 'M’he sentit acompanyada', en: 'I have felt supported' }
  }
};
const featuredIds = ["progreso-fuerza-confianza","progreso-fuerza-durante-tratamiento","progress-2","progress-11","progress-12","gimnasio-y-excursiones","progress-3","progress-return-pilates","progress-9","difficult-day-1","difficult-day-4","difficult-day-weak-fog","difficult-day-5","difficult-day-2","acompanamiento-whatsapp","acompanamiento-animos","eima-adaptation-1","eima-adaptation-9","eima-adaptation-2","progreso-reconocer-avances","eima-adaptation-11"];
const chapterByCategory: Record<PatientCategory, TestimonialChapter> = { progress: 'recupera', 'difficult-day': 'dificiles', 'eima-adaptation': 'acompanamos' };
const pendingText = (): LocalizedText => ({ es: null, ca: null, en: null });
// Initials confirmed by the user against the review catalogue. R16 was confirmed as P. in the final selection.
const confirmedPatientInitials: Record<string, string> = {
  'acompanamiento-whatsapp': 'P.',
  'acompanamiento-planificacion': 'P.',
  'progreso-fuerza-confianza': 'P.',
  'progreso-actividad-anterior': 'P.',
  'progreso-fuerza-durante-tratamiento': 'P.',
  "progress-return-pilates": "A.",
  "progress-7": "A.",
  "progress-1": "A.",
  "progress-2": "A.",
  "progress-3": "A.",
  "progress-4": "J.",
  "progress-5": "T.",
  "progress-6": "A.",
  "progress-9": "A.",
  "progress-10": "M.",
  "progress-11": "M.",
  "progress-12": "A.",
  "progress-not-giving-up": "P.",
  "progress-pilates": "A.",
  "progress-projects": "M.",
  "difficult-day-1": "M.",
  "difficult-day-2": "T.",
  "difficult-day-3": "A.",
  "difficult-day-4": "T.",
  "difficult-day-5": "M.",
  "difficult-day-6": "A.",
  "difficult-day-7": "M.",
  "difficult-day-8": "A.",
  "difficult-day-bad-day": "T.",
  "difficult-day-complicated-week": "P.",
  "difficult-day-mental-fog": "T.",
  "difficult-day-weak-fog": "T.",
  "eima-adaptation-1": "A.",
  "eima-adaptation-2": "A.",
  "eima-adaptation-3": "A.",
  "eima-adaptation-4": "J.",
  "eima-adaptation-6": "T.",
  "eima-adaptation-7": "A.",
  "eima-adaptation-8": "M.",
  "eima-adaptation-9": "M.",
  "eima-adaptation-10": "T.",
  "eima-adaptation-11": "A."
};

const featuredOverrides: Record<string, Partial<WrittenTestimonial>> = {
  "progress-11": {
    "width": 1085,
    "height": 416,
    "alt": "Respuesta real de paciente: Me he sentido un poco más yo al poder ir sola a Inca y Palma para hacer gestiones que tenía pendientes.",
    "quote": {
      "es": "…me he sentido un poco más yo al poder ir sola a Inca y Palma…",
      "ca": "…m’he sentit una mica més jo en poder anar tota sola a Inca i Palma…",
      "en": "…I have felt a little more like myself, going to Inca and Palma on my own…"
    },
    "highlight": {
      "es": "un poco más yo",
      "ca": "una mica més jo",
      "en": "a little more like myself"
    },
    "markers": [
      {
        "x": 4,
        "y": 52,
        "width": 86,
        "height": 8
      },
      {
        "x": 4,
        "y": 66,
        "width": 80,
        "height": 8
      },
      {
        "x": 4,
        "y": 81,
        "width": 23,
        "height": 8
      }
    ],
    "cleanBackground": true
  },
  "progress-12": {
    "quote": {
      "es": "He podido volver a seguir las rutinas establecidas y a sentirme «normal».",
      "ca": "He pogut tornar a seguir les rutines establertes i a sentir-me «normal».",
      "en": "I have been able to get back to my usual routines and feel “normal” again."
    },
    "highlight": {
      "es": "sentirme «normal»",
      "ca": "sentir-me «normal»",
      "en": "feel “normal” again"
    }
  },
  "difficult-day-8": {
    "quote": {
      "es": "Esta semana prácticamente no he podido entrenar.",
      "ca": "Aquesta setmana pràcticament no he pogut entrenar.",
      "en": "This week I have barely been able to exercise."
    },
    "highlight": {
      "es": "no he podido entrenar",
      "ca": "no he pogut entrenar",
      "en": "barely been able to exercise"
    }
  },
  "difficult-day-3": {
    "width": 1001,
    "height": 993,
    "alt": "Respuesta real de paciente: Esta semana he estado muy negativa…",
    "quote": {
      "es": "Esta semana he estado muy negativa…",
      "ca": "Aquesta setmana he estat molt negativa…",
      "en": "This week I have been feeling very negative…"
    },
    "highlight": {
      "es": "muy negativa",
      "ca": "molt negativa",
      "en": "very negative"
    },
    "markers": [
      {
        "x": 4,
        "y": 92.5,
        "width": 75,
        "height": 4.3
      }
    ]
  },
  "difficult-day-bad-day": {
    "quote": {
      "es": "…me he levantado muy mareado, me ha costado trabajar y sigo aún así.",
      "ca": "…m’he aixecat molt marejat, m’ha costat fer feina i encara estic així.",
      "en": "…I woke up very dizzy, struggled to work and still feel that way."
    },
    "highlight": {
      "es": "muy mareado",
      "ca": "molt marejat",
      "en": "very dizzy"
    }
  },
  "eima-adaptation-2": {
    "quote": {
      "es": "Me gusta saber lo que tengo que hacer al día siguiente.",
      "ca": "M’agrada saber què he de fer l’endemà.",
      "en": "I like knowing what I need to do the next day."
    },
    "highlight": {
      "es": "saber lo que tengo que hacer",
      "ca": "saber què he de fer",
      "en": "knowing what I need to do"
    }
  },
  "eima-adaptation-7": {
    "quote": {
      "es": "El vídeo me ayudó a entender por dónde estoy y lo que me queda.",
      "ca": "El vídeo em va ajudar a entendre en quin punt estic i què em queda.",
      "en": "The video helped me understand where I am and what lies ahead."
    },
    "highlight": {
      "es": "entender por dónde estoy",
      "ca": "entendre en quin punt estic",
      "en": "understand where I am"
    }
  },
  "eima-adaptation-11": {
    "quote": {
      "es": "…agradezco de corazón la dedicación, porque es por mi bien y veo los resultados.",
      "ca": "…agraesc de tot cor la dedicació, perquè és pel meu bé i veig els resultats.",
      "en": "…I sincerely appreciate the dedication, because it is for my own good and I can see the results."
    },
    "highlight": {
      "es": "agradezco de corazón la dedicación",
      "ca": "agraesc de tot cor la dedicació",
      "en": "sincerely appreciate the dedication"
    }
  },
  "difficult-day-6": {
    "width": 981,
    "height": 760,
    "markers": [
      {
        "x": 4,
        "y": 87.4,
        "width": 88,
        "height": 5.2
      }
    ],
    "caption": {
      "es": "Hoy ya no he tomado las pastillas para los vómitos, pero sigo teniendo muchas náuseas.",
      "ca": "Avui ja no he pres les pastilles per als vòmits, però encara tenc moltes nàusees.",
      "en": "Today I have stopped taking the anti-nausea pills, but I still feel very nauseous."
    },
    "alt": "Respuesta real de paciente: Hoy ya no he tomado las pastillas para los vómitos, pero sigo teniendo muchas náuseas."
  },
  "difficult-day-7": {
    "width": 1007,
    "height": 919,
    "markers": [
      {
        "x": 4,
        "y": 84.5,
        "width": 38,
        "height": 4.4
      }
    ],
    "caption": {
      "es": "Estoy muy cansada. He dormido dos horas de siesta pero aún así muchos dolores musculares.",
      "ca": "Estic molt cansada. He dormit dues hores de migdiada, però encara tenc molts de dolors musculars.",
      "en": "I am very tired. I had a two-hour nap but still have a lot of muscle pain."
    },
    "alt": "Respuesta real de paciente: Estoy muy cansada. He dormido dos horas de siesta pero aún así muchos dolores musculares."
  },
  "progress-10": {
    "width": 1083,
    "height": 322,
    "markers": [
      {
        "x": 4.5,
        "y": 70,
        "width": 79,
        "height": 10.5
      }
    ],
    "caption": {
      "es": "Retomar un proyecto de reforma de un piso.",
      "ca": "Reprendre un projecte de reforma d’un pis.",
      "en": "Getting back to a flat renovation project."
    },
    "alt": "Respuesta real de paciente: Retomar un proyecto de reforma de un piso.",
    "cleanBackground": true
  },
  "difficult-day-mental-fog": {
    "quote": {
      "es": "Sigo con bastante “niebla” en la cabeza.",
      "ca": "Seguesc amb bastanta “boira” al cap.",
      "en": "I still have quite a lot of “fog” in my head."
    },
    "highlight": {
      "es": "“niebla” en la cabeza",
      "ca": "“boira” al cap",
      "en": "“fog” in my head"
    }
  },
  "difficult-day-2": {
    "quote": {
      "es": "Todo el día sin energía y con asco y vómitos.",
      "ca": "Tot el dia sense energia, amb fàstic i vòmits.",
      "en": "No energy all day, feeling sick and vomiting."
    },
    "highlight": {
      "es": "sin energía",
      "ca": "sense energia",
      "en": "No energy all day"
    }
  }
};

// Match the 44 px band used in eima-adaptation-1 on these form captures.
function formHighlights(
  width: number,
  height: number,
  lines: { start: number; end: number; top: number }[]
): WrittenTestimonial['markers'] {
  return lines.map(({ start, end, top }) => ({
    x: start / width * 100,
    y: top / height * 100,
    width: (end - start) / width * 100,
    height: 44 / height * 100
  }));
}

export const writtenTestimonials: WrittenTestimonial[] = [
  {
    id: 'progreso-reconocer-avances',
    image: '/patient-responses/progreso-reconocer-avances.png',
    chapter: 'acompanamos',
    initial: null,
    quote: {
      es: 'Las cifras, explicadas así, me hicieron sentir orgullosa.',
      ca: 'Ses dades així expressades m’han fet sentir orgullosa.',
      en: 'Seeing the numbers presented like that made me feel proud.'
    },
    highlight: { es: 'me hicieron sentir orgullosa', ca: 'm’han fet sentir orgullosa', en: 'made me feel proud' },
    featured: true,
    width: 1170,
    height: 1062,
    lightMarkers: true,
    alt: 'Mensaje en mallorquín: vio varias veces el vídeo y ver sus datos de progreso le hizo sentir orgullosa y el ejercicio le ayudó a transitar el tratamiento.',
    caption: {
      es: 'Las cifras, explicadas así, me hicieron sentir orgullosa.',
      ca: 'Ses dades així expressades m’han fet sentir orgullosa.',
      en: 'Seeing the numbers presented like that made me feel proud.'
    },
    markers: formHighlights(1170, 1062, [
      { start: 214, end: 701, top: 45 },
      { start: 86, end: 533, top: 111 },
      { start: 368, end: 688, top: 309 },
      { start: 85, end: 730, top: 375 },
      { start: 85, end: 305, top: 441 },
      { start: 307, end: 784, top: 507 },
      { start: 85, end: 734, top: 572 },
      { start: 84, end: 347, top: 638 }
    ])
  } satisfies WrittenTestimonial,
  {
    id: 'progreso-volver-a-ser-yo',
    image: '/patient-responses/progreso-volver-a-ser-yo.png',
    chapter: 'recupera',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    width: 1170,
    height: 740,
    lightMarkers: true,
    alt: 'Mensaje en mallorquín: le gustó el vídeo y ha vuelto a sentirse un poco más ella misma y puede mirar la cima de más cerca y sin miedo.',
    caption: {
      es: 'He vuelto a ser un poco más yo.',
      ca: 'He tornat a ser un poc més jo.',
      en: 'I feel a little more like myself again.'
    },
    markers: formHighlights(1170, 740, [
      { start: 86, end: 791, top: 48 },
      { start: 551, end: 837, top: 308 },
      { start: 85, end: 486, top: 374 },
      { start: 281, end: 848, top: 507 }
    ])
  } satisfies WrittenTestimonial,
  {
    id: 'gimnasio-y-excursiones',
    image: '/patient-responses/gimnasio-y-excursiones.jpg',
    chapter: 'recupera',
    initial: 'A.',
    quote: { es: 'He podido seguir yendo al gimnasio, aunque he bajado la intensidad.', ca: 'He pogut seguir anant al gimnàs, tot i que he baixat la intensitat.', en: 'I’ve been able to keep going to the gym, although I’ve lowered the intensity.' },
    highlight: { es: 'seguir yendo al gimnasio', ca: 'seguir anant al gimnàs', en: 'keep going to the gym' },
    featured: true,
    width: 992,
    height: 851,
    alt: 'He podido seguir yendo al gimnasio, aunque he bajado la intensidad. Todavía no he podido ir de excursión, por falta de tiempo, así que no sé lo que puedo aguantar.',
    caption: { es: 'He podido seguir yendo al gimnasio, aunque he bajado la intensidad.', ca: 'He pogut seguir anant al gimnàs, tot i que he baixat la intensitat.', en: 'I’ve been able to keep going to the gym, although I’ve lowered the intensity.' },
    markers: formHighlights(992, 851, [
      { start: 45, end: 734, top: 262 },
      { start: 44, end: 924, top: 712 },
      { start: 44, end: 243, top: 770 }
    ])
  } satisfies WrittenTestimonial,
  {
    id: 'dias-dificiles-entre-sesiones',
    image: '/patient-responses/dias-dificiles-entre-sesiones.jpg',
    chapter: 'dificiles',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    width: 987,
    height: 792,
    alt: 'Me he desanimado un poco al ver que no me da tiempo a recuperarme y me ponen otra sesión de quimio. Lo que más me limitan son los dolores musculares.',
    caption: { es: 'No me da tiempo a recuperarme y me ponen otra sesión de quimio.', ca: 'No tenc temps de recuperar-me i em posen una altra sessió de quimio.', en: 'I don’t have time to recover before my next chemo session.' },
    markers: formHighlights(987, 792, [
      { start: 35, end: 947, top: 195 },
      { start: 34, end: 454, top: 253 },
      { start: 622, end: 760, top: 646 },
      { start: 36, end: 251, top: 704 }
    ])
  } satisfies WrittenTestimonial,
  {
    id: 'pilates-y-descanso',
    image: '/patient-responses/pilates-y-descanso.jpg',
    chapter: 'recupera',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    width: 1003,
    height: 958,
    alt: 'He podido seguir con mis clases de pilates. Hecho de menos aguantar un poco más y tener más fondo físico. He aprendido que tengo que descansar un poco más y no ser tan exigente en esta parte de las sesiones.',
    caption: { es: 'He podido seguir con mis clases de pilates.', ca: 'He pogut seguir amb les meves classes de pilates.', en: 'I’ve been able to keep going to my Pilates classes.' },
    markers: formHighlights(1003, 958, [
      { start: 43, end: 864, top: 252 },
      { start: 43, end: 959, top: 761 },
      { start: 42, end: 527, top: 818 }
    ])
  } satisfies WrittenTestimonial,
  {
    id: 'apoyo-retomar-ejercicio',
    image: '/patient-responses/apoyo-retomar-ejercicio.jpg',
    chapter: 'acompanamos',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    width: 987,
    height: 411,
    alt: 'El apoyo moral y los vídeos motivadores, porque la monotonía es muy mala compañera.',
    caption: { es: 'El apoyo moral y los vídeos motivadores, porque la monotonía es muy mala compañera.', ca: 'El suport moral i els vídeos motivadors, perquè la monotonia és molt mala companyia.', en: 'Moral support and motivational videos, because monotony is very bad company.' },
    markers: formHighlights(987, 411, [
      { start: 36, end: 807, top: 256 }
    ])
  } satisfies WrittenTestimonial,
  {
    id: 'progreso-caminar-menos-esfuerzo',
    image: '/patient-responses/progreso-caminar-menos-esfuerzo.jpg',
    chapter: 'recupera',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    markers: [{ x: 26.2, y: 72.2, width: 64.2, height: 9.7 }],
    highlightOnOpenOnly: true,
    width: 1086,
    height: 403,
    alt: 'I feel like do more things and walk more, today 6400 steps. Less effort to walk, to do exercises etc',
    caption: {
      es: 'Me cuesta menos caminar y hacer los ejercicios.',
      ca: 'Em costa manco caminar i fer els exercicis.',
      en: 'Less effort to walk, to do exercises.'
    }
  } satisfies WrittenTestimonial,
  {
    "id": "acompanamiento-animos",
    "image": "/patient-responses/acompanamiento-animos.png",
    "chapter": "acompanamos",
    "initial": "A.",
    "quote": {
      "es": "…esta operación está yendo mucho mejor que lo que hubiera ido sin tu ayuda.",
      "ca": "…aquesta operació està anant molt millor del que hauria anat sense la teva ajuda.",
      "en": "…this operation is going much better than it would have without your help."
    },
    "highlight": {
      "es": "mucho mejor",
      "ca": "molt millor",
      "en": "much better"
    },
    "featured": true,
    "markers": [
      { "x": 9, "y": 34, "width": 82, "height": 8 },
      { "x": 9, "y": 49, "width": 84, "height": 8 },
      { "x": 9, "y": 64, "width": 16, "height": 8 }
    ],
    "lightMarkers": true,
    "width": 942,
    "height": 451,
    "alt": "Mensaje de agradecimiento de A. por el apoyo y los ánimos recibidos.",
    "caption": {
      "es": "…gracias a tus esfuerzos y a darme caña, aún cuando no me apetecía…",
      "ca": "…gràcies als teus esforços i a donar-me canya, encara que no en tengués ganes…",
      "en": "…thanks for all your effort and for pushing me, even when I didn’t feel like it…"
    }
  } satisfies WrittenTestimonial,
  {
    id: 'dificiles-hoy-costaba-todo',
    image: '/patient-responses/dificiles-hoy-costaba-todo.jpg',
    chapter: 'dificiles',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    markers: [
      { x: 58.7, y: 54.9, width: 33.5, height: 12.2 },
      { x: 3.1, y: 76, width: 13.2, height: 12.2 }
    ],
    width: 933,
    height: 276,
    alt: 'Comentario real de paciente sobre una sesión de fuerza difícil: Hoy me costaba todo.',
    caption: {
      es: 'Hoy me costaba todo…',
      ca: 'Avui em costava tot…',
      en: 'Everything felt difficult today…'
    }
  } satisfies WrittenTestimonial,
  {
    id: 'dificiles-recuperacion-ultimo-ciclo',
    image: '/patient-responses/dificiles-recuperacion-ultimo-ciclo.jpg',
    chapter: 'dificiles',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    markers: formHighlights(974, 563, [
      { start: 680, end: 837, top: 369 },
      { start: 28, end: 837, top: 427 },
      { start: 29, end: 266, top: 485 }
    ]),
    width: 974,
    height: 563,
    alt: 'Respuesta real sobre la dureza del último ciclo de tratamiento y una semana de recuperación.',
    caption: {
      es: 'El último chute fue “devastador”. Costó una semana recuperarse.',
      ca: 'La darrera sessió va ser “devastadora”. Va costar una setmana recuperar-se.',
      en: 'The last round was “devastating”. It took a week to recover.'
    }
  } satisfies WrittenTestimonial,
  {
    id: 'acompanamiento-muy-bien-acompanado',
    image: '/patient-responses/acompanamiento-muy-bien-acompanado.jpg',
    chapter: 'acompanamos',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    markers: [{ x: 2.8, y: 81, width: 75.2, height: 8.8 }],
    width: 970,
    height: 379,
    alt: 'Respuesta real de paciente: Me he sentido muy bien acompañado.',
    caption: {
      es: 'Me he sentido muy bien acompañado.',
      ca: 'M’he sentit molt ben acompanyat.',
      en: 'I have felt very well supported.'
    }
  } satisfies WrittenTestimonial,
  {
    id: 'dificiles-retomar-ritmo',
    image: '/patient-responses/dificiles-retomar-ritmo.jpg',
    chapter: 'dificiles',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    markers: [{ x: 27.3, y: 57.8, width: 61, height: 7.6 }, { x: 3, y: 70.4, width: 9, height: 7.6 }],
    width: 983,
    height: 450,
    alt: 'Respuesta sobre retomar el ritmo después de una semana difícil, pese a sentir más cansancio.',
    caption: {
      es: 'Ir retomando el ritmo aunque me noto más cansado.',
      ca: 'Anar reprenent el ritme encara que em not més cansat.',
      en: 'Getting back into my routine even though I feel more tired.'
    }
  } satisfies WrittenTestimonial,
  {
    id: 'acompanamiento-ajuste-horario',
    image: '/patient-responses/acompanamiento-ajuste-horario.jpg',
    chapter: 'acompanamos',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    markers: [
      { x: 91.3, y: 57.2, width: 3.1, height: 4.6 },
      { x: 3.1, y: 64.9, width: 38.3, height: 4.6 },
      { x: 3.1, y: 72.4, width: 84, height: 4.6 },
      { x: 3.2, y: 80, width: 60.8, height: 4.6 }
    ],
    width: 996,
    height: 759,
    alt: 'Respuesta sobre cambiar el día de ejercicio para tener más tiempo de recuperación entre sesiones.',
    caption: {
      es: 'Me da tiempo a recuperarme mejor de la quimio y voy más tranquila.',
      ca: 'Em dona temps per recuperar-me millor de la quimio i hi vaig més tranquil·la.',
      en: 'It gives me more time to recover from chemo, and I feel more at ease.'
    }
  } satisfies WrittenTestimonial,
  {
    id: 'progreso-fuerza-semanas',
    cropFormEdges: true,
    image: '/patient-responses/progreso-fuerza-semanas.png',
    chapter: 'recupera',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    markers: [{ x: 80.1, y: 81.5, width: 7.7, height: 4.5 }, { x: 6.6, y: 87.1, width: 49.1, height: 4.5 }],
    width: 1169,
    height: 985,
    alt: 'Respuesta sobre sentirse físicamente fuerte tras varias semanas, pese a una semana de bajón.',
    caption: {
      es: 'Pese a una semana de bajón, me siento físicamente fuerte.',
      ca: 'Tot i una setmana de baixada d’ànims, em sent físicament forta.',
      en: 'Despite a difficult week emotionally, I feel physically strong.'
    }
  } satisfies WrittenTestimonial,
  ...patientResponses.map(item => ({
    id: item.image.split('/').pop()!.replace(/\.[^.]+$/, ''), image: item.image, chapter: chapterByCategory[item.category], initial: confirmedPatientInitials[item.image.split('/').pop()!.replace(/\.[^.]+$/, '')] ?? null,
    quote: examples[item.id]?.quote ?? pendingText(), highlight: examples[item.id]?.highlight ?? pendingText(),
    featured: featuredIds.includes(item.id), markers: item.underlines ?? [], lightMarkers: item.lightMarkers,
    width: item.width, height: item.height, alt: item.alt,
    caption: { es: item.highlight, ca: patientCaptionTranslations[item.id]?.ca ?? item.highlight, en: patientCaptionTranslations[item.id]?.en ?? item.highlight }
  })),
  {
    id: 'videos-resumen-personalizados',
    image: '/patient-responses/videos-resumen-personalizados.jpg',
    chapter: 'acompanamos',
    initial: null,
    quote: pendingText(),
    highlight: pendingText(),
    featured: false,
    width: 995,
    height: 397,
    alt: 'No esperaba los vídeos resumen personalizados y me ha sorprendido para bien.',
    caption: { es: 'No esperaba los vídeos resumen personalizados y me ha sorprendido para bien.', ca: 'No esperava els vídeos resum personalitzats i m’han sorprès per bé.', en: 'I wasn’t expecting personalised video summaries, and they were a pleasant surprise.' },
    markers: formHighlights(995, 397, [
      { start: 359, end: 657, top: 252 },
      { start: 37, end: 323, top: 310 }
    ])
  } satisfies WrittenTestimonial,
  // TODO: revisar estas capturas del archivo antes de elegir frase, inicial y marcadores.
  ...[
  {
    "id": "difficult-day-3",
    "image": "/patient-responses/difficult-day-3.jpg",
    "chapter": "dificiles"
  },
  {
    "id": "difficult-day-6",
    "image": "/patient-responses/difficult-day-6.jpg",
    "chapter": "dificiles"
  },
  {
    "id": "difficult-day-7",
    "image": "/patient-responses/difficult-day-7.jpg",
    "chapter": "dificiles"
  },
  {
    "id": "progress-10",
    "image": "/patient-responses/progress-10.png",
    "chapter": "recupera"
  },
  {
    "id": "progress-11",
    "image": "/patient-responses/progress-11.png",
    "chapter": "recupera"
  }
].map(item => ({
    ...item, chapter: item.chapter as TestimonialChapter, initial: confirmedPatientInitials[item.id] ?? null, quote: pendingText(), highlight: pendingText(),
    featured: featuredIds.includes(item.id), markers: [], width: 0, height: 0, alt: '', caption: { es: '', ca: '', en: '' }
  }))
].map(item => ({ ...item, ...featuredOverrides[item.id], featured: featuredIds.includes(item.id) }))
  .map(item => {
    if (!item.markers.length) return item;
    // The plan-adaptation capture uses a 44 px band on a 983 px image.
    const height = 44 / 983 * item.width / item.height * 100;
    return {
      ...item,
      markers: item.markers.map(marker => ({
        ...marker,
        y: Math.min(100 - height, Math.max(0, marker.y + (marker.height - height) / 2)),
        height
      }))
    };
  });
// The home follows the user-approved order independently of gallery order.
export function getFeaturedTestimonials(chapter: TestimonialChapter) {
  return featuredIds.map(id => writtenTestimonials.find(item => item.id === id)!).filter(item => item.chapter === chapter && item.featured);
}
