import React from 'react';
import { LiturgicalDay } from '../../types/liturgia';
import { ArabesqueDivider, MissalDivider, MissalParagraph } from '../sacred/SacredOrnaments';
import { cleanReadingText } from '../../utils/lectionaryFormatter';

interface MisaEnglishBodyProps {
  day: LiturgicalDay;
  activeTab: 'completa' | 'palabra' | 'altar';
  includeGloria: boolean;
  includeCredo: boolean;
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
 * Authentic Roman Missal (3rd Typical Edition · USCCB) & Lectionary (NABRE)
 * English Mass rendering in clean, unboxed liturgical colometry.
 */
export const MisaEnglishBody: React.FC<MisaEnglishBodyProps> = ({
  day,
  activeTab,
  includeGloria,
  includeCredo,
  isVigiliaMode,
}) => {
  const p = day.liturgia_palabra;
  const isLent = day.tiempo_liturgico === 'Cuaresma' || day.tiempo_liturgico === 'Semana Santa';
  const isBaptismalSeason = isLent || day.tiempo_liturgico === 'Pascua';
  const isKneelSolemnity = (day.fecha || '').endsWith('-12-25') || (day.fecha || '').endsWith('-03-25');

  if (activeTab === 'altar') {
    return (
      <div className="space-y-8">
        <p className="rubric text-center text-[15px]">
          Roman Missal (3rd Typical Edition · USCCB) · Proper Celebratory Texts
        </p>
        <div className="space-y-2.5">
          <MissalDivider symbol="❖" label="Sign of the Cross & Greeting" vigilia={isVigiliaMode} />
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

        <div className="space-y-2.5">
          <MissalDivider symbol="✠" label="Preface Dialogue" vigilia={isVigiliaMode} />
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

        <div className="space-y-2.5">
          <MissalDivider symbol="❖" label="Final Blessing & Dismissal" vigilia={isVigiliaMode} />
          <p className="priest-voice">
            May almighty God bless you,
            <br />
            the Father, and the Son, <strong className="text-[#9E1B1B]">✠</strong> and the Holy Spirit.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          <p className="priest-voice pt-1">Go in peace.</p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Thanks be to God.</p>
        </div>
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

        <div className="space-y-2">
          <div className="rubric">The Priest and the faithful sign themselves with the Sign of the Cross:</div>
          <p className="priest-voice">
            <strong className="text-[#9E1B1B]">✠</strong> In the name of the Father, and of the Son, and of the Holy Spirit.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          <p className="priest-voice pt-1.5">
            The grace of our Lord Jesus Christ,
            <br />
            and the love of God,
            <br />
            and the communion of the Holy Spirit be with you all.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
        </div>

        {/* Penitential Act */}
        <div className="space-y-3.5 pt-2">
          <MissalDivider symbol="❖" label="Penitential Act" vigilia={isVigiliaMode} />
          <p className="priest-voice">
            Brethren (brothers and sisters), let us acknowledge our sins,
            <br />
            and so prepare ourselves to celebrate the sacred mysteries.
          </p>
          <div className="rubric">A brief pause for silence follows. Then all recite together:</div>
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
          <p className="priest-voice">
            May almighty God have mercy on us,
            <br />
            forgive us our sins,
            <br />
            and bring us to everlasting life.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>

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
        </div>

        {/* Gloria */}
        {includeGloria && (
          <div className="space-y-3.5 pt-2">
            <MissalDivider symbol="❖" label="Gloria" vigilia={isVigiliaMode} />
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
      </section>

      {/* II. LITURGY OF THE WORD (USCCB / NABRE) */}
      <section className="space-y-8 pt-2">
        <div className="space-y-1">
          <ArabesqueDivider label="II. Liturgy of the Word" color={day.color} vigilia={isVigiliaMode} />
          <div className="text-right">
            <span className="rubric text-sm">Sit</span>
          </div>
        </div>

        {/* First Reading */}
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

        {/* Responsorial Psalm */}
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

        {/* Second Reading */}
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

        {/* Gospel Acclamation */}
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

        {/* Gospel */}
        {p.evangelio && (
          <div className="space-y-4 pt-2">
            <MissalDivider symbol="✠" label="Gospel" vigilia={isVigiliaMode} />
            <div className="flex justify-end">
              <span className="rubric text-[15px]">{p.evangelio.cita}</span>
            </div>
            <div className="pl-3.5 border-l-2 border-[#B89758]/80 space-y-1.5 text-[18px]">
              <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>The Lord be with you.</p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
              <p className="priest-voice pt-1.5">
                <strong className="text-[#9E1B1B] mr-1">✠</strong>
                A reading from the holy Gospel according to {getEnglishEvangelist(p.evangelio.cita)}.
              </p>
              <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Glory to you, O Lord.</p>
            </div>
            <MissalParagraph
              text={cleanReadingText(p.evangelio.texto)}
              className="missal-prose whitespace-pre-line pt-1"
            />
            <div className="pt-2">
              <p className="priest-voice text-[17.5px]">The Gospel of the Lord.</p>
              <p className="assembly-response pl-4 text-[17.5px]">
                <span className="rubric mr-1.5">℟.</span>Praise to you, Lord Jesus Christ.
              </p>
            </div>
            <MissalDivider symbol="❦" vigilia={isVigiliaMode} />
          </div>
        )}

        {/* Profession of Faith (Creed) */}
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

      {/* III. LITURGY OF THE EUCHARIST */}
      <section className={`space-y-6 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
        <ArabesqueDivider label="III. Liturgy of the Eucharist" color={day.color} vigilia={isVigiliaMode} />

        <div className="space-y-3">
          <p className="priest-voice">
            Blessed are you, Lord God of all creation, for through your goodness we have received the bread we offer you: fruit of the earth and work of human hands, it will become for us the bread of life.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Blessed be God for ever.</p>
          <p className="priest-voice pt-1">
            Blessed are you, Lord God of all creation, for through your goodness we have received the wine we offer you: fruit of the vine and work of human hands, it will become our spiritual drink.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Blessed be God for ever.</p>
        </div>

        <MissalDivider symbol="✠" label="Preface & Sanctus" vigilia={isVigiliaMode} />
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

        <div className="py-5 px-3 sm:px-6 border-y-2 border-[#9E1B1B]/55 space-y-5">
          <div className="space-y-2">
            <p className="rubric text-[15px]">He takes the bread and, holding it slightly raised above the altar, continues:</p>
            <p className="text-[19px] sm:text-[21px] font-cinzel font-bold text-[#9E1B1B] leading-[1.55] tracking-wide">
              TAKE THIS, ALL OF YOU, AND EAT OF IT,
              <br />
              FOR THIS IS MY BODY,
              <br />
              WHICH WILL BE GIVEN UP FOR YOU.
            </p>
          </div>
          <MissalDivider symbol="✠" vigilia={isVigiliaMode} />
          <div className="space-y-2">
            <p className="rubric text-[15px]">He takes the chalice and, holding it slightly raised above the altar, continues:</p>
            <p className="text-[19px] sm:text-[21px] font-cinzel font-bold text-[#9E1B1B] leading-[1.55] tracking-wide">
              TAKE THIS, ALL OF YOU, AND DRINK FROM IT,
              <br />
              FOR THIS IS THE CHALICE OF MY BLOOD,
              <br />
              THE BLOOD OF THE NEW AND ETERNAL COVENANT,
              <br />
              WHICH WILL BE POURED OUT FOR YOU AND FOR MANY
              <br />
              FOR THE FORGIVENESS OF SINS.
              <br />
              DO THIS IN MEMORY OF ME.
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="priest-voice">The mystery of faith.</p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5">℟.</span>We proclaim your Death, O Lord,
            <br />
            and profess your Resurrection
            <br />
            until you come again.
          </p>
        </div>

        <div className="space-y-1.5">
          <p className="priest-voice">
            Through him, and with him, and in him,
            <br />
            O God, almighty Father,
            <br />
            in the unity of the Holy Spirit,
            <br />
            all glory and honor is yours, for ever and ever.
          </p>
          <p className="assembly-response pl-4 text-lg font-cinzel font-bold">
            <span className="rubric font-normal text-base mr-1.5">℟.</span>Amen.
          </p>
        </div>
      </section>

      {/* IV. COMMUNION RITE & V. CONCLUDING RITES */}
      <section className={`space-y-6 pt-4 ${activeTab === 'palabra' ? 'hidden' : ''}`}>
        <ArabesqueDivider label="IV. The Communion Rite" color={day.color} vigilia={isVigiliaMode} />

        <p className="pl-3.5 border-l-2 border-[#B89758]/70 font-serif text-[18.5px] leading-[1.72]">
          Our Father, who art in heaven,
          <br />
          hallowed be thy name;
          <br />
          thy kingdom come, thy will be done on earth as it is in heaven.
          <br />
          Give us this day our daily bread,
          <br />
          and forgive us our trespasses, as we forgive those who trespass against us;
          <br />
          and lead us not into temptation, but deliver us from evil.
        </p>

        <div className="space-y-0.5">
          <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>The peace of the Lord be with you always.</p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
        </div>

        <MissalDivider symbol="❖" label="Lamb of God" vigilia={isVigiliaMode} />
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

        <div className="space-y-2 pt-2">
          <p className="priest-voice">
            Behold the Lamb of God, behold him who takes away the sins of the world.
            <br />
            Blessed are those called to the supper of the Lamb.
          </p>
          <p className="assembly-response pl-4">
            <span className="rubric mr-1.5">℟.</span>Lord, I am not worthy that you should enter under my roof,
            <br />
            but only say the word and my soul shall be healed.
          </p>
        </div>

        <ArabesqueDivider label="V. The Concluding Rites" color={day.color} vigilia={isVigiliaMode} />
        <div className="space-y-3">
          <div className="space-y-0.5">
            <p className="priest-voice"><span className="rubric mr-1.5">℣.</span>The Lord be with you.</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>And with your spirit.</p>
          </div>
          <p className="priest-voice">
            May almighty God bless you,
            <br />
            the Father, and the Son, <strong className="text-[#9E1B1B]">✠</strong> and the Holy Spirit.
          </p>
          <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Amen.</p>
          <div className="space-y-0.5 pt-1">
            <p className="priest-voice">Go in peace.</p>
            <p className="assembly-response pl-4"><span className="rubric mr-1.5">℟.</span>Thanks be to God.</p>
          </div>
        </div>
      </section>
    </>
  );
};
