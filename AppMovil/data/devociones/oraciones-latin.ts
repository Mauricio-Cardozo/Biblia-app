// Oraciones tradicionales en latín con su versión en español.
// Textos de dominio público (tradición litúrgica de la Iglesia).

export type OracionLatin = {
  id: string;
  titulo: string;      // nombre en español
  tituloLatin: string; // nombre en latín
  latin: string;
  espanol: string;
  cuando?: string;     // nota breve de uso
};

export const ORACIONES_LATIN: OracionLatin[] = [
  {
    id: 'signum-crucis',
    titulo: 'Señal de la Cruz',
    tituloLatin: 'Signum Crucis',
    latin: 'In nómine Patris, et Fílii, et Spíritus Sancti. Amen.',
    espanol: 'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.',
  },
  {
    id: 'pater-noster',
    titulo: 'Padre Nuestro',
    tituloLatin: 'Pater Noster',
    latin:
      'Pater noster, qui es in caelis, sanctificétur nomen tuum. Advéniat regnum tuum. Fiat volúntas tua, sicut in caelo et in terra. Panem nostrum cotidiánum da nobis hódie, et dimítte nobis débita nostra, sicut et nos dimíttimus debitóribus nostris. Et ne nos indúcas in tentatiónem, sed líbera nos a malo. Amen.',
    espanol:
      'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; no nos dejes caer en la tentación, y líbranos del mal. Amén.',
  },
  {
    id: 'ave-maria',
    titulo: 'Ave María',
    tituloLatin: 'Ave Maria',
    latin:
      'Ave María, grátia plena, Dóminus tecum. Benedícta tu in muliéribus, et benedíctus fructus ventris tui, Iesus. Sancta María, Mater Dei, ora pro nobis peccatóribus, nunc et in hora mortis nostrae. Amen.',
    espanol:
      'Dios te salve, María, llena eres de gracia, el Señor es contigo; bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
  },
  {
    id: 'gloria-patri',
    titulo: 'Gloria',
    tituloLatin: 'Gloria Patri',
    latin:
      'Glória Patri, et Fílio, et Spirítui Sancto. Sicut erat in princípio, et nunc et semper, et in sǽcula sæculórum. Amen.',
    espanol:
      'Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.',
  },
  {
    id: 'credo',
    titulo: 'Credo de los Apóstoles',
    tituloLatin: 'Symbolum Apostolorum',
    latin:
      'Credo in Deum Patrem omnipoténtem, Creatórem caeli et terrae. Et in Iesum Christum, Fílium eius únicum, Dóminum nostrum, qui concéptus est de Spíritu Sancto, natus ex María Vírgine, passus sub Póntio Piláto, crucifíxus, mórtuus, et sepúltus, descéndit ad ínferos, tértia die resurréxit a mórtuis, ascéndit ad caelos, sedet ad déxteram Dei Patris omnipoténtis, inde ventúrus est iudicáre vivos et mórtuos. Credo in Spíritum Sanctum, sanctam Ecclésiam cathólicam, sanctórum communiónem, remissiónem peccatórum, carnis resurrectiónem, vitam aetérnam. Amen.',
    espanol:
      'Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra. Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, nació de Santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, la resurrección de la carne y la vida eterna. Amén.',
  },
  {
    id: 'salve-regina',
    titulo: 'Salve',
    tituloLatin: 'Salve Regina',
    latin:
      'Salve, Regína, Mater misericórdiae, vita, dulcédo, et spes nostra, salve. Ad te clamámus éxsules fílii Hevae. Ad te suspirámus, geméntes et flentes in hac lacrimárum valle. Eia, ergo, advocáta nostra, illos tuos misericórdes óculos ad nos convérte. Et Iesum, benedíctum fructum ventris tui, nobis post hoc exsílium osténde. O clemens, O pia, O dulcis Virgo María.',
    espanol:
      'Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A ti llamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando, en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María!',
    cuando: 'Al final del Rosario y de Completas.',
  },
  {
    id: 'regina-caeli',
    titulo: 'Reina del Cielo',
    tituloLatin: 'Regina Caeli',
    latin:
      'Regína caeli, laetáre, allelúia. Quia quem meruísti portáre, allelúia. Resurréxit, sicut dixit, allelúia. Ora pro nobis Deum, allelúia.',
    espanol:
      'Reina del cielo, alégrate, aleluya. Porque el que mereciste llevar en tu seno, aleluya. Ha resucitado, según dijo, aleluya. Ruega por nosotros a Dios, aleluya.',
    cuando: 'Reemplaza al Ángelus en tiempo pascual.',
  },
  {
    id: 'sub-tuum',
    titulo: 'Bajo tu amparo',
    tituloLatin: 'Sub tuum praesidium',
    latin:
      'Sub tuum praesídium confúgimus, sancta Dei Génetrix. Nostras deprecatiónes ne despícias in necessitátibus nostris, sed a perículis cunctis líbera nos semper, Virgo gloriósa et benedícta.',
    espanol:
      'Bajo tu amparo nos acogemos, santa Madre de Dios; no desprecies las súplicas que te dirigimos en nuestras necesidades, antes bien líbranos de todo peligro, ¡oh Virgen gloriosa y bendita!',
    cuando: 'La oración mariana más antigua que se conserva (s. III).',
  },
  {
    id: 'anima-christi',
    titulo: 'Alma de Cristo',
    tituloLatin: 'Anima Christi',
    latin:
      'Ánima Christi, sanctífica me. Corpus Christi, salva me. Sanguis Christi, inébria me. Aqua láteris Christi, lava me. Pássio Christi, confórta me. O bone Iesu, exáudi me. Intra tua vúlnera abscónde me. Ne permíttas me separári a te. Ab hoste malígno defénde me. In hora mortis meae voca me. Et iube me veníre ad te, ut cum Sanctis tuis laudem te in sǽcula sæculórum. Amen.',
    espanol:
      'Alma de Cristo, santifícame. Cuerpo de Cristo, sálvame. Sangre de Cristo, embriágame. Agua del costado de Cristo, lávame. Pasión de Cristo, confórtame. ¡Oh buen Jesús, óyeme! Dentro de tus llagas, escóndeme. No permitas que me aparte de ti. Del enemigo malo, defiéndeme. En la hora de mi muerte, llámame. Y mándame ir a ti, para que con tus santos te alabe por los siglos de los siglos. Amén.',
    cuando: 'Tradicional después de comulgar.',
  },
  {
    id: 'angele-dei',
    titulo: 'Ángel de la Guarda',
    tituloLatin: 'Angele Dei',
    latin:
      'Ángele Dei, qui custos es mei, me, tibi commíssum pietáte supérna, illúmina, custódi, rege et gubérna. Amen.',
    espanol:
      'Ángel de Dios, que eres mi custodio, ya que la piedad divina me ha encomendado a ti, ilumíname, guárdame, rígeme y gobiérname. Amén.',
  },
  {
    id: 'agnus-dei',
    titulo: 'Cordero de Dios',
    tituloLatin: 'Agnus Dei',
    latin:
      'Agnus Dei, qui tollis peccáta mundi: miserére nobis.\nAgnus Dei, qui tollis peccáta mundi: miserére nobis.\nAgnus Dei, qui tollis peccáta mundi: dona nobis pacem.',
    espanol:
      'Cordero de Dios, que quitas el pecado del mundo, ten piedad de nosotros.\nCordero de Dios, que quitas el pecado del mundo, ten piedad de nosotros.\nCordero de Dios, que quitas el pecado del mundo, danos la paz.',
  },
  {
    id: 'requiem',
    titulo: 'Por los difuntos',
    tituloLatin: 'Requiem aeternam',
    latin:
      'Réquiem ætérnam dona eis, Dómine, et lux perpétua lúceat eis. Requiéscant in pace. Amen.',
    espanol:
      'Dales, Señor, el descanso eterno, y brille para ellos la luz perpetua. Descansen en paz. Amén.',
    cuando: 'Muy usada en noviembre, mes de los difuntos.',
  },
];
