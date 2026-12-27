import { LiturgicalDay } from '../types/liturgia';

export interface ProperEucharisticGuidance {
  plegariaSugerida: string;
  notaPlegaria: string;
  prefacioTitulo: string;
  prefacioSubtitulo: string;
  prefacioTexto: string;
  communicantes?: {
    titulo: string;
    texto: string;
  };
  bendicionSolemne?: {
    titulo: string;
    invocaciones: string[];
  };
}

/**
 * Devuelve el Prefacio propio completo, el «Reunidos en comunión» propio (si aplica),
 * la Plegaria Eucarística sugerida y la Bendición Solemne del tiempo litúrgico,
 * conforme al Misal Romano para México (3.ª Edición Típica · CEM).
 */
export function getProperEucharisticGuidance(day: LiturgicalDay): ProperEucharisticGuidance {
  const tiempo = (day.tiempo_liturgico || '').toLowerCase();
  const titulo = (day.titulo_celebracion || day.celebracion || '').toLowerCase();
  const prefHint = (day.prefacio?.titulo || '').toLowerCase();
  const grado = (day.grado || '').toLowerCase();
  const color = (day.color || '').toLowerCase();
  const isSundayOrSolemnity =
    grado.includes('solemnidad') || grado.includes('domingo') || day.dia_semana === 'Domingo';
  const isFeast = grado.includes('fiesta');

  // Si el JSON del día ya trae el texto íntegro del prefacio (ej. Inmaculada o Guadalupe)
  const customPrefText =
    day.prefacio?.texto && day.prefacio.texto.length > 140 ? day.prefacio.texto : null;

  // 1. OCTAVA DE NAVIDAD Y TIEMPO DE NAVIDAD (incl. Sagrada Familia, Natividad, Epifanía)
  if (
    tiempo.includes('navidad') ||
    titulo.includes('sagrada familia') ||
    titulo.includes('natividad') ||
    prefHint.includes('navidad')
  ) {
    const isOctave = tiempo.includes('octava') || titulo.includes('octava') || titulo.includes('sagrada familia') || titulo.includes('natividad');
    return {
      plegariaSugerida: isSundayOrSolemnity || isFeast
        ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III'
        : 'Plegaria Eucarística II o III',
      notaPlegaria: isOctave
        ? 'Durante toda la Octava de Navidad se dice el «Reunidos en comunión» propio en el Canon Romano.'
        : 'Se emplea uno de los Prefacios propios de la Natividad del Señor.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de Navidad',
      prefacioSubtitulo: 'Cristo, luz verdadera',
      prefacioTexto:
        customPrefText ||
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque gracias al misterio de la Palabra hecha carne, la luz de tu gloria brilló ante nuestros ojos con nuevo resplandor, para que, conociendo a Dios visiblemente, por él seamos llevados al amor de lo invisible.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
      communicantes: isOctave
        ? {
            titulo: 'Reunidos en comunión (propio de la Octava de Navidad)',
            texto:
              'Reunidos en comunión y celebrando el día santísimo en que María, la Virgen sin mancilla, dio a luz al Salvador del mundo, veneramos la memoria, ante todo, de la gloriosa siempre Virgen María, Madre de Jesucristo, nuestro Dios y Señor...',
          }
        : undefined,
      bendicionSolemne: {
        titulo: 'Bendición Solemne en el Tiempo de Navidad',
        invocaciones: [
          'El Dios de infinita bondad, que por la encarnación de su Hijo ha disipado las tinieblas del mundo y con su glorioso nacimiento ha iluminado este día santísimo, aparte de ustedes las tinieblas del pecado e ilumine sus corazones con la luz de las virtudes.',
          'Quien dispuso que un ángel anunciara a los pastores el gran gozo del nacimiento del Salvador, llene sus corazones de alegría y los haga mensajeros de su Evangelio.',
          'Y quien por la encarnación de su Hijo unió lo terreno con lo celestial, les conceda el don de su paz y de su amor, y los haga partícipes de la Iglesia del cielo.',
        ],
      },
    };
  }

  // 2. SOLEMNIDADES Y MEMORIAS DE LA VIRGEN MARÍA (Guadalupe, Inmaculada, Loreto, Madre de Dios)
  if (
    titulo.includes('virgen') ||
    titulo.includes('maría') ||
    titulo.includes('guadalupe') ||
    prefHint.includes('virgen') ||
    prefHint.includes('maría')
  ) {
    return {
      plegariaSugerida: isSundayOrSolemnity
        ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III'
        : 'Plegaria Eucarística III o II',
      notaPlegaria: 'En las celebraciones marianas se proclama el Prefacio propio de la Santísima Virgen María.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de la Santísima Virgen María',
      prefacioSubtitulo: 'La maternidad de la santísima Virgen María',
      prefacioTexto:
        customPrefText ||
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, y alabar, bendecir y proclamar tu gloria en esta celebración de santa María, siempre Virgen.\n\nPorque ella concibió a tu Hijo único por obra del Espíritu Santo y, sin perder la gloria de su virginidad, derramó sobre el mundo la luz eterna, Jesucristo, Señor nuestro.\n\nPor él, los ángeles y los arcángeles, y todos los coros celestiales celebran tu gloria, unidos en común alegría. Permítenos asociarnos a sus voces cantando humildemente tu alabanza:',
      bendicionSolemne: {
        titulo: 'Bendición Solemne en fiestas de la Santísima Virgen María',
        invocaciones: [
          'Dios, que en su providencia amorosa quiso salvar al género humano por el fruto bendito del seno de la Virgen María, los colme de sus bendiciones.',
          'Que los acompañe siempre la protección de la Virgen, por quien han recibido al Autor de la vida.',
          'Y a todos ustedes, reunidos hoy con devoción, les conceda el Señor la alegría del espíritu y los bienes de la vida eterna.',
        ],
      },
    };
  }

  // 3. MÁRTIRES (San Esteban, Santos Inocentes, color Rojo fuera de Pentecostés/Ramos)
  if (
    color.includes('rojo') &&
    !tiempo.includes('pascua') &&
    !tiempo.includes('semana santa')
  ) {
    return {
      plegariaSugerida: isFeast ? 'Plegaria Eucarística III o I' : 'Plegaria Eucarística II o III',
      notaPlegaria: 'En las fiestas y memorias de mártires se emplea el Prefacio de los Santos Mártires.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de los Santos Mártires',
      prefacioSubtitulo: 'Signo y ejemplo del martirio',
      prefacioTexto:
        customPrefText ||
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPorque la sangre de los santos mártires, derramada como la de Cristo para confesar tu nombre, manifiesta las maravillas de tu poder; pues en su martirio, Señor, sacas fuerza de lo débil, haciendo de la fragilidad tu propio testimonio, por Cristo, Señor nuestro.\n\nPor eso, como los ángeles te cantan en el cielo, así nosotros en la tierra te aclamamos, diciendo sin cesar:',
    };
  }

  // 4. ADVIENTO (I: hasta 16 dic; II: 17-24 dic)
  if (tiempo.includes('adviento') || prefHint.includes('adviento')) {
    const dayNum = parseInt((day.fecha || '2026-12-01').split('-')[2] || '1', 10);
    const isSecondPart = dayNum >= 17 || prefHint.includes('ii');
    return {
      plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística III' : 'Plegaria Eucarística II',
      notaPlegaria: isSecondPart
        ? 'Del 17 al 24 de diciembre (Ferias Mayores de Adviento) se emplea el Prefacio II de Adviento.'
        : 'Desde el I Domingo de Adviento hasta el 16 de diciembre se emplea el Prefacio I de Adviento.',
      prefacioTitulo: day.prefacio?.titulo || (isSecondPart ? 'Prefacio II de Adviento' : 'Prefacio I de Adviento'),
      prefacioSubtitulo: isSecondPart ? 'La doble espera de Cristo' : 'Las dos venidas de Cristo',
      prefacioTexto:
        customPrefText ||
        (isSecondPart
          ? 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nA quien todos los profetas anunciaron, la Virgen esperó con inefable amor de madre, Juan el Bautista proclamó ya próximo y señaló después entre los hombres.\n\nÉl mismo nos concede ahora prepararnos con alegría al misterio de su nacimiento, para encontrarnos así, cuando llegue, velando en oración y cantando su alabanza.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:'
          : 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, al venir por vez primera en la humildad de nuestra carne, realizó el plan de redención trazado desde antiguo y nos abrió el camino de la salvación eterna; para que cuando venga de nuevo, en la majestad de su gloria, revelando así la plenitud de su obra, podamos recibir los bienes prometidos que ahora, en vigilante espera, confiamos alcanzar.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:'),
      bendicionSolemne: isSundayOrSolemnity
        ? {
            titulo: 'Bendición Solemne en el Tiempo de Adviento',
            invocaciones: [
              'Dios todopoderoso y misericordioso, por cuya gracia creen ustedes que su Hijo único vino al mundo y esperan su segunda venida, los santifique con la luz de su venida y los colme de su bendición.',
              'Que en el caminar de esta vida los mantenga firmes en la fe, alegres en la esperanza y constantes en el amor.',
              'Y así, quienes ahora se alegran por la venida de nuestro Redentor según la carne, sean premiados con la vida eterna cuando venga de nuevo en la majestad de su gloria.',
            ],
          }
        : undefined,
    };
  }

  // 5. CUARESMA
  if (tiempo.includes('cuaresma') || tiempo.includes('semana santa')) {
    return {
      plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística sobre la Reconciliación I o Plegaria III' : 'Plegaria Eucarística sobre la Reconciliación II o Plegaria II',
      notaPlegaria: 'Durante la Cuaresma son especialmente recomendadas las Plegarias de la Reconciliación y los Prefacios propios de Cuaresma.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de Cuaresma',
      prefacioSubtitulo: 'Sentido espiritual de la Cuaresma',
      prefacioTexto:
        customPrefText ||
        'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nPorque cada año concedes a tus hijos anhelar, con el gozo de habernos purificado, la solemnidad de la Pascua, para que, por medio de una vida más entregada a la oración y a la caridad fraterna, por la celebración de los misterios que nos dieron nueva vida, lleguemos a ser plenamente hijos tuyos.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:',
    };
  }

  // 6. PASCUA
  if (tiempo.includes('pascua')) {
    return {
      plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística I (Canon Romano) o Plegaria III' : 'Plegaria Eucarística III o II',
      notaPlegaria: 'En el Tiempo Pascual se emplean los Prefacios de Pascua; en la Octava se dice el «Reunidos en comunión» propio.',
      prefacioTitulo: day.prefacio?.titulo || 'Prefacio I de Pascua',
      prefacioSubtitulo: 'El misterio pascual',
      prefacioTexto:
        customPrefText ||
        'En verdad es justo y necesario, es nuestro deber y salvación glorificarte siempre, Señor, pero más que nunca en este tiempo en que Cristo, nuestra Pascua, fue inmolado.\n\nPorque él es el verdadero Cordero que quitó el pecado del mundo; muriendo destruyó nuestra muerte, y resucitando restauró la vida.\n\nPor eso, con esta efusión del gozo pascual, el mundo entero desborda de alegría, y también los coros celestiales, los ángeles y los arcángeles, cantan sin cesar el himno de tu gloria:',
    };
  }

  // 7. DOMINGOS Y FERIAS DEL TIEMPO ORDINARIO
  return {
    plegariaSugerida: isSundayOrSolemnity ? 'Plegaria Eucarística III' : 'Plegaria Eucarística II',
    notaPlegaria: isSundayOrSolemnity
      ? 'En los domingos del Tiempo Ordinario se proclama uno de los ocho Prefacios dominicales.'
      : 'En las ferias del Tiempo Ordinario se emplea uno de los Prefacios comunes (o el de los Santos si hay memoria).',
    prefacioTitulo:
      day.prefacio?.titulo ||
      (isSundayOrSolemnity ? 'Prefacio I de los Domingos del Tiempo Ordinario' : 'Prefacio Común IV'),
    prefacioSubtitulo: isSundayOrSolemnity
      ? 'El misterio pascual y el Pueblo de Dios'
      : 'La alabanza, don de Dios',
    prefacioTexto:
      customPrefText ||
      (isSundayOrSolemnity
        ? 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno, por Cristo, Señor nuestro.\n\nQuien, por su misterio pascual, realizó la obra maravillosa de llamarnos de las tinieblas a su luz admirable, y de la esclavitud del pecado y de la muerte a la gloria de ser llamados linaje escogido, sacerdocio real, nación consagrada, pueblo de tu propiedad, para que, en todo lugar, anunciemos tus maravillas.\n\nPor eso, con los ángeles y los arcángeles, con los tronos y dominaciones y con todos los coros celestiales, cantamos sin cesar el himno de tu gloria:'
        : 'En verdad es justo y necesario, es nuestro deber y salvación darte gracias siempre y en todo lugar, Señor, Padre santo, Dios todopoderoso y eterno.\n\nPues aunque no necesitas de nuestra alabanza, es don tuyo que seamos agradecidos; y aunque nuestras bendiciones no aumentan tu gloria, nos aprovechan para nuestra salvación, por Cristo, Señor nuestro.\n\nPor eso, unidos a los ángeles, te aclamamos llenos de alegría:'),
  };
}
