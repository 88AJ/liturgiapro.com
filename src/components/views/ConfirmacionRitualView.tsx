import React, { useState } from 'react';
import { ConfirmacionParams } from '../../types/liturgia';
import { MissalDivider, MissalParagraph, RubricatedText } from '../sacred/SacredOrnaments';
import { DialogueLine, OurFatherBlock } from './SacramentosInlineRites';
import { RiteSummaryNav, OrElseSeparator } from './BendicionalRites';
import {
  OBSERVACIONES_PREVIAS_CONFIRMACION,
  ANTIFONAS_ENTRADA_CONFIRMACION,
  COLECTAS_CONFIRMACION,
  LECCIONARIO_CONFIRMACION,
  HOMILIA_OFICIAL_CONFIRMACION,
  POSTCOMUNIONES_CONFIRMACION,
  BENDICION_SOLEMNE_CONFIRMACION,
} from '../../data/confirmacionRitualData';

interface ConfirmacionRitualViewProps {
  data: ConfirmacionParams;
  lang?: 'es' | 'en';
  vigilia?: boolean;
}

type ConfirmacionTab = 'cap1' | 'cap2' | 'cap3' | 'cap4' | 'normas';

const Num: React.FC<{ n: number | string }> = ({ n }) => (
  <span className="font-cinzel font-bold not-italic text-[#9E1B1B] mr-1.5">{n}.</span>
);

/**
 * Ritual para la Confirmación (Ordo Confirmationis · Pontifical Romano · CEM México / USCCB · nn. 1–66).
 * Incluye íntegramente:
 *   - Observaciones Previas (nn. 1–19)
 *   - Cap. I: Celebración de la Confirmación dentro de la Misa (nn. 20–45)
 *   - Cap. II: Celebración de la Confirmación fuera de la Misa (nn. 46–62)
 *   - Cap. III: Confirmación administrada por un ministro extraordinario (n. 63)
 *   - Cap. IV: Confirmación de un enfermo en peligro de muerte (nn. 64–66)
 */
export const ConfirmacionRitualView: React.FC<ConfirmacionRitualViewProps> = ({
  data,
  lang = 'es',
  vigilia = false,
}) => {
  const isEn = lang === 'en';
  const [tab, setTab] = useState<ConfirmacionTab>('cap1');

  // Selectores litúrgicos discretos
  const [antIdx, setAntIdx] = useState<number>(0);
  const [colectaIdx, setColectaIdx] = useState<number>(0);
  const [grupoEdad, setGrupoEdad] = useState<'ninos' | 'jovenes'>('jovenes');
  const [renunciaModo, setRenunciaModo] = useState<'breve' | 'triple'>('triple');
  const [orUnivModo, setOrUnivModo] = useState<'ministro' | 'confirmando' | 'form2'>('ministro');
  const [postComIdx, setPostComIdx] = useState<number>(0);
  const [bendModo, setBendModo] = useState<'solemne' | 'pueblo'>('solemne');

  const obispo = data.nombreObispo.trim() || 'N.';
  const pastor = data.nombrePastor.trim();
  const parroquia =
    data.nombreParroquia.trim() ||
    (isEn ? 'St. Peter the Apostle Parish' : 'Parroquia San Pedro Apóstol');
  const cantidad = data.cantidadConfirmandos.trim();
  const fecha = data.fecha.trim();

  const tabClass = (active: boolean) =>
    `font-serif italic transition cursor-pointer ${
      active
        ? vigilia
          ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
          : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
        : vigilia
          ? 'text-[#C8B99B] hover:text-[#FFF7E2]'
          : 'text-[#9E1B1B]/75 hover:text-[#9E1B1B]'
    }`;

  const subClass = (active: boolean) =>
    `font-serif italic text-xs transition cursor-pointer ${
      active
        ? vigilia
          ? 'text-[#F5DFAA] font-bold underline decoration-[#E8C36A] underline-offset-4'
          : 'text-[#9E1B1B] font-bold underline decoration-[#9E1B1B] underline-offset-4'
        : vigilia
          ? 'text-[#C8B99B]/80 hover:text-[#FFF7E2]'
          : 'text-[#6B6156] hover:text-[#9E1B1B]'
    }`;

  const renderPresentacionYHomilia = (nPres: number, nHom: number, nConc: number, isCap2 = false) => (
    <section id={isCap2 ? 'conf2-palabra' : 'conf1-palabra'} className="space-y-4 scroll-mt-24">
      <MissalDivider
        symbol="❖"
        label={
          isEn
            ? `Liturgy of the Word, Presentation & Homily (nn. ${isCap2 ? '47–50' : '24–27'})`
            : `Liturgia de la Palabra, Presentación y Homilía (nn. ${isCap2 ? '47–50' : '24–27'})`
        }
        vigilia={vigilia}
      />
      <p className="rubric">
        <Num n={isCap2 ? 47 : 24} />
        {isCap2
          ? isEn
            ? 'The Celebration of the Word of God follows, proclaiming at least one reading from the Lectionary for Confirmation (Chap. V, nn. 67–107). If two or three readings are proclaimed, follow the usual order with a responsorial psalm or silence between them.'
            : 'Se celebra la Liturgia de la Palabra proclamando al menos una lectura del Leccionario propio de la Confirmación (Cap. V, nn. 67–107). Si se leen dos o tres lecturas, sígase el orden habitual con salmo o silencio.'
          : isEn
            ? 'The Liturgy of the Word is celebrated as usual, taking the readings wholly or partially from the Mass of the day or from the Lectionary for Confirmation (except on the Paschal Triduum and major Solemnities).'
            : 'La Liturgia de la Palabra se celebra como de costumbre, tomando las lecturas total o parcialmente de la Misa del día o del Leccionario propio de Confirmación (salvo en el Triduo Pascual y Solemnidades de precepto).'}
      </p>

      <details className="pt-1">
        <summary className="rubric text-sm cursor-pointer hover:underline">
          {isEn
            ? '▸ Lectionary Index for Confirmation (Chap. V · nn. 67–107)'
            : '▸ Elenco del Leccionario propio de la Confirmación (Cap. V · nn. 67–107)'}
        </summary>
        <div className="mt-2.5 space-y-2 pl-3 border-l border-[#B89758]/50">
          {LECCIONARIO_CONFIRMACION.map((entry, idx) => (
            <div key={idx}>
              <p className="rubric text-xs font-semibold">{isEn ? entry.cat.en : entry.cat.es}</p>
              <p className="priest-voice text-sm">{entry.refs}</p>
            </div>
          ))}
        </div>
      </details>

      {/* Presentación de los confirmandos */}
      <p className="rubric">
        <Num n={nPres} />
        {isEn
          ? `Presentation of the Candidates: After the Gospel, the Bishop and concelebrants sit. The pastor (${pastor || 'or deacon / catechist'}) presents the candidates to the Bishop. If feasible, each is called by name; if numerous, they stand in a suitable place before the Bishop:`
          : `Presentación de los confirmandos: Después del Evangelio, el Obispo y los concelebrantes se sientan. El párroco${pastor ? ` (${pastor})` : ' u otro presbítero, diácono o catequista'} presenta al Obispo a los confirmandos (si son muchos, basta que se pongan de pie en su lugar):`}
      </p>
      <div className="flex items-center gap-3 no-print">
        <button type="button" onClick={() => setGrupoEdad('ninos')} className={subClass(grupoEdad === 'ninos')}>
          {isEn ? 'Children' : 'Niños'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setGrupoEdad('jovenes')} className={subClass(grupoEdad === 'jovenes')}>
          {isEn ? 'Youth / Adults' : 'Jóvenes / Adultos'}
        </button>
      </div>
      <MissalParagraph
        vigilia={vigilia}
        text={
          isEn
            ? `Most Reverend Father:\nThese ${grupoEdad === 'ninos' ? 'children' : 'young people'}${cantidad ? ` (${cantidad})` : ''} were baptized with the promise that they would be educated in the faith and one day receive through Confirmation the fullness of the Holy Spirit.\nAs one responsible for their catechetical formation in ${parroquia}, I am pleased to attest before this gathered community that they have received the preparation suited to their age.`
            : `Reverendísimo Padre:\nEstos ${grupoEdad === 'ninos' ? 'niños' : 'jóvenes'}${cantidad ? ` (${cantidad})` : ''} fueron bautizados un día, con la promesa de que serían educados en la fe, y de que un día recibirían por la Confirmación la plenitud del Espíritu Santo.\nComo responsable de la acción catequética en ${parroquia}, tengo la satisfacción de manifestar, ante la comunidad reunida, que han recibido la catequesis adecuada a su edad.`
        }
      />

      {/* Homilía oficial del Ritual */}
      <p className="rubric">
        <Num n={nHom} />
        {isEn
          ? 'Homily: The Bishop gives a brief homily explaining the readings and the meaning of Confirmation (the Ritual provides this official model homily):'
          : 'Homilía: El Obispo pronuncia una breve homilía explicando las lecturas y el sentido del sacramento (el Ritual propone la siguiente alocución oficial):'}
      </p>
      <details className="pl-3 border-l border-[#B89758]/50">
        <summary className="rubric text-sm cursor-pointer hover:underline">
          {isEn
            ? `▸ Read Official Model Homily of the Ritual (n. ${nHom})`
            : `▸ Leer la Homilía Oficial del Ritual (n. ${nHom})`}
        </summary>
        <div className="mt-3 space-y-3">
          {HOMILIA_OFICIAL_CONFIRMACION.parrafos.map((p, idx) => (
            <p key={idx} className="priest-voice text-base leading-relaxed">
              {isEn ? p.en : p.es}
            </p>
          ))}
        </div>
      </details>

      <p className="rubric">
        <Num n={nConc} />
        {isEn
          ? 'Concluding Formula of the Homily: Having completed the homily, the Bishop concludes:'
          : 'Fórmula conclusiva de la homilía: Terminada la homilía, el Obispo concluye:'}
      </p>
      <MissalParagraph
        vigilia={vigilia}
        text={isEn ? HOMILIA_OFICIAL_CONFIRMACION.conclusion.en : HOMILIA_OFICIAL_CONFIRMACION.conclusion.es}
      />
    </section>
  );

  const renderPromesas = (nProm: number, isCap2 = false) => (
    <section id={isCap2 ? 'conf2-promesas' : 'conf1-promesas'} className="space-y-4 scroll-mt-24">
      <MissalDivider
        symbol="✠"
        label={
          isEn
            ? `Renewal of Baptismal Promises (n. ${nProm})`
            : `Renovación de las Promesas del Bautismo (n. ${nProm})`
        }
        vigilia={vigilia}
      />
      <p className="rubric">
        <Num n={nProm} />
        {isEn
          ? 'The candidates stand and the Bishop questions them:'
          : 'Los confirmandos se ponen de pie, y el Obispo les pregunta:'}
      </p>
      <div className="flex items-center gap-3 no-print">
        <button
          type="button"
          onClick={() => setRenunciaModo('triple')}
          className={subClass(renunciaModo === 'triple')}
        >
          {isEn ? 'Triple Renunciation' : 'Renuncia Triple'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button
          type="button"
          onClick={() => setRenunciaModo('breve')}
          className={subClass(renunciaModo === 'breve')}
        >
          {isEn ? 'Single Renunciation' : 'Renuncia Breve'}
        </button>
      </div>

      {renunciaModo === 'breve' ? (
        <DialogueLine
          v={
            isEn
              ? 'Do you renounce Satan, and all his works and empty promises?'
              : '¿Renuncian a Satanás y a todas sus obras y seducciones?'
          }
          r={isEn ? 'I do.' : 'Sí, renuncio.'}
        />
      ) : (
        <div className="space-y-2.5">
          <DialogueLine
            v={isEn ? 'Do you renounce Satan?' : '¿Renuncian a Satanás?'}
            r={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            v={isEn ? 'And all his works?' : '¿Y a todas sus obras?'}
            r={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
          <DialogueLine
            v={isEn ? 'And all his empty promises?' : '¿Y a todas sus seducciones?'}
            r={isEn ? 'I do.' : 'Sí, renuncio.'}
          />
        </div>
      )}

      <div className="pt-2 space-y-2.5">
        <DialogueLine
          v={
            isEn
              ? 'Do you believe in God, the Father almighty, Creator of heaven and earth?'
              : '¿Creen en Dios, Padre todopoderoso, Creador del cielo y de la tierra?'
          }
          r={isEn ? 'I do.' : 'Sí, creo.'}
        />
        <DialogueLine
          v={
            isEn
              ? 'Do you believe in Jesus Christ, his only Son, our Lord, who was born of the Virgin Mary, suffered death and was buried, rose again from the dead and is seated at the right hand of the Father?'
              : '¿Creen en Jesucristo, su único Hijo, nuestro Señor, que nació de Santa María Virgen, murió, fue sepultado, resucitó de entre los muertos, y está sentado a la derecha del Padre?'
          }
          r={isEn ? 'I do.' : 'Sí, creo.'}
        />
        <DialogueLine
          v={
            isEn
              ? 'Do you believe in the Holy Spirit, the Lord, the giver of life, who today through the Sacrament of Confirmation is given to you in a special way just as he was given to the Apostles on the day of Pentecost?'
              : '¿Creen en el Espíritu Santo, Señor y dador de vida, que hoy les será comunicado de un modo singular por el sacramento de la Confirmación, como fue dado a los Apóstoles el día de Pentecostés?'
          }
          r={isEn ? 'I do.' : 'Sí, creo.'}
        />
        <DialogueLine
          v={
            isEn
              ? 'Do you believe in the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting?'
              : '¿Creen en la Santa Iglesia Católica, en la comunión de los Santos, en el perdón de los pecados, en la resurrección de la carne y en la vida eterna?'
          }
          r={isEn ? 'I do.' : 'Sí, creo.'}
        />
      </div>

      <p className="rubric">
        {isEn
          ? 'The Bishop gives his assent to the profession of faith (or an appropriate song of faith is sung):'
          : 'El Obispo asiente a la profesión de fe (o se entona un canto con el que los fieles proclamen su fe):'}
      </p>
      <DialogueLine
        v={
          isEn
            ? 'This is our faith. This is the faith of the Church. We are proud to profess it in Christ Jesus our Lord.'
            : 'Ésta es nuestra fe. Ésta es la fe de la Iglesia, que nos gloriamos de profesar en Cristo Jesús, Señor nuestro.'
        }
        r={isEn ? 'Amen.' : 'Amén.'}
      />
    </section>
  );

  const renderImposicionYCrismacion = (
    nMonImp: number,
    nInv: number,
    nOr: number,
    nMonCris: number,
    nCris: number,
    isCap2 = false
  ) => (
    <section id={isCap2 ? 'conf2-crismacion' : 'conf1-crismacion'} className="space-y-4 scroll-mt-24">
      <MissalDivider
        symbol="✠"
        label={
          isEn
            ? `Laying On of Hands & Anointing with Chrism (nn. ${nMonImp}–${nCris})`
            : `Imposición de Manos y Crismación (nn. ${nMonImp}–${nCris})`
        }
        vigilia={vigilia}
      />
      <p className="rubric">
        <Num n={nMonImp} />
        {isEn
          ? 'Optional introduction by the deacon or minister:'
          : 'El diácono o un ministro puede hacer esta monición:'}
      </p>
      <p className="priest-voice text-base italic">
        {isEn
          ? 'On the day of Pentecost the Apostles received the Holy Spirit whom Christ had promised. Now the Bishop, repeating the gesture of the Apostles, will lay his hands upon the candidates, asking the Spirit to fill them with his gifts. Let us pray in silence.'
          : 'El día de Pentecostés, los Apóstoles recibieron el Espíritu Santo que Cristo les había prometido. Ahora el Obispo, repitiendo el gesto que usaban los Apóstoles para transmitir este don, va a imponer sus manos sobre los confirmandos, pidiendo que el Espíritu los llene de sus dones. Oremos en silencio al Señor.'}
      </p>

      <p className="rubric">
        <Num n={nInv} />
        {isEn
          ? 'The Bishop (with the associated priests standing beside him) stands facing the people, hands joined, and says:'
          : 'El Obispo (teniendo a ambos lados a los presbíteros que junto con él administrarán la Confirmación), de pie, con las manos juntas y de cara al pueblo, dice:'}
      </p>
      <MissalParagraph
        vigilia={vigilia}
        text={
          isEn
            ? 'Dearly beloved, let us pray to God the almighty Father, for these, his adopted sons and daughters, already born again to eternal life in Baptism, that he will graciously pour out the Holy Spirit upon them to confirm them with his abundant gifts, and through his anointing conform them more fully to Christ, the Son of God.'
            : 'Oremos, hermanos, a Dios Padre todopoderoso, y pidámosle que derrame el Espíritu Santo sobre estos hijos de adopción que renacieron ya a la vida eterna en el Bautismo, para que los fortalezca con la abundancia de sus dones, los consagre con su unción espiritual y haga de ellos imagen perfecta de Jesucristo.'
        }
      />

      <p className="rubric">
        <Num n={nOr} />
        {isEn
          ? 'All pray in silence for a brief time. Then the Bishop (and the priests who will minister with him) lays hands upon all the candidates. The Bishop alone says:'
          : 'Todos oran en silencio unos instantes. Después el Obispo (y los presbíteros asociados, en silencio) impone(n) las manos sobre todos los confirmandos. Mientras tanto el Obispo dice:'}
      </p>
      <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-2">
        <MissalParagraph
          vigilia={vigilia}
          text={
            isEn
              ? 'Almighty God, Father of our Lord Jesus Christ,\nwho brought these your servants to new birth\nby water and the Holy Spirit,\nfreeing them from sin:\nsend upon them, O Lord, the Holy Spirit, the Paraclete;\ngive them the spirit of wisdom and understanding,\nthe spirit of counsel and fortitude,\nthe spirit of knowledge and piety;\nfill them with the spirit of the fear of the Lord.\nThrough Christ our Lord.'
              : 'Dios todopoderoso,\nPadre de nuestro Señor Jesucristo,\nque regeneraste, por el agua y el Espíritu Santo,\na estos siervos tuyos\ny los libraste del pecado;\nescucha nuestra oración y envía sobre ellos\nel Espíritu Santo Paráclito;\nllénalos de espíritu de sabiduría y de inteligencia,\nde espíritu de consejo y de fortaleza,\nde espíritu de ciencia y de piedad,\ny cólmalos del espíritu de tu santo temor.\nPor Jesucristo nuestro Señor.'
          }
        />
        <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
      </div>

      {/* Crismación */}
      <p className="rubric pt-2">
        <Num n={nMonCris} />
        {isEn
          ? 'Anointing with Chrism — Optional introduction by the deacon or minister:'
          : 'Crismación — Monición opcional del diácono o ministro:'}
      </p>
      <p className="priest-voice text-base italic">
        {isEn
          ? 'We have reached the culminating moment: the Bishop will mark each candidate with the glorious cross of Christ using Sacred Chrism, signifying that they belong to the Lord and share his mission as anointed witnesses in the world.'
          : 'Hemos llegado al momento culminante de la celebración. El Obispo les impondrá la mano y los marcará con la cruz gloriosa de Cristo, ungiéndolos con el santo Crisma perfumado. Ser crismado es configurarse con Cristo, el Ungido, para dar testimonio de la verdad y ser fermento de santidad en el mundo.'}
      </p>

      <p className="rubric">
        <Num n={nCris} />
        {isEn
          ? 'The deacon brings the Sacred Chrism to the Bishop. Each candidate comes forward (or the Bishop goes to them); the sponsor places his right hand on the candidate’s shoulder and says the candidate’s name (or the candidate says it). Dipping his right thumb in the Chrism, the Bishop makes the Sign of the Cross on the forehead, saying:'
          : 'El diácono presenta el santo Crisma al Obispo (si ayudan presbíteros, el Obispo entrega personalmente un vaso de Crisma a cada uno). El padrino coloca su mano derecha sobre el hombro del confirmando y dice su nombre. El Obispo moja el pulgar derecho en el santo Crisma y traza la señal de la cruz en la frente del confirmando diciendo:'}
      </p>
      <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-2.5">
        <p className="priest-voice text-xl font-semibold">
          <RubricatedText
            text={
              isEn
                ? 'N., be sealed with the Gift of the Holy Spirit.'
                : 'N., recibe por esta señal el Don del Espíritu Santo.'
            }
          />
        </p>
        <DialogueLine
          v={isEn ? 'The newly confirmed replies:' : 'El confirmando responde:'}
          r={isEn ? 'Amen.' : 'Amén.'}
        />
        <DialogueLine
          v={isEn ? 'Peace be with you.' : 'La paz sea contigo.'}
          r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
        />
      </div>
      <p className="rubric text-sm">
        {isEn
          ? 'During the anointing an appropriate hymn may be sung. Afterward the Bishop washes his hands.'
          : 'Mientras dura la unción puede entonarse un canto apropiado. Terminada la unción, el Obispo se lava las manos.'}
      </p>
    </section>
  );

  const renderOracionUniversal = (n1: number, n2: number, n3: number, includeForm2: boolean, isCap2 = false) => (
    <section id={isCap2 ? 'conf2-preces' : 'conf1-preces'} className="space-y-4 scroll-mt-24">
      <MissalDivider
        symbol="❖"
        label={
          isEn
            ? `Universal Prayer (nn. ${n1}–${includeForm2 ? 38 : n3})`
            : `Oración Universal (nn. ${n1}–${includeForm2 ? 38 : n3})`
        }
        vigilia={vigilia}
      />
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 no-print">
        <button
          type="button"
          onClick={() => setOrUnivModo('ministro')}
          className={subClass(orUnivModo === 'ministro')}
        >
          {isEn ? `Form I · Deacon / Minister (nn. ${n1}, ${n3})` : `Form. I · Diácono / Ministro (nn. ${n1}, ${n3})`}
        </button>
        <span className="text-[#B89758]">·</span>
        <button
          type="button"
          onClick={() => setOrUnivModo('confirmando')}
          className={subClass(orUnivModo === 'confirmando')}
        >
          {isEn ? `Form I · By Confirmed (nn. ${n2}, ${n3})` : `Form. I · Por un Confirmado (nn. ${n2}, ${n3})`}
        </button>
        {includeForm2 && (
          <>
            <span className="text-[#B89758]">·</span>
            <button
              type="button"
              onClick={() => setOrUnivModo('form2')}
              className={subClass(orUnivModo === 'form2')}
            >
              {isEn ? 'Form II · Read by Confirmed (n. 38)' : 'Form. II · Leído por Confirmandos (n. 38)'}
            </button>
          </>
        )}
      </div>

      {orUnivModo !== 'form2' || !includeForm2 ? (
        <div className="space-y-3">
          <p className="rubric">
            <Num n={n1} />
            {isEn ? 'The Bishop invites all to pray:' : 'El Obispo invita a orar:'}
          </p>
          <MissalParagraph
            vigilia={vigilia}
            text={
              isEn
                ? 'My dear brothers and sisters, let us humbly pray to God the almighty Father and be of one mind in our prayer, just as faith, hope, and charity, which proceed from his Holy Spirit, are one.'
                : 'Oremos, hermanos, a Dios Padre todopoderoso y, ya que es una misma la fe, la esperanza y el amor que el Espíritu Santo ha infundido en todos nosotros, que nuestra oración sea también unánime ante la presencia de nuestro Padre común.'
            }
          />
          <p className="rubric text-sm">
            ℟. {isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}
          </p>
          <ul className="space-y-2 pl-4 list-disc marker:text-[#9E1B1B]">
            {orUnivModo === 'ministro' ? (
              <>
                <li className="priest-voice text-base">
                  {isEn
                    ? 'For these his servants, whom the gift of the Holy Spirit has confirmed: that, planted in faith and grounded in love, they may bear witness to Christ the Lord by their way of life, let us pray to the Lord.'
                    : 'Por estos hijos suyos, a quienes el don del Espíritu Santo ha confirmado hoy como miembros más perfectos del pueblo de Dios, para que, arraigados en la fe y cimentados en el amor, den siempre con su vida testimonio de Cristo, roguemos al Señor.'}
                </li>
                <li className="priest-voice text-base">
                  {isEn
                    ? 'For their parents and sponsors: that by word and example they may continue to encourage those whom they have sponsored in the faith to follow in the footsteps of Christ, let us pray to the Lord.'
                    : 'Por sus padres y padrinos, para que con su palabra y ejemplo ayuden a seguir fielmente a Cristo a estos confirmados, de cuya fe se han hecho responsables, roguemos al Señor.'}
                </li>
              </>
            ) : (
              <>
                <li className="priest-voice text-base">
                  {isEn
                    ? 'For us who have just been confirmed: that the gift of the Holy Spirit may root us deeply in faith and make us grow in charity to bear witness to Jesus Christ, let us pray to the Lord.'
                    : 'Por nosotros, los que acabamos de ser confirmados, para que el don del Espíritu Santo que nos ha hecho miembros más perfectos del pueblo de Dios nos arraigue en la fe y nos haga crecer en el amor, y así demos con nuestra vida testimonio de Jesucristo, roguemos al Señor.'}
                </li>
                <li className="priest-voice text-base">
                  {isEn
                    ? 'For our parents and sponsors: that by word and example they may help us follow Christ and remain faithful, let us pray to the Lord.'
                    : 'Por nuestros padres y padrinos, para que con su palabra y ejemplo nos ayuden a seguir a Cristo y a ser fieles a la fe, roguemos al Señor.'}
                </li>
              </>
            )}
            <li className="priest-voice text-base">
              <RubricatedText
                text={
                  isEn
                    ? `For the holy Church of God, together with Pope N., our Bishop ${obispo}, and all the Bishops: that, gathered by the Holy Spirit, the Church may grow and increase in unity of faith and love until the coming of the Lord, let us pray to the Lord.`
                    : `Por la santa Iglesia de Dios, para que, congregada por el Espíritu Santo en la confesión de una misma fe, crezca en el amor y se dilate por el mundo entero hasta el día de la venida de Cristo, bajo la guía del Papa N., de nuestro Obispo ${obispo} y de todos los Obispos de la Iglesia, roguemos al Señor.`
                }
              />
            </li>
            <li className="priest-voice text-base">
              {isEn
                ? 'For the whole world: that all people, who have one Maker and Father, may acknowledge one another as brothers and sisters, without discrimination of race or nation, and with sincere hearts seek the Kingdom of God, which is peace and joy in the Holy Spirit, let us pray to the Lord.'
                : 'Por los hombres de todos los pueblos y de todas las razas, hijos de un único Padre y Creador, para que se reconozcan mutuamente hermanos y trabajen por la llegada del reino de Dios, que es paz y gozo en el Espíritu Santo, roguemos al Señor.'}
            </li>
          </ul>
          <p className="rubric">{isEn ? 'Concluding Prayer by the Bishop:' : 'Oración conclusiva del Obispo:'}</p>
          <MissalParagraph
            vigilia={vigilia}
            text={
              isEn
                ? 'O God, who gave the Holy Spirit to your Apostles and willed that through them and their successors the same Spirit be handed on to the rest of the faithful, listen favorably to our prayer, and grant that your divine grace, which was at work when the Gospel was first proclaimed, may now spread through the hearts of those who believe in you. Through Christ our Lord.'
                : 'Señor, Dios nuestro, que diste a los apóstoles el Espíritu Santo, y quisiste que por ellos y sus sucesores fuera transmitido a todos los fieles, atiende nuestras súplicas y concédenos que lo que tu amor realizó en los comienzos de la Iglesia se realice también hoy en el corazón de los creyentes. Por Jesucristo nuestro Señor.'
            }
          />
          <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
        </div>
      ) : (
        <div className="space-y-3">
          <p className="rubric">
            <Num n={38} />
            {isEn
              ? 'Form II (when intentions are read by the confirmed): The Bishop invites:'
              : 'Formulario II (cuando las intenciones son leídas por los confirmandos): El Obispo dice:'}
          </p>
          <p className="priest-voice text-base">
            {isEn
              ? 'Let us pray to God the Father, through his Son Jesus Christ, that he preserve his Spirit in these newly confirmed.'
              : 'Oremos a Dios Padre, por la mediación de su Hijo, Jesucristo, para que conserve su Espíritu en estos confirmados.'}
          </p>
          <p className="rubric text-sm">℟. {isEn ? 'Lord, hear our prayer.' : 'Te rogamos, óyenos.'}</p>
          <ul className="space-y-1.5 pl-4 list-disc marker:text-[#9E1B1B]">
            {[
              {
                es: 'Por nosotros, los confirmados, para que el sacramento recibido sea en nosotros fuente de santidad, roguemos al Señor.',
                en: 'For us who have been confirmed, that this sacrament may be a wellspring of holiness in our lives, let us pray to the Lord.',
              },
              {
                es: 'Por nuestros padres, padrinos y catequistas, para que continúen siendo ejemplo, consejo y aliento de nuestra vida cristiana, roguemos al Señor.',
                en: 'For our parents, sponsors, and catechists, that they may remain an example and encouragement in our Christian life, let us pray to the Lord.',
              },
              {
                es: `Por esta parroquia (${parroquia}), para que el Espíritu Santo sea realmente su corazón, su fuerza y su guía, roguemos al Señor.`,
                en: `For this parish (${parroquia}), that the Holy Spirit may truly be its heart, strength, and guide, let us pray to the Lord.`,
              },
              {
                es: 'Por la Iglesia, extendida por toda la tierra, para que el Espíritu Santo sea en ella lazo de unión y de caridad, y así pueda dar al mundo luz y testimonio de Cristo, roguemos al Señor.',
                en: 'For the Church throughout the world, that the Holy Spirit may unite her in charity as a light and witness to Christ, let us pray to the Lord.',
              },
              {
                es: 'Por el mundo entero, para que el Espíritu Santo mueva los corazones de tantos hombres que inculpablemente no le conocen, pero que quieren obrar en la vida con buena voluntad, roguemos al Señor.',
                en: 'For the whole world, that the Holy Spirit may guide all people of good will who seek truth and goodness, let us pray to the Lord.',
              },
              {
                es: 'Por todos los hombres que están en pecado, para que el Espíritu Santo les haga comprender lo equivocado de su camino, se conviertan y vuelvan a la gracia de Dios, roguemos al Señor.',
                en: 'For all who live in sin, that the Holy Spirit may move them to conversion and restore them to God’s grace, let us pray to the Lord.',
              },
            ].map((item, idx) => (
              <li key={idx} className="priest-voice text-base">
                {isEn ? item.en : item.es}
              </li>
            ))}
          </ul>
          <p className="rubric">{isEn ? 'Concluding Prayer by the Bishop:' : 'Oración conclusiva del Obispo:'}</p>
          <MissalParagraph
            vigilia={vigilia}
            text={
              isEn
                ? 'O God, who constantly increase your Church with new children and grant the fullness of your Spirit to those reborn of water in Baptism, grant that those who have completed their Christian initiation today, together with all your holy family, may show forth in their lives the sacraments they have received in faith. Through Christ our Lord.'
                : 'Oh Dios, que aumentas siempre tu Iglesia con nuevos hijos, y a los que han nacido del agua del Bautismo les das también la plenitud de tu Espíritu, concede a cuantos han completado hoy su iniciación cristiana, y a toda tu familia santa, manifestar en su vida los sacramentos que con la fe han recibido. Por Jesucristo nuestro Señor.'
            }
          />
          <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
        </div>
      )}
    </section>
  );

  const renderBendicionFinal = (nSol: number, nPueb: number, isCap2 = false) => (
    <section id={isCap2 ? 'conf2-bendicion' : 'conf1-bendicion'} className="space-y-4 scroll-mt-24">
      <MissalDivider
        symbol="✠"
        label={
          isEn
            ? `Concluding Rite · Solemn Blessing (nn. ${nSol}–${nPueb})`
            : `Rito de Conclusión · Bendición Solemne (nn. ${nSol}–${nPueb})`
        }
        vigilia={vigilia}
      />
      <div className="flex items-center gap-4 no-print">
        <button
          type="button"
          onClick={() => setBendModo('solemne')}
          className={subClass(bendModo === 'solemne')}
        >
          {isEn ? `Solemn Blessing (n. ${nSol})` : `Bendición Solemne (n. ${nSol})`}
        </button>
        <span className="text-[#B89758]">·</span>
        <button
          type="button"
          onClick={() => setBendModo('pueblo')}
          className={subClass(bendModo === 'pueblo')}
        >
          {isEn ? `Prayer over the People (n. ${nPueb})` : `Oración sobre el Pueblo (n. ${nPueb})`}
        </button>
      </div>

      <DialogueLine
        v={isEn ? 'The Lord be with you.' : 'El Señor esté con ustedes.'}
        r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
      />
      <p className="rubric">
        {isEn ? 'Deacon or minister:' : 'El diácono o un ministro puede amonestar:'}{' '}
        <span className="priest-voice not-italic">
          {isEn ? 'Bow down for the blessing.' : 'Inclinen la cabeza para recibir la bendición.'}
        </span>
      </p>

      {bendModo === 'solemne' ? (
        <div className="space-y-3">
          {BENDICION_SOLEMNE_CONFIRMACION.invocaciones.map((inv, idx) => (
            <DialogueLine
              key={idx}
              v={isEn ? inv.v.en : inv.v.es}
              r={isEn ? 'Amen.' : 'Amén.'}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <MissalParagraph
            vigilia={vigilia}
            text={
              isEn
                ? BENDICION_SOLEMNE_CONFIRMACION.oracionSobrePueblo.en
                : BENDICION_SOLEMNE_CONFIRMACION.oracionSobrePueblo.es
            }
          />
          <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
        </div>
      )}

      <p className="rubric">
        {isEn
          ? 'Making three Signs of the Cross (if a Bishop) or one Sign of the Cross (if a priest):'
          : 'Trazando tres veces la señal de la cruz (el Obispo) o una sola cruz (el presbítero):'}
      </p>
      <p className="priest-voice text-lg font-medium">
        <RubricatedText
          text={
            isEn
              ? BENDICION_SOLEMNE_CONFIRMACION.finalEpiscopal.en
              : BENDICION_SOLEMNE_CONFIRMACION.finalEpiscopal.es
          }
        />
      </p>
      <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
      <p className="rubric text-sm">
        {isEn ? 'Then the assembly is dismissed in the usual way.' : 'Y se despide al pueblo de la forma acostumbrada.'}
      </p>
    </section>
  );

  return (
    <div className="space-y-8 font-serif">
      {/* Cabecera discreta de Sede y Datos */}
      <div className="text-center space-y-1">
        <p className="rubric text-sm">
          {parroquia}
          {obispo !== 'N.' ? ` · ${isEn ? 'Presider' : 'Preside'}: ${obispo}` : ''}
          {cantidad ? ` · ${cantidad} ${isEn ? 'candidates' : 'confirmandos'}` : ''}
          {fecha ? ` · ${fecha}` : ''}
        </p>
      </div>

      {/* Selector de 5 pestañas en tipografía carmesí cursiva */}
      <nav
        aria-label={isEn ? 'Order of Confirmation chapters' : 'Capítulos del Ritual de la Confirmación'}
        className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pb-3 border-b text-sm no-print ${
          vigilia ? 'border-[#E8C36A]/25' : 'border-[#E0D8CC]/80'
        }`}
      >
        <button type="button" onClick={() => setTab('cap1')} className={tabClass(tab === 'cap1')}>
          {isEn ? 'Chap. I · Within Mass (nn. 20–45)' : 'Cap. I · Dentro de la Misa (nn. 20–45)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap2')} className={tabClass(tab === 'cap2')}>
          {isEn ? 'Chap. II · Outside Mass (nn. 46–62)' : 'Cap. II · Fuera de la Misa (nn. 46–62)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap3')} className={tabClass(tab === 'cap3')}>
          {isEn ? 'Chap. III · Extraordinary Minister (n. 63)' : 'Cap. III · Ministro Extraordinario (n. 63)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('cap4')} className={tabClass(tab === 'cap4')}>
          {isEn ? 'Chap. IV · Danger of Death (nn. 64–66)' : 'Cap. IV · Peligro de Muerte (nn. 64–66)'}
        </button>
        <span className="text-[#B89758]">·</span>
        <button type="button" onClick={() => setTab('normas')} className={tabClass(tab === 'normas')}>
          {isEn ? 'Introduction (nn. 1–19)' : 'Observaciones Previas (nn. 1–19)'}
        </button>
      </nav>

      {/* ===================================================================== */}
      {/* CAPÍTULO I · CELEBRACIÓN DE LA CONFIRMACIÓN DENTRO DE LA MISA (20–45)  */}
      {/* ===================================================================== */}
      {tab === 'cap1' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'conf1-iniciales', label: isEn ? 'Introductory (20–23)' : 'Iniciales (20–23)' },
              { id: 'conf1-palabra', label: isEn ? 'Word & Homily (24–27)' : 'Palabra y Homilía (24–27)' },
              { id: 'conf1-promesas', label: isEn ? 'Promises (28)' : 'Promesas (28)' },
              { id: 'conf1-crismacion', label: isEn ? 'Chrismation (30–34)' : 'Crismación (30–34)' },
              { id: 'conf1-preces', label: isEn ? 'Universal Prayer (35–38)' : 'Oración Universal (35–38)' },
              { id: 'conf1-eucaristia', label: isEn ? 'Eucharist (39–43)' : 'Eucaristía (39–43)' },
              { id: 'conf1-bendicion', label: isEn ? 'Blessing (44–45)' : 'Bendición (44–45)' },
            ]}
          />

          <section id="conf1-iniciales" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Introductory Rites & Collect (nn. 20–23)' : 'Ritos Iniciales y Colecta (nn. 20–23)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={20} />
              {isEn
                ? 'This Mass is celebrated in red or white vestments. The Ritual Mass for Confirmation is permitted except on Sundays of Advent, Lent, and Easter, Solemnities, Ash Wednesday, and Holy Week.'
                : 'Esta Misa se celebra con vestiduras rojas o blancas. Puede usarse la Misa ritual de Confirmación siempre, salvo en domingos de Adviento, Cuaresma o Pascua, Solemnidades, Miércoles de Ceniza y Semana Santa.'}
            </p>
            <p className="rubric">
              <Num n={21} />
              {isEn ? 'Entrance Antiphon (if no entrance song is sung):' : 'Antífona de entrada (si no hay canto):'}
            </p>
            <div className="flex items-center gap-3 no-print">
              {ANTIFONAS_ENTRADA_CONFIRMACION.map((a, idx) => (
                <button key={a.id} type="button" onClick={() => setAntIdx(idx)} className={subClass(antIdx === idx)}>
                  {a.ref}
                </button>
              ))}
            </div>
            <p className="priest-voice text-base pl-3 border-l border-[#B89758]/50">
              <span className="rubric text-xs mr-2">{ANTIFONAS_ENTRADA_CONFIRMACION[antIdx].ref}</span>
              {isEn ? ANTIFONAS_ENTRADA_CONFIRMACION[antIdx].text.en : ANTIFONAS_ENTRADA_CONFIRMACION[antIdx].text.es}
            </p>

            <p className="rubric">
              <Num n={22} />
              {isEn
                ? 'Greeting and optional introduction: The Bishop greets the assembly (“Peace be with you”):'
                : 'Saludo y monición de entrada: El Obispo comienza la Misa saludando al pueblo:'}
            </p>
            <DialogueLine
              v={isEn ? 'In the name of the Father, and of the Son, ✠ and of the Holy Spirit.' : 'En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo.'}
              r={isEn ? 'Amen.' : 'Amén.'}
            />
            <DialogueLine
              v={isEn ? 'Peace be with you.' : 'La paz esté con ustedes.'}
              r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <p className="rubric text-sm">
              {isEn
                ? 'Optional entrance admonition (n. 22):'
                : 'Monición de entrada opcional (n. 22):'}
            </p>
            <p className="priest-voice text-base italic">
              {isEn
                ? 'Brothers and sisters: We have gathered to celebrate the Confirmation of members of our baptized community. The Bishop presides so that the Holy Spirit already dwelling in them may be poured out in greater fullness. Let us renew our faith and open our hearts to a fresh outpouring of his gifts.'
                : 'Hermanos: Nos hemos reunido para celebrar la confirmación de algunos miembros de nuestra comunidad de bautizados. El Obispo, representante principal de Jesucristo en la diócesis, preside esta asamblea en la cual el Espíritu Santo se infundirá con mayor plenitud. Renovemos nuestra fe y dispongámonos a recibir una nueva efusión de sus dones.'}
            </p>

            <p className="rubric">
              <Num n={23} />
              {isEn
                ? 'Collect (Gloria is recited if prescribed; select one of the four official Collects of the Ritual Mass):'
                : 'Oración Colecta (se dice el Gloria si corresponde; seleccione una de las 4 colectas oficiales de la Misa ritual):'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {COLECTAS_CONFIRMACION.map((c, idx) => (
                <button key={c.id} type="button" onClick={() => setColectaIdx(idx)} className={subClass(colectaIdx === idx)}>
                  {isEn ? c.title.en : c.title.es}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? COLECTAS_CONFIRMACION[colectaIdx].text.en : COLECTAS_CONFIRMACION[colectaIdx].text.es}
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
          </section>

          {renderPresentacionYHomilia(25, 26, 27, false)}
          {renderPromesas(28, false)}
          {renderImposicionYCrismacion(30, 31, 32, 33, 34, false)}
          {renderOracionUniversal(35, 36, 37, true, false)}

          {/* Liturgia Eucarística (nn. 39–43) */}
          <section id="conf1-eucaristia" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'Liturgy of the Eucharist (nn. 39–43)' : 'Liturgia Eucarística (nn. 39–43)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n="39–42" />
              {isEn
                ? 'Some of the newly confirmed may bring the bread, wine, and water to the altar. In the Ritual Mass, the proper Prayer over the Offerings, Preface of Confirmation, and proper intercessions in the Eucharistic Prayers (Hanc igitur in the Roman Canon; special remembrance in EP II, III, and IV) are used. The confirmed, their sponsors, parents, catechists, and families may receive Communion under both kinds (n. 42).'
                : 'Algunos de los confirmados pueden llevar el pan, el vino y el agua al altar (n. 39). En la Misa ritual se usan la Oración sobre las ofrendas y el Prefacio propios de la Confirmación (n. 40), con el «Acepta, Señor, en tu bondad» propio en el Canon Romano o la intercesión propia en las Plegarias II, III y IV (n. 41). Los confirmados, padres, padrinos y catequistas pueden comulgar bajo las dos especies (n. 42).'}
            </p>
            <p className="rubric">
              <Num n={43} />
              {isEn
                ? 'Prayer after Communion (choose one of the 3 official formulas):'
                : 'Oración después de la Comunión (elija una de las 3 fórmulas oficiales):'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {POSTCOMUNIONES_CONFIRMACION.map((p, idx) => (
                <button key={p.id} type="button" onClick={() => setPostComIdx(idx)} className={subClass(postComIdx === idx)}>
                  {isEn ? p.title.en : p.title.es}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? POSTCOMUNIONES_CONFIRMACION[postComIdx].text.en
                  : POSTCOMUNIONES_CONFIRMACION[postComIdx].text.es
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
          </section>

          {renderBendicionFinal(44, 45, false)}
        </div>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULO II · CELEBRACIÓN DE LA CONFIRMACIÓN FUERA DE LA MISA (46–62)  */}
      {/* ===================================================================== */}
      {tab === 'cap2' && (
        <div className="space-y-8">
          <RiteSummaryNav
            vigilia={vigilia}
            items={[
              { id: 'conf2-entrada', label: isEn ? 'Entrance (46)' : 'Entrada (46)' },
              { id: 'conf2-palabra', label: isEn ? 'Word & Homily (47–50)' : 'Palabra (47–50)' },
              { id: 'conf2-promesas', label: isEn ? 'Promises (51)' : 'Promesas (51)' },
              { id: 'conf2-crismacion', label: isEn ? 'Chrismation (52–56)' : 'Crismación (52–56)' },
              { id: 'conf2-preces', label: isEn ? 'Prayers & Our Father (57–60)' : 'Preces y Padrenuestro (57–60)' },
              { id: 'conf2-bendicion', label: isEn ? 'Blessing (61–62)' : 'Bendición (61–62)' },
            ]}
          />

          <section id="conf2-entrada" className="space-y-4 scroll-mt-24">
            <MissalDivider
              symbol="✠"
              label={isEn ? 'Entrance Rite Outside Mass (n. 46)' : 'Rito de Entrada Fuera de la Misa (n. 46)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={46} />
              {isEn
                ? 'Vested in alb, stole, and cope (red or white), the Bishop enters with the assisting priests and ministers while an appropriate hymn is sung. After reverencing the altar, he goes to the chair and greets the people:'
                : 'Revestido de alba, estola y capa pluvial (roja o blanca), el Obispo entra con los presbíteros asociados y ministros mientras se canta un canto apropiado. Tras venerar el altar, se dirige a la sede y saluda al pueblo:'}
            </p>
            <DialogueLine
              v={isEn ? 'In the name of the Father, and of the Son, ✠ and of the Holy Spirit.' : 'En el nombre del Padre, y del Hijo, ✠ y del Espíritu Santo.'}
              r={isEn ? 'Amen.' : 'Amén.'}
            />
            <DialogueLine
              v={isEn ? 'Peace be with you.' : 'La paz esté con ustedes.'}
              r={isEn ? 'And with your spirit.' : 'Y con tu espíritu.'}
            />
            <p className="rubric">
              {isEn ? 'The Bishop says “Let us pray”, pauses in silence, and says one of the 4 opening prayers:' : 'El Obispo dice «Oremos», se guarda breve silencio y dice una de las 4 oraciones:'}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 no-print">
              {COLECTAS_CONFIRMACION.map((c, idx) => (
                <button key={c.id} type="button" onClick={() => setColectaIdx(idx)} className={subClass(colectaIdx === idx)}>
                  {isEn ? c.title.en : c.title.es}
                </button>
              ))}
            </div>
            <MissalParagraph
              vigilia={vigilia}
              text={isEn ? COLECTAS_CONFIRMACION[colectaIdx].text.en : COLECTAS_CONFIRMACION[colectaIdx].text.es}
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />
          </section>

          {renderPresentacionYHomilia(48, 49, 50, true)}
          {renderPromesas(51, true)}
          {renderImposicionYCrismacion(52, 53, 54, 55, 56, true)}
          {renderOracionUniversal(57, 58, 59, false, true)}

          {/* Oración Dominical (n. 60) */}
          <section className="space-y-4">
            <MissalDivider
              symbol="❖"
              label={isEn ? 'The Lord’s Prayer (n. 60)' : 'Oración Dominical · Padrenuestro (n. 60)'}
              vigilia={vigilia}
            />
            <p className="rubric">
              <Num n={60} />
              {isEn
                ? 'With hands joined, the Bishop introduces the Lord’s Prayer, then extends his hands and prays it with all:'
                : 'El Obispo, con las manos juntas, introduce la oración dominical; luego extiende las manos y reza junto con todo el pueblo:'}
            </p>
            <p className="priest-voice text-lg">
              {isEn
                ? 'Now, brothers and sisters, let us conclude our prayer by uniting it to the prayer the Lord himself taught us:'
                : 'Ahora, hermanos, concluyamos nuestra oración y, uniéndola a la plegaria que nos enseñó el Señor, digamos todos juntos:'}
            </p>
            <OurFatherBlock lang={lang} />
          </section>

          {renderBendicionFinal(61, 62, true)}
        </div>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULO III · MINISTRO EXTRAORDINARIO (n. 63)                         */}
      {/* ===================================================================== */}
      {tab === 'cap3' && (
        <section className="space-y-5">
          <MissalDivider
            symbol="✠"
            label={
              isEn
                ? 'Chapter III · Confirmation by an Extraordinary Minister (n. 63)'
                : 'Capítulo III · Confirmación Administrada por un Ministro Extraordinario (n. 63)'
            }
            vigilia={vigilia}
          />
          <p className="rubric">
            <Num n={63} />
            {isEn
              ? 'An extraordinary minister—whether by concession of law (e.g., baptizing an adult or child of catechetical age, receiving into full communion, or danger of death) or by special indult of the Holy See / delegation of the Diocesan Bishop—administers Confirmation following Chapter I (Within Mass) or Chapter II (Outside Mass), observing these adaptations:'
              : 'El ministro extraordinario —sea por concesión del derecho (bautismo de adulto o niño en edad catequética, admisión a la plena comunión, peligro de muerte) o por especial indulto / delegación episcopal— administra la Confirmación según el rito del Capítulo I (Dentro de la Misa) o del Capítulo II (Fuera de la Misa), con las siguientes indicaciones:'}
          </p>
          <ul className="space-y-3 pl-5 list-disc marker:text-[#9E1B1B]">
            <li className="priest-voice text-base">
              {isEn
                ? 'Greeting & Blessing: Instead of “Peace be with you” and the triple episcopal cross, the presbyter uses “The Lord be with you” and imparts the final blessing with a single Sign of the Cross (“…the Father, and the Son, ✠ and the Holy Spirit”).'
                : 'Saludo y Bendición: En lugar de «La paz esté con ustedes» y la triple cruz episcopal, el presbítero saluda con «El Señor esté con ustedes» e imparte la bendición final con una sola señal de la cruz («Padre, Hijo ✠ y Espíritu Santo»).'}
            </li>
            <li className="priest-voice text-base">
              {isEn
                ? 'Assisting Priests (n. 63, n. 8): If the large number of candidates requires assisting priests, they are chosen according to n. 8 and should concelebrate the Mass with the extraordinary minister.'
                : 'Presbíteros asociados (nn. 63, 8): Si por el gran número de confirmandos se hace acompañar de otros presbíteros, los elige conforme al n. 8 y conviene que concelebren con él la Misa.'}
            </li>
            <li className="priest-voice text-base">
              {isEn
                ? 'Homily (n. 18): It is fitting that the extraordinary minister remind the assembly in the homily that the Bishop is the original minister of Confirmation and explain why the Church grants the faculty to presbyters in this case.'
                : 'Homilía (n. 18): Conviene que en la homilía recuerde que el Obispo es el ministro originario del sacramento y explique la razón por la que el derecho o el Obispo conceden al presbítero esta facultad.'}
            </li>
            <li className="priest-voice text-base">
              {isEn
                ? 'Sacred Chrism & Registration (nn. 10, 14–15): Always use Sacred Chrism consecrated by the Bishop. Record the celebration in the Confirmation register and notify the parish of Baptism.'
                : 'Santo Crisma y Registro (nn. 10, 14–15): Debe usarse siempre Santo Crisma consagrado por el Obispo. Inscríbase en el libro de Confirmaciones y notifíquese a la parroquia de Bautismo.'}
            </li>
          </ul>
          <p className="priest-voice text-lg pl-4 border-l-2 border-[#B89758]">
            <RubricatedText
              text={
                isEn
                  ? BENDICION_SOLEMNE_CONFIRMACION.finalPresbiteral.en
                  : BENDICION_SOLEMNE_CONFIRMACION.finalPresbiteral.es
              }
            />
          </p>
        </section>
      )}

      {/* ===================================================================== */}
      {/* CAPÍTULO IV · CONFIRMACIÓN DE UN ENFERMO EN PELIGRO DE MUERTE (64–66)  */}
      {/* ===================================================================== */}
      {tab === 'cap4' && (
        <section className="space-y-5">
          <MissalDivider
            symbol="✠"
            label={
              isEn
                ? 'Chapter IV · Confirmation of the Sick in Danger of Death (nn. 64–66)'
                : 'Capítulo IV · Confirmación de un Enfermo en Peligro de Muerte (nn. 64–66)'
            }
            vigilia={vigilia}
          />
          <p className="rubric">
            <Num n={64} />
            {isEn
              ? 'It is very fitting that a sick person in danger of death who has attained the use of reason be strengthened with Confirmation before receiving Viaticum, preceded by whatever catechesis is possible. Ordinarily Confirmation and Anointing of the Sick are not celebrated in a single continuous rite. For an infant or child below the age of reason, follow the norms for Baptism in danger of death. Whenever circumstances permit, celebrate the full rite.'
              : 'Es muy conveniente que un enfermo en peligro de muerte, si ya tiene uso de razón, sea fortalecido con la Confirmación antes de recibir el Viático, precediendo la catequesis que sea posible. De ordinario no han de administrarse en un rito continuo la Confirmación y la Unción de los enfermos. Si es un niño sin uso de razón, obsérvense las normas del Bautismo en peligro de muerte. Siempre que las circunstancias lo permitan, sígase íntegramente el rito.'}
          </p>

          <p className="rubric">
            <Num n={65} />
            {isEn
              ? 'In urgent necessity, the minister lays hands upon the sick person and says (in the singular):'
              : 'Ante una urgente necesidad, el ministro impone las manos sobre el enfermo diciendo (en singular):'}
          </p>
          <div className="pl-4 border-l-2 border-[#9E1B1B] space-y-3">
            <MissalParagraph
              vigilia={vigilia}
              text={
                isEn
                  ? 'Almighty God, Father of our Lord Jesus Christ,\nwho brought this your servant to new birth\nby water and the Holy Spirit,\nfreeing him (her) from sin:\nsend upon him (her), O Lord, the Holy Spirit, the Paraclete;\ngive him (her) the spirit of wisdom and understanding,\nthe spirit of counsel and fortitude,\nthe spirit of knowledge and piety;\nfill him (her) with the spirit of the fear of the Lord.\nThrough Christ our Lord.'
                  : 'Dios todopoderoso,\nPadre de nuestro Señor Jesucristo,\nque regeneraste, por el agua y el Espíritu Santo,\na este siervo tuyo (esta sierva tuya)\ny lo (la) libraste del pecado;\nescucha nuestra oración y envía sobre él (ella)\nel Espíritu Santo Defensor;\nllénalo (llénala) de espíritu de sabiduría y de inteligencia,\nde espíritu de consejo y de fortaleza,\nde espíritu de ciencia y de piedad,\ny cólmalo (cólmala) del espíritu de tu santo temor.\nPor Jesucristo nuestro Señor.'
              }
            />
            <DialogueLine v="" r={isEn ? 'Amen.' : 'Amén.'} />

            <p className="rubric">
              {isEn
                ? 'Dipping his right thumb in Sacred Chrism, the priest makes the Sign of the Cross on the sick person’s forehead, saying:'
                : 'Después, con el pulgar derecho mojado en el santo Crisma, traza la señal de la cruz sobre la frente del enfermo diciendo:'}
            </p>
            <p className="priest-voice text-xl font-semibold">
              <RubricatedText
                text={
                  isEn
                    ? 'N., be sealed with the Gift of the Holy Spirit.'
                    : 'N., recibe por esta señal el Don del Espíritu Santo.'
                }
              />
            </p>
            <DialogueLine
              v={isEn ? 'The sick person (if able) replies:' : 'El confirmando, si puede, responde:'}
              r={isEn ? 'Amen.' : 'Amén.'}
            />
          </div>

          <OrElseSeparator lang={lang} />

          <p className="rubric">
            <Num n={66} />
            {isEn
              ? 'In extreme necessity (imminent death), it suffices for the priest to anoint with Sacred Chrism and say the essential sacramental formula:'
              : 'En caso de extrema necesidad (muerte inminente), basta con que el sacerdote haga la crismación y diga la fórmula sacramental:'}
          </p>
          <p className="priest-voice text-xl font-semibold">
            <RubricatedText
              text={
                isEn
                  ? 'N., be sealed with the Gift of the Holy Spirit.'
                  : 'N., recibe por esta señal el Don del Espíritu Santo.'
              }
            />
          </p>
        </section>
      )}

      {/* ===================================================================== */}
      {/* OBSERVACIONES PREVIAS (PRAENOTANDA nn. 1–19)                           */}
      {/* ===================================================================== */}
      {tab === 'normas' && (
        <div className="space-y-6">
          <MissalDivider
            symbol="❖"
            label={
              isEn
                ? 'Introduction · General Norms of the Order of Confirmation (nn. 1–19)'
                : 'Observaciones Previas · Normas del Ritual de la Confirmación (nn. 1–19)'
            }
            vigilia={vigilia}
          />
          {OBSERVACIONES_PREVIAS_CONFIRMACION.map((sec) => (
            <section key={sec.nn} className="space-y-3">
              <h4 className="rubric text-base font-semibold not-italic">
                {isEn ? sec.title.en : sec.title.es} ({sec.nn})
              </h4>
              <div className="space-y-3 pl-3 border-l border-[#B89758]/50">
                {sec.items.map((item) => (
                  <p key={item.n} className="priest-voice text-base leading-relaxed">
                    <Num n={item.n} />
                    {isEn ? item.text.en : item.text.es}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
