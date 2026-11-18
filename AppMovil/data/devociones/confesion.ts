// Preparación para la Confesión.
// Examen de conciencia: preguntas originales organizadas por los Diez Mandamientos.
// Acto de contrición y pasos del rito: textos tradicionales de uso público.

export type BloqueExamen = {
  id: string;
  mandamiento: string;
  preguntas: string[];
};

export const PASOS_CONFESION = [
  { titulo: 'Examen de conciencia', detalle: 'Repasá con calma, sin apuro ni angustia.' },
  { titulo: 'Dolor de los pecados', detalle: 'Arrepentirte de corazón por haber ofendido a Dios.' },
  { titulo: 'Propósito de enmienda', detalle: 'Decidir, con su ayuda, no volver a caer.' },
  { titulo: 'Decir los pecados al confesor', detalle: 'Con sencillez, nombrando lo que recuerdes.' },
  { titulo: 'Cumplir la penitencia', detalle: 'La que te indique el sacerdote.' },
];

export const RITO = {
  inicio: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.\nAve María Purísima. — Sin pecado concebida.',
  presentacion: 'Mi última confesión fue hace… Me acuso de…',
  final: 'Al terminar, el sacerdote da la absolución. Respondé: Amén.',
};

export const ACTO_CONTRICION =
  'Señor mío Jesucristo, Dios y Hombre verdadero, Creador, Padre y Redentor mío; por ser Tú quien eres, Bondad infinita, y porque te amo sobre todas las cosas, me pesa de todo corazón haberte ofendido; también me pesa porque puedes castigarme con las penas del infierno. Ayudado de tu divina gracia, propongo firmemente nunca más pecar, confesarme y cumplir la penitencia que me fuera impuesta. Amén.';

export const EXAMEN: BloqueExamen[] = [
  { id: 'm1', mandamiento: '1. Amarás a Dios sobre todas las cosas', preguntas: [
    '¿Dejé de rezar o lo hice solo por costumbre?',
    '¿Puse algo (dinero, trabajo, el celular, una persona) por encima de Dios?',
    '¿Busqué horóscopos, videntes o supersticiones?',
  ]},
  { id: 'm2', mandamiento: '2. No tomarás el nombre de Dios en vano', preguntas: [
    '¿Usé el nombre de Dios con enojo o en broma?',
    '¿Hice promesas a Dios y no las cumplí?',
  ]},
  { id: 'm3', mandamiento: '3. Santificarás las fiestas', preguntas: [
    '¿Falté a Misa el domingo o un día de precepto sin motivo grave?',
    '¿Estuve en Misa distraído a propósito o llegué tarde por descuido?',
  ]},
  { id: 'm4', mandamiento: '4. Honrarás a tu padre y a tu madre', preguntas: [
    '¿Falté el respeto u obedecí de mala gana a mis padres?',
    '¿Descuidé a mi familia, a los mayores o a quienes dependen de mí?',
  ]},
  { id: 'm5', mandamiento: '5. No matarás', preguntas: [
    '¿Guardé rencor o me negué a perdonar?',
    '¿Herí a alguien con palabras, burlas o desprecio?',
    '¿Descuidé mi salud o puse en riesgo mi vida o la de otros?',
  ]},
  { id: 'm6', mandamiento: '6 y 9. Pureza de cuerpo y de corazón', preguntas: [
    '¿Consentí pensamientos, miradas o contenidos impuros?',
    '¿Traté a otra persona como un objeto?',
  ]},
  { id: 'm7', mandamiento: '7 y 10. No robarás ni codiciarás', preguntas: [
    '¿Tomé algo ajeno o no devolví lo prestado?',
    '¿Fui deshonesto en el trabajo o en el estudio?',
    '¿Envidié lo que otros tienen?',
  ]},
  { id: 'm8', mandamiento: '8. No mentirás', preguntas: [
    '¿Mentí, exageré o oculté la verdad para beneficiarme?',
    '¿Hablé mal de alguien o divulgué sus faltas?',
  ]},
];
