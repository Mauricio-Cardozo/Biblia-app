// Vía Crucis (14 estaciones tradicionales) y Vía Lucis (14 estaciones pascuales).
// Títulos y citas bíblicas: tradición pública. Meditaciones: textos originales breves
// escritos para esta app — reemplazalos por los tuyos si querés.

export type Estacion = {
  numero: number;
  titulo: string;
  cita: string;       // referencia bíblica para abrir en tu lector de Biblia
  meditacion: string;
};

export type Devocion = {
  id: 'via-crucis' | 'via-lucis';
  titulo: string;
  subtitulo: string;
  antifona: { v: string; r: string }; // se reza al inicio de cada estación
  cierre: string;
  estaciones: Estacion[];
};

export const VIA_CRUCIS: Devocion = {
  id: 'via-crucis',
  titulo: 'Vía Crucis',
  subtitulo: 'El camino de la Cruz',
  antifona: {
    v: 'Te adoramos, oh Cristo, y te bendecimos.',
    r: 'Que por tu santa Cruz redimiste al mundo.',
  },
  cierre: 'Padre Nuestro, Ave María y Gloria por las intenciones del Santo Padre.',
  estaciones: [
    { numero: 1, titulo: 'Jesús es condenado a muerte', cita: 'Mc 15,1-15',
      meditacion: 'El Inocente acepta en silencio un juicio injusto. ¿Cuándo juzgo yo sin escuchar?' },
    { numero: 2, titulo: 'Jesús carga con la cruz', cita: 'Jn 19,16-17',
      meditacion: 'No elige una cruz liviana: toma la que le dan. Pidamos abrazar la nuestra sin quejas.' },
    { numero: 3, titulo: 'Jesús cae por primera vez', cita: 'Is 53,4-6',
      meditacion: 'Cae bajo un peso que no es suyo, y se levanta. Ninguna caída es la última palabra.' },
    { numero: 4, titulo: 'Jesús encuentra a su Madre', cita: 'Lc 2,34-35',
      meditacion: 'María no puede quitarle el dolor, pero no se va. Acompañar también es amar.' },
    { numero: 5, titulo: 'El Cireneo ayuda a Jesús', cita: 'Mc 15,21',
      meditacion: 'Simón no lo eligió, pero cargó. A veces Dios nos encuentra en lo que no planeamos.' },
    { numero: 6, titulo: 'La Verónica enjuga el rostro de Jesús', cita: 'Sal 27,8-9',
      meditacion: 'Un gesto pequeño en medio de la multitud. Nadie es demasiado poco para consolar.' },
    { numero: 7, titulo: 'Jesús cae por segunda vez', cita: 'Sal 22,7-8',
      meditacion: 'Más débil que antes, vuelve a ponerse de pie. La perseverancia también es oración.' },
    { numero: 8, titulo: 'Jesús consuela a las mujeres de Jerusalén', cita: 'Lc 23,27-31',
      meditacion: 'En su propio dolor, piensa en el de otros. Salir de uno mismo sana.' },
    { numero: 9, titulo: 'Jesús cae por tercera vez', cita: 'Lam 3,1-2.9.16',
      meditacion: 'Casi en la cima, cae otra vez. Lo que cuesta al final es lo que más vale.' },
    { numero: 10, titulo: 'Jesús es despojado de sus vestiduras', cita: 'Jn 19,23-24',
      meditacion: 'Le quitan todo, menos el amor. ¿A qué cosas estoy demasiado aferrado?' },
    { numero: 11, titulo: 'Jesús es clavado en la cruz', cita: 'Lc 23,33-34',
      meditacion: 'Clavado, perdona. El perdón no espera a que el dolor termine.' },
    { numero: 12, titulo: 'Jesús muere en la cruz', cita: 'Jn 19,28-30',
      meditacion: '«Todo está cumplido.» Hagamos un momento de silencio.' },
    { numero: 13, titulo: 'Jesús es bajado de la cruz', cita: 'Jn 19,38',
      meditacion: 'Vuelve a los brazos de su Madre. El amor de María sostiene incluso lo que parece perdido.' },
    { numero: 14, titulo: 'Jesús es puesto en el sepulcro', cita: 'Jn 19,40-42',
      meditacion: 'Silencio y espera. El sepulcro no es el final de la historia.' },
  ],
};

export const VIA_LUCIS: Devocion = {
  id: 'via-lucis',
  titulo: 'Vía Lucis',
  subtitulo: 'El camino de la Luz',
  antifona: {
    v: 'Te adoramos, Cristo resucitado, y te bendecimos.',
    r: 'Porque con tu Pascua diste vida al mundo.',
  },
  cierre: 'Regina Caeli o Gloria. Aleluya.',
  estaciones: [
    { numero: 1, titulo: 'Jesús resucita de entre los muertos', cita: 'Mt 28,1-7',
      meditacion: 'La piedra está corrida. Lo imposible ya pasó.' },
    { numero: 2, titulo: 'Los discípulos encuentran el sepulcro vacío', cita: 'Jn 20,1-9',
      meditacion: 'Ven poco, y creen. La fe empieza a veces con un vacío.' },
    { numero: 3, titulo: 'Jesús se aparece a María Magdalena', cita: 'Jn 20,11-18',
      meditacion: 'La llama por su nombre. Dios no nos conoce en general: nos conoce a cada uno.' },
    { numero: 4, titulo: 'Jesús camina con los discípulos de Emaús', cita: 'Lc 24,13-27',
      meditacion: 'Camina al lado de los que se iban desanimados, aunque no lo reconozcan.' },
    { numero: 5, titulo: 'Jesús se da a conocer al partir el pan', cita: 'Lc 24,28-35',
      meditacion: 'Se les abren los ojos en la mesa. La Eucaristía sigue siendo ese momento.' },
    { numero: 6, titulo: 'Jesús se aparece a los discípulos', cita: 'Lc 24,36-43',
      meditacion: '«La paz esté con ustedes.» Lo primero que trae el Resucitado es paz.' },
    { numero: 7, titulo: 'Jesús da el poder de perdonar los pecados', cita: 'Jn 20,19-23',
      meditacion: 'El primer regalo de la Pascua a la Iglesia es la reconciliación.' },
    { numero: 8, titulo: 'Jesús confirma la fe de Tomás', cita: 'Jn 20,24-29',
      meditacion: 'No reprocha la duda: la acompaña. «Señor mío y Dios mío.»' },
    { numero: 9, titulo: 'Jesús se aparece junto al lago de Tiberíades', cita: 'Jn 21,1-14',
      meditacion: 'Después de una noche sin pescar, la red se llena. Volver a intentar, con Él.' },
    { numero: 10, titulo: 'Jesús confía su Iglesia a Pedro', cita: 'Jn 21,15-19',
      meditacion: 'Tres negaciones, tres preguntas de amor. Ninguna falta cierra la puerta.' },
    { numero: 11, titulo: 'Jesús envía a los discípulos', cita: 'Mt 28,16-20',
      meditacion: '«Yo estoy con ustedes todos los días.» La misión no se hace a solas.' },
    { numero: 12, titulo: 'Jesús asciende al cielo', cita: 'Hch 1,6-11',
      meditacion: 'No se aleja: abre el camino. Donde está Él, estaremos nosotros.' },
    { numero: 13, titulo: 'María y los discípulos esperan al Espíritu', cita: 'Hch 1,12-14',
      meditacion: 'Rezan juntos y con María. Esperar en comunidad es más fácil.' },
    { numero: 14, titulo: 'Jesús envía el Espíritu Santo', cita: 'Hch 2,1-13',
      meditacion: 'Fuego y viento: el miedo se vuelve valentía. Ven, Espíritu Santo.' },
  ],
};
