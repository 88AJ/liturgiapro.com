/**
 * Utilidades de formateo litúrgico conformes al Leccionario y Misal Romano
 * para México (3.ª Edición Típica · Conferencia del Episcopado Mexicano).
 */

export function getLectionaryIntroduction(
  cita: string = '',
  tipo: 'primera' | 'segunda' | 'evangelio' = 'primera'
): string {
  const c = (cita || '').trim();
  const lower = c.toLowerCase();

  // Fórmulas oficiales del Leccionario Mexicano (CEM) para el Evangelio
  if (
    tipo === 'evangelio' ||
    lower.includes('mateo') ||
    lower.includes('marcos') ||
    lower.includes('lucas') ||
    lower.includes('juan') ||
    lower.startsWith('mt') ||
    lower.startsWith('mc') ||
    lower.startsWith('lc') ||
    lower.startsWith('jn')
  ) {
    if (lower.includes('mateo') || lower.startsWith('mt')) return 'Del santo Evangelio según san Mateo';
    if (lower.includes('marcos') || lower.startsWith('mc')) return 'Del santo Evangelio según san Marcos';
    if (lower.includes('lucas') || lower.startsWith('lc')) return 'Del santo Evangelio según san Lucas';
    if (lower.includes('juan') || lower.startsWith('jn')) return 'Del santo Evangelio según san Juan';
    return 'Del santo Evangelio';
  }

  // Si la cita ya trae la fórmula oficial mexicana ("Del libro de...", "De la carta..."), quitar solo los números
  const existingFormula = c.match(/^((?:Del|De la|Lectura del|Lectura de la)\s+[^\d]+?)(?:\s+\d[\s\S]*)?$/i);
  if (existingFormula && existingFormula[1].trim().length > 10) {
    return existingFormula[1].trim().replace(/[.,;:]+$/, '');
  }

  // Cartas de san Pablo (fórmula mexicana CEM: "De la carta del apóstol san Pablo a...")
  if (lower.includes('romanos') || lower.startsWith('rm') || lower.startsWith('rom')) return 'De la carta del apóstol san Pablo a los Romanos';
  if (lower.includes('1 corintios') || lower.includes('1cor') || lower.includes('1 cor') || lower.startsWith('1 co')) return 'De la primera carta del apóstol san Pablo a los Corintios';
  if (lower.includes('2 corintios') || lower.includes('2cor') || lower.includes('2 cor') || lower.startsWith('2 co')) return 'De la segunda carta del apóstol san Pablo a los Corintios';
  if (lower.includes('gálatas') || lower.includes('galatas') || lower.startsWith('ga') || lower.startsWith('gál')) return 'De la carta del apóstol san Pablo a los Gálatas';
  if (lower.includes('efesios') || lower.startsWith('ef')) return 'De la carta del apóstol san Pablo a los Efesios';
  if (lower.includes('filipenses') || lower.startsWith('flp') || lower.startsWith('fil')) return 'De la carta del apóstol san Pablo a los Filipenses';
  if (lower.includes('colosenses') || lower.startsWith('col')) return 'De la carta del apóstol san Pablo a los Colosenses';
  if (lower.includes('1 tesalonicenses') || lower.includes('1tes') || lower.startsWith('1 ts')) return 'De la primera carta del apóstol san Pablo a los Tesalonicenses';
  if (lower.includes('2 tesalonicenses') || lower.includes('2tes') || lower.startsWith('2 ts')) return 'De la segunda carta del apóstol san Pablo a los Tesalonicenses';
  if (lower.includes('1 timoteo') || lower.includes('1tim') || lower.startsWith('1 tm')) return 'De la primera carta del apóstol san Pablo a Timoteo';
  if (lower.includes('2 timoteo') || lower.includes('2tim') || lower.startsWith('2 tm')) return 'De la segunda carta del apóstol san Pablo a Timoteo';
  if (lower.includes('tito') || lower.startsWith('tit')) return 'De la carta del apóstol san Pablo a Tito';
  if (lower.includes('filemón') || lower.includes('filemon') || lower.startsWith('flm')) return 'De la carta del apóstol san Pablo a Filemón';
  if (lower.includes('hebreos') || lower.startsWith('hb') || lower.startsWith('heb')) return 'De la carta a los Hebreos';

  // Cartas Católicas
  if (lower.includes('santiago') || lower.startsWith('stgo') || lower.startsWith('st')) return 'De la carta del apóstol Santiago';
  if (lower.includes('1 pedro') || lower.includes('1pedro') || lower.includes('1 p') || lower.startsWith('1p')) return 'De la primera carta del apóstol san Pedro';
  if (lower.includes('2 pedro') || lower.includes('2pedro') || lower.includes('2 p') || lower.startsWith('2p')) return 'De la segunda carta del apóstol san Pedro';
  if (lower.includes('1 juan') || lower.includes('1juan') || lower.includes('1 jn') || lower.startsWith('1jn')) return 'De la primera carta del apóstol san Juan';
  if (lower.includes('2 juan') || lower.includes('2juan') || lower.includes('2 jn') || lower.startsWith('2jn')) return 'De la segunda carta del apóstol san Juan';
  if (lower.includes('3 juan') || lower.includes('3juan') || lower.includes('3 jn') || lower.startsWith('3jn')) return 'De la tercera carta del apóstol san Juan';
  if (lower.includes('judas') || lower.startsWith('jds')) return 'De la carta del apóstol san Judas';

  // Libros históricos y proféticos del NT
  if (lower.includes('hechos') || lower.startsWith('hch') || lower.startsWith('act')) return 'Del libro de los Hechos de los Apóstoles';
  if (lower.includes('apocalipsis') || lower.startsWith('ap') || lower.startsWith('apoc')) return 'Del libro del Apocalipsis del apóstol san Juan';

  // Profetas del AT
  if (lower.includes('ezequiel') || lower.startsWith('ez')) return 'Del libro del profeta Ezequiel';
  if (lower.includes('isaías') || lower.includes('isaias') || lower.startsWith('is')) return 'Del libro del profeta Isaías';
  if (lower.includes('jeremías') || lower.includes('jeremias') || lower.startsWith('jr')) return 'Del libro del profeta Jeremías';
  if (lower.includes('daniel') || lower.startsWith('dn')) return 'Del libro del profeta Daniel';
  if (lower.includes('oseas') || lower.startsWith('os')) return 'Del libro del profeta Oseas';
  if (lower.includes('joel') || lower.startsWith('jl')) return 'Del libro del profeta Joel';
  if (lower.includes('amós') || lower.includes('amos') || lower.startsWith('am')) return 'Del libro del profeta Amós';
  if (lower.includes('abdías') || lower.includes('abdias') || lower.startsWith('abd')) return 'Del libro del profeta Abdías';
  if (lower.includes('jonás') || lower.includes('jonas') || lower.startsWith('jon')) return 'Del libro del profeta Jonás';
  if (lower.includes('miqueas') || lower.startsWith('miq')) return 'Del libro del profeta Miqueas';
  if (lower.includes('nahúm') || lower.includes('nahum') || lower.startsWith('nah')) return 'Del libro del profeta Nahúm';
  if (lower.includes('habacuc') || lower.startsWith('hab')) return 'Del libro del profeta Habacuc';
  if (lower.includes('sofonías') || lower.includes('sofonias') || lower.startsWith('sof')) return 'Del libro del profeta Sofonías';
  if (lower.includes('ageo') || lower.startsWith('ag')) return 'Del libro del profeta Ageo';
  if (lower.includes('zacarías') || lower.includes('zacarias') || lower.startsWith('zac')) return 'Del libro del profeta Zacarías';
  if (lower.includes('malaquías') || lower.includes('malaquias') || lower.startsWith('mal')) return 'Del libro del profeta Malaquías';
  if (lower.includes('baruc') || lower.startsWith('ba')) return 'Del libro del profeta Baruc';
  if (lower.includes('lamentaciones') || lower.startsWith('lam')) return 'Del libro de las Lamentaciones';

  // Pentateuco
  if (lower.includes('génesis') || lower.includes('genesis') || lower.startsWith('gn') || lower.startsWith('gen')) return 'Del libro del Génesis';
  if (lower.includes('éxodo') || lower.includes('exodo') || lower.startsWith('ex')) return 'Del libro del Éxodo';
  if (lower.includes('levítico') || lower.includes('levitico') || lower.startsWith('lv') || lower.startsWith('lev')) return 'Del libro del Levítico';
  if (lower.includes('números') || lower.includes('numeros') || lower.startsWith('nm') || lower.startsWith('num')) return 'Del libro de los Números';
  if (lower.includes('deuteronomio') || lower.startsWith('dt')) return 'Del libro del Deuteronomio';

  // Libros históricos y sapienciales
  if (lower.includes('josué') || lower.includes('josue') || lower.startsWith('jos')) return 'Del libro de Josué';
  if (lower.includes('jueces') || lower.startsWith('jue')) return 'Del libro de los Jueces';
  if (lower.includes('rut') || lower.startsWith('rt')) return 'Del libro de Rut';
  if (lower.includes('1 samuel') || lower.includes('1sam') || lower.includes('1 sam') || lower.startsWith('1 s')) return 'Del primer libro de Samuel';
  if (lower.includes('2 samuel') || lower.includes('2sam') || lower.includes('2 sam') || lower.startsWith('2 s')) return 'Del segundo libro de Samuel';
  if (lower.includes('1 reyes') || lower.includes('1reyes') || lower.includes('1 r') || lower.startsWith('1 re')) return 'Del primer libro de los Reyes';
  if (lower.includes('2 reyes') || lower.includes('2reyes') || lower.includes('2 r') || lower.startsWith('2 re')) return 'Del segundo libro de los Reyes';
  if (lower.includes('1 crónicas') || lower.includes('1 cronicas') || lower.includes('1 cro') || lower.startsWith('1 cr')) return 'Del primer libro de las Crónicas';
  if (lower.includes('2 crónicas') || lower.includes('2 cronicas') || lower.includes('2 cro') || lower.startsWith('2 cr')) return 'Del segundo libro de las Crónicas';
  if (lower.includes('esdras') || lower.startsWith('esd')) return 'Del libro de Esdras';
  if (lower.includes('nehemías') || lower.includes('nehemias') || lower.startsWith('neh')) return 'Del libro de Nehemías';
  if (lower.includes('tobías') || lower.includes('tobias') || lower.startsWith('tb')) return 'Del libro de Tobías';
  if (lower.includes('judit') || lower.startsWith('jdt')) return 'Del libro de Judit';
  if (lower.includes('ester') || lower.startsWith('est')) return 'Del libro de Ester';
  if (lower.includes('1 macabeos') || lower.includes('1mac') || lower.startsWith('1 m')) return 'Del primer libro de los Macabeos';
  if (lower.includes('2 macabeos') || lower.includes('2mac') || lower.startsWith('2 m')) return 'Del segundo libro de los Macabeos';
  if (lower.includes('job')) return 'Del libro de Job';
  if (lower.includes('proverbios') || lower.startsWith('pr') || lower.startsWith('prov')) return 'Del libro de los Proverbios';
  if (lower.includes('eclesiastés') || lower.includes('eclesiastes') || lower.includes('qohélet') || lower.includes('qohelet') || lower.startsWith('ecl') || lower.startsWith('qoh')) return 'Del libro del Eclesiastés';
  if (lower.includes('cantar') || lower.startsWith('ct')) return 'Del libro del Cantar de los Cantares';
  if (lower.includes('sabiduría') || lower.includes('sabiduria') || lower.startsWith('sb') || lower.startsWith('sab')) return 'Del libro de la Sabiduría';
  if (lower.includes('eclesiástico') || lower.includes('eclesiastico') || lower.includes('sirácide') || lower.includes('siracide') || lower.startsWith('si') || lower.startsWith('eclo')) return 'Del libro del Eclesiástico (Sirácide)';

  return tipo === 'segunda' ? 'De la Sagrada Escritura' : 'De la Sagrada Escritura';
}

/**
 * Extrae una cita bíblica breve y limpia (ej. "Lc 2, 22-40" o "Gn 15, 1-6; 21, 1-3")
 * evitando repetir la fórmula "Del santo Evangelio según san Lucas" dos veces.
 */
export function extractCleanCitation(cita: string = ''): string {
  const c = (cita || '').trim();
  if (!c) return '';

  const numsMatch = c.match(/(\d+\s*,\s*[\d\s,.\-;a-zA-Z]+)$/);
  const nums = numsMatch ? numsMatch[1].trim() : '';
  const lower = c.toLowerCase();

  if (nums) {
    if (lower.includes('mateo')) return `Mt ${nums}`;
    if (lower.includes('marcos')) return `Mc ${nums}`;
    if (lower.includes('lucas')) return `Lc ${nums}`;
    if (lower.includes('juan') && !lower.includes('carta') && !lower.includes('apocalipsis')) return `Jn ${nums}`;
    if (lower.includes('génesis') || lower.includes('genesis')) return `Gn ${nums}`;
    if (lower.includes('isaías') || lower.includes('isaias')) return `Is ${nums}`;
    if (lower.includes('hebreos')) return `Heb ${nums}`;
    if (lower.includes('hechos')) return `Hch ${nums}`;
    if (lower.includes('romanos')) return `Rm ${nums}`;
    if (lower.includes('colosenses')) return `Col ${nums}`;
    if (lower.includes('filipenses')) return `Flp ${nums}`;
    if (lower.includes('efesios')) return `Ef ${nums}`;
    if (lower.includes('gálatas') || lower.includes('galatas')) return `Gál ${nums}`;
    if (lower.includes('tito')) return `Tit ${nums}`;
    if (lower.includes('cantar')) return `Cant ${nums}`;
    if (lower.includes('eclesiástico') || lower.includes('sirácide')) return `Eclo ${nums}`;
    if (lower.includes('1 juan') || lower.includes('primera carta') && lower.includes('juan')) return `1 Jn ${nums}`;
    if (lower.includes('1 corintios') || lower.includes('primera carta') && lower.includes('corintios')) return `1 Cor ${nums}`;
    if (lower.includes('2 corintios') || lower.includes('segunda carta') && lower.includes('corintios')) return `2 Cor ${nums}`;
    if (lower.includes('1 tesalonicenses') || lower.includes('primera carta') && lower.includes('tesalonicenses')) return `1 Tes ${nums}`;
    if (lower.includes('1 pedro') || lower.includes('primera carta') && lower.includes('pedro')) return `1 Pe ${nums}`;
    // Si trae prefijo "Del libro de X 1, 2", devolver "X 1, 2"
    return c.replace(/^(?:Del|De la|Lectura del|Lectura de la)\s+(?:libro\s+del?\s+(?:profeta\s+)?|carta\s+del\s+ap[oó]stol\s+san\s+Pablo\s+a\s+(?:los\s+)?|santo\s+Evangelio\s+seg[uú]n\s+)/i, '').trim();
  }

  return c.replace(/^(?:Del|De la|Lectura del|Lectura de la)\s+/i, '').trim();
}

/**
 * Nombre del evangelista para el diálogo oficial del Misal Mexicano:
 * "san Mateo", "san Marcos", "san Lucas", "san Juan"
 */
export function getGospelEvangelistName(cita: string = ''): string {
  const lower = cita.toLowerCase();
  if (lower.includes('mateo') || lower.startsWith('mt')) return 'san Mateo';
  if (lower.includes('marcos') || lower.startsWith('mc')) return 'san Marcos';
  if (lower.includes('lucas') || lower.startsWith('lc')) return 'san Lucas';
  if (lower.includes('juan') || lower.startsWith('jn')) return 'san Juan';
  return 'san Mateo';
}

/**
 * Limpieza litúrgica defensiva de lecturas y evangelios:
 * elimina artefactos ([Forma] breve], versículos pegados, cierres duplicados, Credo/Peticiones pegadas).
 */
export function cleanReadingText(text: string = ''): string {
  return (text || '')
    .replace(/^\s*\[?\s*Forma\s*\]?\s*\n*\s*(?:breve|larga)\s*\]\s*/i, '')
    .replace(/^\s*\[\s*Forma\s+(?:breve|larga)\s*\]\s*/i, '')
    .replace(/^\s*\d{1,3}\s*,\s*\d{1,3}(?:[\-.\s;\d]*)?(?=[A-ZÁÉÍÓÚÑ¡¿“"])/, '')
    .split(/\n+\s*(?:Se\s+dice\s*\n*\s*Credo|ORACI[OÓ]N\s+DE\s+LOS\s+FIELES)\b/i)[0]
    .replace(/\s*Palabra de Dios\.?\s*$/i, '')
    .replace(/\s*Palabra del Señor\.?\s*$/i, '')
    // Evitar huecos dobles artificiales a mitad de una misma frase (ej. coma seguida de minúscula)
    .replace(/,\n\n(?=[a-záéíóúñ])/g, ',\n')
    .trim();
}

/**
 * Separa la Aclamación antes del Evangelio en sus 3 partes litúrgicas
 * para imprimir las siglas (℟.) en rojo y la Sagrada Escritura en tinta negra.
 */
export function parseGospelAcclamation(
  rawText: string = '',
  isLent: boolean = false
): { refrainOpen: string; verse: string; refrainClose: string } {
  const defaultRefrain = isLent ? 'Honor y gloria a ti, Señor Jesús.' : 'Aleluya, aleluya.';
  const defaultClose = isLent ? 'Honor y gloria a ti, Señor Jesús.' : 'Aleluya.';

  const cleaned = (rawText || '').trim();
  if (!cleaned) {
    return { refrainOpen: defaultRefrain, verse: '', refrainClose: defaultClose };
  }

  const lines = cleaned
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  let refrainOpen = defaultRefrain;
  let refrainClose = defaultClose;
  const verseLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isRefrainLine = /^R[\./]?\s*/i.test(line) || /^(?:Aleluya|Honor y gloria)/i.test(line);
    if (i === 0 && isRefrainLine) {
      refrainOpen = line.replace(/^R[\./]?\s*/i, '').trim() || defaultRefrain;
    } else if (i === lines.length - 1 && isRefrainLine) {
      refrainClose = line.replace(/^R[\./]?\s*/i, '').trim() || defaultClose;
    } else {
      verseLines.push(line.replace(/^V[\./]?\s*/i, '').trim());
    }
  }

  return {
    refrainOpen,
    verse: verseLines.join(' ').trim(),
    refrainClose,
  };
}
