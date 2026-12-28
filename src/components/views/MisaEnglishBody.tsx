import React, { useEffect, useMemo, useState } from 'react';
import { LiturgicalDay } from '../../types/liturgia';
import { ArabesqueDivider, MissalDivider, MissalParagraph } from '../sacred/SacredOrnaments';
import { EucharisticPrayerRenderer } from '../sacred/EucharisticPrayerRenderer';
import { CanonKey, CANON_SELECTOR_LIST, PLEGARIA_EUCARISTICA_DATA } from '../../data/plegariasEucaristicas';
import { getProperEucharisticGuidance } from '../../data/prefaciosMisal';
import {
  getLiturgicalGreetingForDay,
  getPenitentialActForDay,
  PENITENTIAL_FORMS_ORDER,
  PRIVATE_COMMUNION_PRAYERS,
  DISMISSAL_FORMULAS,
} from '../../data/saludosLiturgicos';
import { cleanReadingText } from '../../utils/lectionaryFormatter';

interface MisaEnglishBodyProps {
  day: LiturgicalDay;
  activeTab: 'completa' | 'palabra' | 'altar';
  includeGloria: boolean;
  includeCredo: boolean;
  selectedCanon: CanonKey;
  onSelectCanon: (canon: CanonKey) => void;
  isVigiliaMode: boolean;
}

function getEnglishEvangelist(cita: string = ''): string {
  const low = cita.toLowerCase();
  if (low.includes('matt') || low.includes('mateo') || low.startsWith('mt')) return 'Matthew';
  if (low.includes('mark') || low.includes('marcos') || low.startsWith('mc') || low.startsWith('mk')) return 'Mark';
  if (low.includes('luke') || low.includes('lucas') || low.startsWith('lc') || low.startsWith('lk')) return 'Luke';
  if (low.includes('john') || low.includes('juan') || low.startsWith('jn')) return 'John';
  return 'Luke';
}

/**
 * Complete Roman Missal (3rd Typical Edition · USCCB) & Lectionary (NABRE)
 * English Mass with the EXACT SAME liturgical organization, proper Prefaces,
 * full Eucharistic Prayers with rubrics, Embolism, and Solemn Blessing as Spanish.
 */
export const MisaEnglishBody: React.FC<MisaEnglishBodyProps> = ({
  day,
  activeTab,
  includeGloria,
  includeCredo,
  selectedCanon,
  onSelectCanon,
  isVigiliaMode,
}) => {
  const p = day.liturgia_palabra;
  const properEn = useMemo(() => getProperEucharisticGuidance(day, 'en'), [day]);
  const greetingInfo = useMemo(() => getLiturgicalGreetingForDay(day), [day]);
  const penitentialInfo = useMemo(() => getPenitentialActForDay(day), [day]);
  const [greetingOffset, setGreetingOffset] = useState(0);
  const [penitentialOffset, setPenitentialOffset] = useState(0);
  const [prefaceOffset, setPrefaceOffset] = useState(0);
  const [privateCommIdx, setPrivateCommIdx] = useState(0);
  const [dismissalIdx, setDismissalIdx] = useState(0);
  useEffect(() => {
    setGreetingOffset(0);
    setPenitentialOffset(0);
    setPrefaceOffset(0);
    setPrivateCommIdx(0);
    setDismissalIdx(0);
  }, [day.fecha]);
  const activePrefaceEn =
    properEn.prefaciosOpciones[
      (properEn.prefacioDefaultIndex + prefaceOffset) % properEn.prefaciosOpciones.length
    ];
  const activeGreeting =
    greetingInfo.options[(greetingInfo.defaultIndex + greetingOffset) % greetingInfo.options.length];
  const defaultPenIdx = PENITENTIAL_FORMS_ORDER.indexOf(penitentialInfo.defaultForm);
  const activePenitentialForm =
    PENITENTIAL_FORMS_ORDER[(defaultPenIdx + penitentialOffset) % PENITENTIAL_FORMS_ORDER.length];
  const activePenitentialLabelEn =
    activePenitentialForm === 'forma1'
      ? 'Form A (Confiteor)'
      : activePenitentialForm === 'forma2'
        ? 'Form B (Dialogue)'
        : 'Form C (Invocations)';
  const isLent = day.tiempo_liturgico === 'Cuaresma' || day.tiempo_liturgico === 'Semana Santa';
  const isBaptismalSeason = isLent || day.tiempo_liturgico === 'Pascua';
  const isKneelSolemnity = (day.fecha || '').endsWith('-12-25') || (day.fecha || '').endsWith('-03-25');

  if (activeTab === 'altar') {
    return (
      <div className="space-y-8">
        {day.antifona_entrada && (
          <div className="space-y-1.5">
            <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
              Entrance Antiphon
            </span>
            <p className="font-serif italic text-[18.5px] leading-relaxed">{day.antifona_entrada}</p>
          </div>
        )}

        <div className="space-y-2.5">
          <MissalDivider symbol="❖" label="Greeting" vigilia={isVigiliaMode} />
          <p className="priest-voice">
            <strong className="text-[#9E1B1B]">✠</strong> In the name of the Father, and of the Son, and of the Holy Spirit.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          <p className="priest-voice pt-1">
            The grace of our Lord Jesus Christ,
            <br />
            and the love of God,
            <br />
            and the communion of the Holy Spirit be with you all.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
        </div>

        {day.oracion_colecta && (
          <div className="space-y-2.5 pt-2">
            <MissalDivider symbol="❖" label="Collect" vigilia={isVigiliaMode} />
            <p className="priest-voice">Let us pray.</p>
            <MissalParagraph text={day.oracion_colecta} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          </div>
        )}

        {day.oracion_fieles && day.oracion_fieles.length > 0 && (
          <div className="space-y-4 pt-2">
            <MissalDivider symbol="❖" label="Universal Prayer (Prayer of the Faithful)" vigilia={isVigiliaMode} />
            <div className="text-right">
              <span className="rubric text-sm">Stand</span>
            </div>
            <p className="priest-voice">
              Let us pray to God our almighty Father, presenting our petitions with one heart:
            </p>
            <div className="space-y-3.5 pl-1">
              {day.oracion_fieles.map((pet, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-[#1A1A1A]">
                    <span className="text-[#9E1B1B] mr-2">❖</span>
                    {pet}
                  </p>
                  <p className="pl-5 assembly-response text-[17.5px]">
                    <span className="rubric mr-1.5">℟.</span>Lord, hear our prayer.
                  </p>
                </div>
              ))}
            </div>
            <p className="priest-voice pt-2">
              Hear, O Father, the prayers of your people, and grant what we have asked in faith. Through Christ our Lord.
            </p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          </div>
        )}

        {day.oracion_ofrendas && (
          <div className="space-y-2.5 pt-2">
            <MissalDivider symbol="❖" label="Prayer over the Offerings" vigilia={isVigiliaMode} />
            <MissalParagraph text={day.oracion_ofrendas} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          </div>
        )}

        <div className="space-y-3">
          <MissalDivider symbol="✠" label={properEn.prefacioTitulo} vigilia={isVigiliaMode} />
          <p className="rubric text-center text-[14.5px]">{properEn.prefacioSubtitulo}</p>
          <div className="space-y-2">
            <div className="space-y-0.5">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>The Lord be with you.</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
            </div>
            <div className="space-y-0.5">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Lift up your hearts.</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>We lift them up to the Lord.</p>
            </div>
            <div className="space-y-0.5">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Let us give thanks to the Lord our God.</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>It is right and just.</p>
            </div>
          </div>
          <MissalParagraph text={properEn.prefacioTexto} className="priest-voice missal-prose whitespace-pre-line pt-1" />
        </div>

        {properEn.communicantes && (
          <div className="pl-3.5 border-l-2 border-[#9E1B1B]/70 space-y-1.5">
            <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
              {properEn.communicantes.titulo}
            </span>
            <p className="priest-voice text-[18px] leading-[1.7]">{properEn.communicantes.texto}</p>
          </div>
        )}

        {day.antifona_comunion && (
          <div className="space-y-1.5 pt-2">
            <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
              Communion Antiphon
            </span>
            <p className="font-serif italic text-[18.5px] leading-relaxed">{day.antifona_comunion}</p>
          </div>
        )}

        {day.oracion_comunion && (
          <div className="space-y-2.5 pt-2">
            <MissalDivider symbol="❖" label="Prayer after Communion" vigilia={isVigiliaMode} />
            <p className="priest-voice">Let us pray.</p>
            <MissalParagraph text={day.oracion_comunion} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          </div>
        )}

        {properEn.bendicionSolemne && (
          <div className="space-y-3">
            <MissalDivider symbol="❖" label={properEn.bendicionSolemne.titulo} vigilia={isVigiliaMode} />
            <p className="rubric text-[15px]">Bow down for the blessing.</p>
            <div className="space-y-3">
              {properEn.bendicionSolemne.invocaciones.map((inv, idx) => (
                <div key={idx} className="space-y-0.5">
                  <p className="priest-voice">{inv}</p>
                  <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {/* I. INTRODUCTORY RITES */}
      <section className={`space-y-6 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
        <div className="space-y-1">
          <ArabesqueDivider label="I. Introductory Rites" color={day.color} vigilia={isVigiliaMode} />
          <div className="text-right">
            <span className="rubric text-sm">Stand</span>
          </div>
        </div>

        {day.antifona_entrada && (
          <div className="space-y-1.5">
            <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
              Entrance Antiphon
            </span>
            <p className="font-serif italic text-[18.5px] leading-relaxed">{day.antifona_entrada}</p>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="rubric">The Priest and the faithful sign themselves with the Sign of the Cross:</div>
            <button
              type="button"
              onClick={() => setGreetingOffset((o) => o + 1)}
              className="rubric text-xs underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer no-print shrink-0"
            >
              {activeGreeting.labelEn} · other formula
            </button>
          </div>
          <p className="priest-voice">
            <strong className="text-[#9E1B1B]">✠</strong> In the name of the Father, and of the Son, and of the Holy Spirit.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          <p className="priest-voice pt-1.5">
            {activeGreeting.linesEn.map((line, i) => (
              <React.Fragment key={i}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
        </div>

        {/* Penitential Act — 3 Official USCCB Forms (A, B, C) with weekly rotation */}
        <div className="space-y-3.5 pt-2">
          <MissalDivider symbol="❖" label="Penitential Act" vigilia={isVigiliaMode} />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="rubric">The Priest invites the faithful to the Penitential Act:</div>
            <button
              type="button"
              onClick={() => setPenitentialOffset((o) => o + 1)}
              className="rubric text-xs underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer no-print shrink-0"
            >
              {activePenitentialLabelEn} · other form
            </button>
          </div>
          <p className="priest-voice">
            Brethren (brothers and sisters), let us acknowledge our sins,
            <br />
            and so prepare ourselves to celebrate the sacred mysteries.
          </p>
          <div className="rubric">
            {activePenitentialForm === 'forma1'
              ? 'A brief pause for silence follows. Then all recite together:'
              : 'A brief pause for silence follows. Then the Priest says:'}
          </div>

          {activePenitentialForm === 'forma1' && (
            <div className="pl-3.5 border-l-2 border-[#B89758]/70 space-y-1.5">
              <p>
                I confess to almighty God
                <br />
                and to you, my brothers and sisters,
                <br />
                that I have greatly sinned,
                <br />
                in my thoughts and in my words,
                <br />
                in what I have done and in what I have failed to do,
              </p>
              <p className="rubric text-[15px]">And, striking their breast, they say:</p>
              <p>through my fault, through my fault, through my most grievous fault;</p>
              <p>
                therefore I ask blessed Mary ever-Virgin,
                <br />
                all the Angels and Saints,
                <br />
                and you, my brothers and sisters,
                <br />
                to pray for me to the Lord our God.
              </p>
            </div>
          )}

          {activePenitentialForm === 'forma2' && (
            <div className="space-y-2.5 pl-1">
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Have mercy on us, O Lord.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>For we have sinned against you.</p>
              </div>
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Show us, O Lord, your mercy.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And grant us your salvation.</p>
              </div>
            </div>
          )}

          {activePenitentialForm === 'forma3' && (
            <div className="space-y-2.5 pl-1">
              {penitentialInfo.tropes.map((trope, idx) => (
                <div key={idx} className="space-y-0.5">
                  <p className="priest-voice">
                    <span className="rubric mr-1.5">℣.</span>
                    {trope.invocationEn}
                  </p>
                  <p className="assembly-response pl-4">
                    <span className="rubric mr-1.5">℟.</span>
                    {trope.responseEn}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="rubric">The absolution by the Priest follows:</div>
          <p className="priest-voice">
            May almighty God have mercy on us,
            <br />
            forgive us our sins,
            <br />
            and bring us to everlasting life.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>

          {activePenitentialForm !== 'forma3' && (
            <div className="pt-2 space-y-2.5">
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Lord, have mercy.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Lord, have mercy.</p>
              </div>
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Christ, have mercy.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Christ, have mercy.</p>
              </div>
              <div className="space-y-0.5">
                <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Lord, have mercy.</p>
                <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Lord, have mercy.</p>
              </div>
            </div>
          )}
        </div>

        {/* Gloria */}
        {includeGloria && (
          <div className="space-y-3.5 pt-2">
            <MissalDivider symbol="❖" label="Gloria" vigilia={isVigiliaMode} />
            <div className="flex items-center justify-between">
              <span className="rubric text-sm">Sung or recited</span>
              <span className="rubric text-sm">Stand</span>
            </div>
            <div className="missal-prose space-y-3">
              <p>
                Glory to God in the highest,
                <br />
                and on earth peace to people of good will.
              </p>
              <p>
                We praise you, we bless you,
                <br />
                we adore you, we glorify you,
                <br />
                we give you thanks for your great glory,
                <br />
                Lord God, heavenly King,
                <br />
                O God, almighty Father.
              </p>
              <p>
                Lord Jesus Christ, Only Begotten Son,
                <br />
                Lord God, Lamb of God, Son of the Father,
                <br />
                you take away the sins of the world, have mercy on us;
                <br />
                you take away the sins of the world, receive our prayer;
                <br />
                you are seated at the right hand of the Father, have mercy on us.
              </p>
              <p>
                For you alone are the Holy One,
                <br />
                you alone are the Lord,
                <br />
                you alone are the Most High, Jesus Christ,
                <br />
                with the Holy Spirit,
                <br />
                in the glory of God the Father. Amen.
              </p>
            </div>
          </div>
        )}

        {/* Collect */}
        {day.oracion_colecta && (
          <div className="space-y-2.5 pt-2">
            <MissalDivider symbol="❖" label="Collect" vigilia={isVigiliaMode} />
            <p className="priest-voice">Let us pray.</p>
            <MissalParagraph text={day.oracion_colecta} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          </div>
        )}
      </section>

      {/* II. LITURGY OF THE WORD (USCCB / NABRE) */}
      <section className="space-y-8 pt-2">
        <div className="space-y-1">
          <ArabesqueDivider label="II. Liturgy of the Word" color={day.color} vigilia={isVigiliaMode} />
          <div className="text-right">
            <span className="rubric text-sm">Sit</span>
          </div>
        </div>

        {p.primera_lectura && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="missal-small-caps text-base sm:text-lg font-semibold text-[#9E1B1B]">
                First Reading
              </h3>
              <span className="rubric text-[14px]">{p.primera_lectura.cita}</span>
            </div>
            <p className="font-serif italic font-semibold text-[#9E1B1B] text-[17.5px]">
              A reading from the {p.primera_lectura.titulo}
            </p>
            <MissalParagraph
              text={cleanReadingText(p.primera_lectura.texto)}
              className="missal-prose whitespace-pre-line"
            />
            <div className="pt-2">
              <p className="priest-voice text-[17px]">The word of the Lord.</p>
              <p className="assembly-response pl-4 text-[17px]">
                <span className="rubric mr-1.5">℟.</span>Thanks be to God.
              </p>
            </div>
          </div>
        )}

        {p.salmo_responsorial && (
          <div className="space-y-4 pt-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="missal-small-caps text-base sm:text-lg font-semibold text-[#9E1B1B]">
                Responsorial Psalm
              </span>
              <span className="rubric text-[14px]">{p.salmo_responsorial.cita}</span>
            </div>
            <p className="pl-3.5 border-l-2 border-[#9E1B1B] text-[#1A1A1A] font-serif font-semibold text-[18.5px] leading-snug py-0.5">
              <span className="rubric font-normal mr-1.5">℟.</span>
              {p.salmo_responsorial.respuesta}
            </p>
            <div className="text-[#1A1A1A] text-[18px] leading-[1.72] font-serif space-y-5">
              {(p.salmo_responsorial.texto || '')
                .split(/\n{2,}/)
                .map((s) => s.trim())
                .filter(Boolean)
                .map((stanza, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <p className="whitespace-pre-line">{stanza}</p>
                    <p className="pl-4 text-[17.5px] assembly-response">
                      <span className="rubric font-normal mr-1.5">℟.</span>
                      {p.salmo_responsorial.respuesta}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        )}

        {p.segunda_lectura && (
          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="missal-small-caps text-base sm:text-lg font-semibold text-[#9E1B1B]">
                Second Reading
              </h3>
              <span className="rubric text-[14px]">{p.segunda_lectura.cita}</span>
            </div>
            <p className="font-serif italic font-semibold text-[#9E1B1B] text-[17.5px]">
              A reading from the {p.segunda_lectura.titulo}
            </p>
            <MissalParagraph
              text={cleanReadingText(p.segunda_lectura.texto)}
              className="missal-prose whitespace-pre-line"
            />
            <div className="pt-2">
              <p className="priest-voice text-[17px]">The word of the Lord.</p>
              <p className="assembly-response pl-4 text-[17px]">
                <span className="rubric mr-1.5">℟.</span>Thanks be to God.
              </p>
            </div>
          </div>
        )}

        <div className="space-y-2 pt-2">
          <div className="flex items-baseline justify-between gap-2">
            <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              Gospel Acclamation
            </span>
            <span className="rubric text-sm">Stand</span>
          </div>
          <p className="assembly-response text-[18px]">
            <span className="rubric font-normal mr-1.5">℟.</span>
            {isLent ? 'Praise to you, Lord Jesus Christ, King of endless glory!' : 'Alleluia, alleluia.'}
          </p>
        </div>

        {p.evangelio && (
          <div className="space-y-4 pt-2">
            <MissalDivider symbol="✠" label="Gospel" vigilia={isVigiliaMode} />
            <div className="flex justify-end">
              <span className="rubric text-[15px]">{p.evangelio.cita}</span>
            </div>
            <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1">
              <p className="rubric text-[13.5px]">
                Bowing profoundly before the altar, the Priest says quietly:
              </p>
              <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                Cleanse my heart and my lips, almighty God, that I may worthily proclaim your holy Gospel.
              </p>
            </div>
            <div className="pl-3.5 border-l-2 border-[#B89758]/80 space-y-1.5 text-[18px]">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>The Lord be with you.</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
              <p className="priest-voice pt-1.5">
                <strong className="text-[#9E1B1B] mr-1">✠</strong>
                A reading from the holy Gospel according to {getEnglishEvangelist(p.evangelio.cita)}.
              </p>
              <div className="rubric text-[14.5px]">
                Meanwhile he makes the Sign of the Cross on the book and on his forehead, lips, and breast; the people do the same.
              </div>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Glory to you, O Lord.</p>
            </div>
            <MissalParagraph
              text={cleanReadingText(p.evangelio.texto)}
              className="missal-prose whitespace-pre-line pt-1"
            />
            <div className="pt-2 space-y-2">
              <div>
                <p className="priest-voice text-[17.5px]">The Gospel of the Lord.</p>
                <p className="assembly-response pl-4 text-[17.5px]">
                  <span className="rubric mr-1.5">℟.</span>Praise to you, Lord Jesus Christ.
                </p>
              </div>
              <div className="pl-3.5 border-l border-[#E0D8CC] space-y-0.5">
                <p className="rubric text-[13.5px]">Then he kisses the book, saying quietly:</p>
                <p className="priest-voice text-[16px] opacity-90">
                  Through the words of the Gospel may our sins be wiped away.
                </p>
              </div>
            </div>
          </div>
        )}

        {includeCredo && (
          <div className="space-y-4 pt-2">
            <MissalDivider
              symbol="❖"
              label={isBaptismalSeason ? "The Apostles' Creed" : 'Profession of Faith'}
              vigilia={isVigiliaMode}
            />
            <div className="flex items-baseline justify-between gap-2">
              <span className="rubric text-sm">
                {isBaptismalSeason ? 'Baptismal Symbol · Lent & Easter' : 'The Nicene Creed'}
              </span>
              <span className="rubric text-sm">Stand</span>
            </div>
            {isBaptismalSeason ? (
              <p className="missal-prose whitespace-pre-line">
                {`I believe in God,\nthe Father almighty,\nCreator of heaven and earth,\nand in Jesus Christ, his only Son, our Lord,\nwho was conceived by the Holy Spirit,\nborn of the Virgin Mary,\nsuffered under Pontius Pilate,\nwas crucified, died and was buried;\nhe descended into hell;\non the third day he rose again from the dead;\nhe ascended into heaven,\nand is seated at the right hand of God the Father almighty;\nfrom there he will come to judge the living and the dead.\n\nI believe in the Holy Spirit,\nthe holy catholic Church,\nthe communion of saints,\nthe forgiveness of sins,\nthe resurrection of the body,\nand life everlasting. Amen.`}
              </p>
            ) : (
              <div className="missal-prose space-y-4">
                <p>
                  I believe in one God,
                  <br />
                  the Father almighty,
                  <br />
                  maker of heaven and earth,
                  <br />
                  of all things visible and invisible.
                </p>
                <div className="space-y-2">
                  <p>
                    I believe in one Lord Jesus Christ,
                    <br />
                    the Only Begotten Son of God,
                    <br />
                    born of the Father before all ages.
                    <br />
                    God from God, Light from Light,
                    <br />
                    true God from true God,
                    <br />
                    begotten, not made, consubstantial with the Father;
                    <br />
                    through him all things were made.
                    <br />
                    For us men and for our salvation he came down from heaven,
                  </p>
                  <p className="rubric text-[14.5px]">
                    {isKneelSolemnity
                      ? 'At the words that follow, up to and including “and became man”, all genuflect.'
                      : 'At the words that follow, up to and including “and became man”, all bow.'}
                  </p>
                  <p>
                    and by the Holy Spirit was incarnate of the Virgin Mary,
                    <br />
                    and became man.
                    <br />
                    For our sake he was crucified under Pontius Pilate,
                    <br />
                    he suffered death and was buried,
                    <br />
                    and rose again on the third day in accordance with the Scriptures.
                    <br />
                    He ascended into heaven and is seated at the right hand of the Father.
                    <br />
                    He will come again in glory to judge the living and the dead
                    <br />
                    and his kingdom will have no end.
                  </p>
                </div>
                <p>
                  I believe in the Holy Spirit, the Lord, the giver of life,
                  <br />
                  who proceeds from the Father and the Son,
                  <br />
                  who with the Father and the Son is adored and glorified,
                  <br />
                  who has spoken through the prophets.
                </p>
                <p>
                  I believe in one, holy, catholic and apostolic Church.
                  <br />
                  I confess one Baptism for the forgiveness of sins
                  <br />
                  and I look forward to the resurrection of the dead
                  <br />
                  and the life of the world to come. Amen.
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* III. LITURGY OF THE EUCHARIST — Complete proper Preface + full Eucharistic Prayer with rubrics */}
      <section className={`space-y-6 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
        <div className="space-y-1">
          <ArabesqueDivider label="III. Liturgy of the Eucharist" color={day.color} vigilia={isVigiliaMode} />
          <div className="text-right">
            <span className="rubric text-sm">Sit</span>
          </div>
        </div>

        <div className="space-y-3.5">
          <p className="rubric text-[14px]">
            The Priest, standing at the altar, takes the paten with the bread and holds it slightly raised above the altar with both hands, saying in a low voice:
          </p>
          <p className="priest-voice">
            Blessed are you, Lord God of all creation, for through your goodness we have received the bread we offer you: fruit of the earth and work of human hands, it will become for us the bread of life.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Blessed be God for ever.</p>

          <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1 pt-1">
            <p className="rubric text-[13.5px]">
              The Deacon, or the Priest, pours wine and a little water into the chalice, saying quietly:
            </p>
            <p className="priest-voice text-[16px] leading-relaxed opacity-90">
              By the mystery of this water and wine may we come to share in the divinity of Christ who humbled himself to share in our humanity.
            </p>
          </div>

          <p className="rubric text-[14px] pt-1">
            The Priest then takes the chalice and holds it slightly raised above the altar with both hands, saying in a low voice:
          </p>
          <p className="priest-voice">
            Blessed are you, Lord God of all creation, for through your goodness we have received the wine we offer you: fruit of the vine and work of human hands, it will become our spiritual drink.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Blessed be God for ever.</p>

          <div className="pl-3.5 border-l border-[#E0D8CC] space-y-2.5 pt-1">
            <div className="space-y-0.5">
              <p className="rubric text-[13.5px]">After this, the Priest, bowing profoundly, says quietly:</p>
              <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                With humble spirit and contrite heart may we be accepted by you, O Lord, and may our sacrifice in your sight this day be pleasing to you, Lord God.
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="rubric text-[13.5px]">Then the Priest, standing at the side of the altar, washes his hands, saying quietly:</p>
              <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                Wash me, O Lord, from my iniquity and cleanse me from my sin.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <p className="rubric text-[14px]">
            Standing at the center of the altar, facing the people, extending and then joining his hands, he says:
          </p>
          <p className="priest-voice">
            Pray, brethren (brothers and sisters), that my sacrifice and yours may be acceptable to God, the almighty Father.
          </p>
          <p className="rubric text-[13.5px]">The people rise and reply:</p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5">℟.</span>May the Lord accept the sacrifice at your hands for the praise and glory of his name, for our good and the good of all his holy Church.
          </p>
        </div>

        {day.oracion_ofrendas && (
          <div className="space-y-2.5 pt-2">
            <MissalDivider symbol="❖" label="Prayer over the Offerings" vigilia={isVigiliaMode} />
            <MissalParagraph text={day.oracion_ofrendas} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          </div>
        )}

        <MissalDivider symbol="✠" label="Preface & Eucharistic Prayer" vigilia={isVigiliaMode} />

        <div className="pl-3.5 border-l-2 border-[#B89758] space-y-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
              {properEn.plegariaSugerida}
            </span>
            <span className="rubric text-sm">Stand</span>
          </div>
          <p className="rubric text-[14.5px] leading-snug">{properEn.notaPlegaria}</p>
        </div>

        <div className="space-y-2.5 text-[18px]">
          <div className="space-y-0.5">
            <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>The Lord be with you.</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
          </div>
          <div className="space-y-0.5">
            <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Lift up your hearts.</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>We lift them up to the Lord.</p>
          </div>
          <div className="space-y-0.5">
            <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Let us give thanks to the Lord our God.</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>It is right and just.</p>
          </div>
        </div>

        {/* Proper Preface in English (USCCB) — with discreet option toggle */}
        <div className="space-y-2.5 pt-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {activePrefaceEn.titulo}
            </span>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="rubric text-sm">{activePrefaceEn.subtitulo}</span>
              {properEn.prefaciosOpciones.length > 1 && (
                <button
                  type="button"
                  onClick={() => setPrefaceOffset((o) => o + 1)}
                  className="rubric text-xs underline decoration-[#9E1B1B]/40 hover:decoration-[#9E1B1B] cursor-pointer no-print shrink-0"
                >
                  · other preface
                </button>
              )}
            </div>
          </div>
          <MissalParagraph
            text={activePrefaceEn.texto}
            className="priest-voice missal-prose whitespace-pre-line"
          />
        </div>

        {/* Sanctus */}
        <div className="space-y-2 pt-2">
          <div className="flex items-center justify-between">
            <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">Sanctus</span>
            <span className="rubric text-sm">Sung or recited</span>
          </div>
          <p className="pl-3.5 border-l-2 border-[#B89758]/70 font-serif text-[18.5px] leading-[1.7] text-[#1A1A1A]">
            Holy, Holy, Holy Lord God of hosts.
            <br />
            Heaven and earth are full of your glory.
            <br />
            Hosanna in the highest.
            <br />
            Blessed is he who comes in the name of the Lord.
            <br />
            Hosanna in the highest.
          </p>
        </div>

        {/* Complete Eucharistic Prayer (canonical order: Post-Sanctus -> Communicantes -> Epiclesis -> Institution/Consecration -> Anamnesis -> Doxology) */}
        <div className="space-y-4 pt-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E0D8CC] pb-2">
            <span className="missal-small-caps text-sm font-semibold text-[#9E1B1B]">
              {PLEGARIA_EUCARISTICA_DATA[selectedCanon].title.en}
            </span>
            <span className="rubric text-xs flex flex-wrap items-center gap-x-2.5 gap-y-1 no-print">
              {CANON_SELECTOR_LIST.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectCanon(item.key)}
                  title={item.tooltipEn}
                  className={`cursor-pointer ${
                    selectedCanon === item.key
                      ? 'font-bold underline decoration-[#9E1B1B]'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  {item.roman}
                </button>
              ))}
            </span>
          </div>

          <EucharisticPrayerRenderer
            canon={selectedCanon}
            lang="en"
            communicantesOverride={selectedCanon === 'canon1' ? properEn.communicantes : undefined}
            vigilia={isVigiliaMode}
          />
        </div>
      </section>

      {/* IV. THE COMMUNION RITE */}
      <section className={`space-y-6 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
        <div className="space-y-1">
          <ArabesqueDivider label="IV. The Communion Rite" color={day.color} vigilia={isVigiliaMode} />
          <div className="text-right">
            <span className="rubric text-sm">Stand</span>
          </div>
        </div>

        <div className="space-y-3">
          <p className="priest-voice">
            At the Savior’s command and formed by divine teaching, we dare to say:
          </p>
          <p className="pl-3.5 border-l-2 border-[#B89758]/70 font-serif text-[18.5px] leading-[1.72]">
            Our Father, who art in heaven,
            <br />
            hallowed be thy name;
            <br />
            thy kingdom come,
            <br />
            thy will be done on earth as it is in heaven.
            <br />
            Give us this day our daily bread,
            <br />
            and forgive us our trespasses,
            <br />
            as we forgive those who trespass against us;
            <br />
            and lead us not into temptation,
            <br />
            but deliver us from evil.
          </p>
          <div className="rubric pt-1">With hands extended, the Priest alone continues:</div>
          <p className="priest-voice">
            Deliver us, Lord, we pray, from every evil,
            <br />
            graciously grant peace in our days,
            <br />
            that, by the help of your mercy,
            <br />
            we may be always free from sin
            <br />
            and safe from all distress,
            <br />
            as we await the blessed hope
            <br />
            and the coming of our Savior, Jesus Christ.
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5">℟.</span>For the kingdom,
            <br />
            the power and the glory are yours
            <br />
            now and for ever.
          </p>
        </div>

        <div className="space-y-2.5 pt-2">
          <MissalDivider symbol="❖" label="Sign of Peace" vigilia={isVigiliaMode} />
          <div className="rubric">Then the Priest, with hands extended, says aloud:</div>
          <p className="priest-voice">
            Lord Jesus Christ, who said to your Apostles:
            <br />
            Peace I leave you, my peace I give you,
            <br />
            look not on our sins,
            <br />
            but on the faith of your Church,
            <br />
            and graciously grant her peace and unity
            <br />
            in accordance with your will.
          </p>
          <div className="rubric">He joins his hands:</div>
          <p className="priest-voice">Who live and reign for ever and ever.</p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          <div className="rubric pt-1">The Priest, turned towards the people, extending and then joining his hands, adds:</div>
          <div className="space-y-0.5">
            <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>The peace of the Lord be with you always.</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
          </div>
          <div className="rubric">Then, if appropriate, the Deacon, or the Priest, adds:</div>
          <p className="priest-voice">Let us offer each other the sign of peace.</p>
        </div>

        <div className="space-y-3 pt-2">
          <MissalDivider symbol="❖" label="Fraction & Lamb of God" vigilia={isVigiliaMode} />
          <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1">
            <p className="rubric text-[13.5px]">
              Then he takes the host, breaks it over the paten, and places a small piece in the chalice, saying quietly:
            </p>
            <p className="priest-voice text-[16px] leading-relaxed opacity-90">
              May this mingling of the Body and Blood of our Lord Jesus Christ bring eternal life to us who receive it.
            </p>
          </div>
          <div className="rubric">Meanwhile the following is sung or said:</div>
          <div className="space-y-3 pl-1">
            <div className="space-y-0.5">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Lamb of God, you take away the sins of the world,</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>have mercy on us.</p>
            </div>
            <div className="space-y-0.5">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Lamb of God, you take away the sins of the world,</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>have mercy on us.</p>
            </div>
            <div className="space-y-0.5">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>Lamb of God, you take away the sins of the world,</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>grant us peace.</p>
            </div>
          </div>

          <div className="pl-3.5 border-l border-[#E0D8CC] space-y-1 pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="rubric text-[13.5px]">Then the Priest, with hands joined, says quietly:</p>
              <span className="rubric text-xs flex items-center gap-2 no-print">
                {PRIVATE_COMMUNION_PRAYERS.map((opt, idx) => (
                  <button
                    key={opt.roman}
                    type="button"
                    onClick={() => setPrivateCommIdx(idx)}
                    className={`cursor-pointer ${
                      privateCommIdx === idx
                        ? 'font-bold underline decoration-[#9E1B1B]'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    {opt.roman}
                  </button>
                ))}
              </span>
            </div>
            <p className="priest-voice text-[16px] leading-relaxed opacity-90">
              {PRIVATE_COMMUNION_PRAYERS[privateCommIdx].en}
            </p>
          </div>
        </div>

        <div className="space-y-2.5 pt-2">
          <div className="rubric">
            The Priest genuflects, takes the host and, holding it slightly raised above the paten or above the chalice, while facing the people, says aloud:
          </div>
          <p className="priest-voice">
            Behold the Lamb of God,
            <br />
            behold him who takes away the sins of the world.
            <br />
            Blessed are those called to the supper of the Lamb.
          </p>
          <div className="rubric">And together with the people he adds once:</div>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5">℟.</span>Lord, I am not worthy
            <br />
            that you should enter under my roof,
            <br />
            but only say the word
            <br />
            and my soul shall be healed.
          </p>

          <div className="pl-3.5 border-l border-[#E0D8CC] space-y-2 pt-2">
            <div className="space-y-0.5">
              <p className="rubric text-[13.5px]">The Priest, facing the altar, says quietly:</p>
              <p className="priest-voice text-[16px] opacity-90">May the Body of Christ keep me safe for eternal life.</p>
              <p className="rubric text-[13.5px]">And he reverently consumes the Body of Christ. Then he takes the chalice and says quietly:</p>
              <p className="priest-voice text-[16px] opacity-90">May the Blood of Christ keep me safe for eternal life.</p>
              <p className="rubric text-[13.5px]">And he reverently consumes the Blood of Christ.</p>
            </div>
            <div className="space-y-0.5 pt-1">
              <p className="rubric text-[13.5px]">While purifying the paten and chalice, he says quietly:</p>
              <p className="priest-voice text-[16px] leading-relaxed opacity-90">
                What has passed our lips as food, O Lord, may we possess in purity of heart, that what has been given to us in time may be our healing for eternity.
              </p>
            </div>
          </div>
        </div>

        {day.antifona_comunion && (
          <div className="space-y-1.5 pt-2">
            <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B] block">
              Communion Antiphon
            </span>
            <p className="font-serif italic text-[18.5px] leading-relaxed">{day.antifona_comunion}</p>
          </div>
        )}

        {day.oracion_comunion && (
          <div className="space-y-2.5 pt-2">
            <MissalDivider symbol="❖" label="Prayer after Communion" vigilia={isVigiliaMode} />
            <p className="priest-voice">Let us pray.</p>
            <MissalParagraph text={day.oracion_comunion} className="priest-voice missal-prose" />
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          </div>
        )}
      </section>

      {/* V. THE CONCLUDING RITES */}
      <section className={`space-y-5 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
        <div className="space-y-1">
          <ArabesqueDivider label="V. The Concluding Rites" color={day.color} vigilia={isVigiliaMode} />
          <div className="text-right">
            <span className="rubric text-sm">Stand</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-0.5">
            <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>The Lord be with you.</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
          </div>

          {properEn.bendicionSolemne && (
            <div className="pl-3.5 border-l-2 border-[#B89758] space-y-3 py-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="missal-small-caps text-xs font-semibold text-[#9E1B1B]">
                  {properEn.bendicionSolemne.titulo}
                </span>
                <span className="rubric text-xs">Optional · Roman Missal</span>
              </div>
              <p className="rubric text-[15px]">Bow down for the blessing.</p>
              <div className="space-y-3 text-[17.5px]">
                {properEn.bendicionSolemne.invocaciones.map((inv, idx) => (
                  <div key={idx} className="space-y-0.5">
                    <p className="priest-voice">{inv}</p>
                    <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-1">
            <p className="rubric text-[14px]">The Priest blesses the people, saying:</p>
            <p className="priest-voice">
              May almighty God bless you,
              <br />
              the Father, and the Son, <strong className="text-[#9E1B1B]">✠</strong> and the Holy Spirit.
            </p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          </div>

          <div className="space-y-1 pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="rubric text-[14px]">Then the Deacon, or the Priest himself, with hands joined, says:</span>
              <span className="rubric text-xs flex items-center gap-2 no-print">
                {DISMISSAL_FORMULAS.map((opt, idx) => (
                  <button
                    key={opt.roman}
                    type="button"
                    onClick={() => setDismissalIdx(idx)}
                    className={`cursor-pointer ${
                      dismissalIdx === idx
                        ? 'font-bold underline decoration-[#9E1B1B]'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    {opt.roman}
                  </button>
                ))}
              </span>
            </div>
            <p className="priest-voice">{DISMISSAL_FORMULAS[dismissalIdx].en}</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Thanks be to God.</p>
            <p className="rubric text-[13.5px] pt-1">
              Then the Priest venerates the altar as usual with a kiss, and after making a profound bow with the ministers, he withdraws.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
