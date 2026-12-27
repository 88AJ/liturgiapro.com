import { LiturgicalDay } from '../types/liturgia';

export interface EnglishMissalPropers {
  antifona_entrada: string;
  oracion_colecta: string;
  oracion_ofrendas: string;
  antifona_comunion: string;
  oracion_comunion: string;
  aclamacion_evangelio: string;
}

export function translateSeasonEn(tiempo: string = ''): string {
  const t = tiempo.toLowerCase();
  if (t.includes('adviento')) return 'Advent';
  if (t.includes('octava') && t.includes('navidad')) return 'Octave of the Nativity';
  if (t.includes('navidad')) return 'Christmas Time';
  if (t.includes('semana santa') || t.includes('triduo')) return 'Holy Week';
  if (t.includes('cuaresma')) return 'Lent';
  if (t.includes('octava') && t.includes('pascua')) return 'Octave of Easter';
  if (t.includes('pascua')) return 'Easter Time';
  return 'Ordinary Time';
}

export function translateGradeEn(grado: string = ''): string {
  const g = grado.toLowerCase();
  if (g.includes('solemnidad')) return 'Solemnity';
  if (g.includes('fiesta')) return 'Feast';
  if (g.includes('domingo')) return 'Sunday';
  if (g.includes('memoria obligatoria')) return 'Memorial';
  if (g.includes('memoria')) return 'Optional Memorial';
  if (g.includes('vigilia')) return 'Solemn Vigil';
  return 'Weekday';
}

export function translateColorEn(color: string = ''): string {
  const c = color.toLowerCase();
  if (c.includes('blanco')) return 'White';
  if (c.includes('morado')) return 'Violet';
  if (c.includes('rojo')) return 'Red';
  if (c.includes('rosa')) return 'Rose';
  if (c.includes('dorado')) return 'Gold';
  return 'Green';
}

export function translateWeekdayEn(dia: string = '', fecha: string = ''): string {
  const d = dia.toLowerCase();
  if (d.includes('domingo')) return 'Sunday';
  if (d.includes('lunes')) return 'Monday';
  if (d.includes('martes')) return 'Tuesday';
  if (d.includes('miércoles') || d.includes('miercoles')) return 'Wednesday';
  if (d.includes('jueves')) return 'Thursday';
  if (d.includes('viernes')) return 'Friday';
  if (d.includes('sábado') || d.includes('sabado')) return 'Saturday';
  if (fecha && fecha.length >= 10) {
    const [y, m, dayNum] = fecha.split('-').map(Number);
    if (y && m && dayNum) {
      return new Date(y, m - 1, dayNum).toLocaleDateString('en-US', { weekday: 'long' });
    }
  }
  return dia;
}

/**
 * Official Roman Missal (3rd Typical Edition · USCCB) English Propers:
 * Entrance Antiphon, Collect, Prayer over the Offerings, Gospel Acclamation,
 * Communion Antiphon, and Prayer after Communion.
 */
export function getEnglishMissalPropers(day: LiturgicalDay): EnglishMissalPropers {
  const mmdd = (day.fecha || '').slice(5, 10);
  const titulo = (day.titulo_celebracion || day.celebracion || '').toLowerCase();
  const tiempo = (day.tiempo_liturgico || '').toLowerCase();
  const color = (day.color || '').toLowerCase();

  // 1. FEAST OF THE HOLY FAMILY OF JESUS, MARY, AND JOSEPH (Dec 27, 2026, etc.)
  if (titulo.includes('sagrada familia') || titulo.includes('holy family')) {
    return {
      antifona_entrada:
        'The shepherds went in haste, and found Mary and Joseph and the Infant lying in a manger. (Lk 2:16)',
      oracion_colecta:
        'O God, who were pleased to give us the shining example of the Holy Family, graciously grant that we may imitate them in practicing the virtues of family life and in the bonds of charity, and so, in the joy of your house, delight one day in eternal rewards. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'We offer you, Lord, the sacrifice of conciliation, humbly asking that, through the intercession of the Virgin Mother of God and Saint Joseph, you may establish our families firmly in your grace and your peace. Through Christ our Lord.',
      antifona_comunion: 'Our God has appeared on the earth, and lived among us. (Bar 3:38)',
      oracion_comunion:
        'Bring those you refresh with this heavenly Sacrament, most merciful Father, to imitate constantly the example of the Holy Family, so that, after the trials of this world, we may share their company for ever. Through Christ our Lord.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nIn the past God spoke to our ancestors through the prophets; in these last days, he has spoken to us through the Son.\nR. Alleluia, alleluia.',
    };
  }

  // 2. DEC 24 — VIGIL OF THE NATIVITY OF THE LORD
  if (mmdd === '12-24') {
    return {
      antifona_entrada:
        'Today you will know that the Lord will come, and he will save us, and in the morning you will see his glory. (Cf. Ex 16:6–7)',
      oracion_colecta:
        'O God, who gladden us year by year as we wait in hope for our redemption, grant that, just as we joyfully welcome your Only Begotten Son as our Redeemer, we may also merit to face him confidently when he comes again as our Judge. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'As we look forward, O Lord, to the coming festivities, may we serve you all the more eagerly for knowing that in them you make manifest the beginnings of our redemption. Through Christ our Lord.',
      antifona_comunion:
        'The glory of the Lord will be revealed, and all flesh will see the salvation of our God. (Cf. Is 40:5)',
      oracion_comunion:
        'Grant us, Lord, we pray, to draw new vigor from celebrating the Nativity of your Only Begotten Son, by whose heavenly mystery we receive both food and drink. Who lives and reigns for ever and ever.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nTomorrow the wickedness of the earth will be destroyed: the Savior of the world will reign over us.\nR. Alleluia, alleluia.',
    };
  }

  // 3. DEC 25 — NATIVITY OF THE LORD (CHRISTMAS DAY)
  if (mmdd === '12-25' || titulo.includes('natividad del señor') || titulo.includes('nativity of the lord')) {
    return {
      antifona_entrada:
        'A child is born for us, and a son is given to us; his scepter of power rests upon his shoulder, and his name will be called Messenger of great counsel. (Is 9:6)',
      oracion_colecta:
        'O God, who wonderfully created the dignity of human nature and still more wonderfully restored it, grant, we pray, that we may share in the divinity of Christ, who humbled himself to share in our humanity. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'Make acceptable, O Lord, our oblation on this solemn day, when you manifested the reconciliation that makes us wholly pleasing in your sight and inaugurated for us the fullness of divine worship. Through Christ our Lord.',
      antifona_comunion: 'All the ends of the earth have seen the salvation of our God. (Cf. Ps 98:3)',
      oracion_comunion:
        'Grant, O merciful God, that, just as the Savior of the world, born on this day, is the author of divine generation for us, so he may be the giver even of immortality. Who lives and reigns for ever and ever.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nA holy day has dawned upon us. Come, you nations, and adore the Lord. For today a great light has come upon the earth.\nR. Alleluia, alleluia.',
    };
  }

  // 4. DEC 26 — ST. STEPHEN, FIRST MARTYR
  if (mmdd === '12-26' || titulo.includes('esteban') || titulo.includes('stephen')) {
    return {
      antifona_entrada:
        'The gates of heaven were opened for blessed Stephen, who was found to be first among the number of the Martyrs and therefore is crowned triumphant in heaven.',
      oracion_colecta:
        'Grant, Lord, we pray, that we may imitate what we worship, and so learn to love even our enemies, for we celebrate the heavenly birthday of a man who knew how to pray even for his persecutors. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'May these offerings of our devotion today be acceptable to you, we pray, O Lord, for they are prompted by the glorious commemoration of Saint Stephen, the Martyr. Through Christ our Lord.',
      antifona_comunion:
        'As they were stoning Stephen, he called out: Lord Jesus, receive my spirit. (Cf. Acts 7:59)',
      oracion_comunion:
        'For the many mercies which surround us, we give thanks to you, O Lord, who save us through the Nativity of your Son and gladden us with the celebration of the blessed Martyr Stephen. Through Christ our Lord.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nBlessed is he who comes in the name of the Lord; the Lord is God and has given us light.\nR. Alleluia, alleluia.',
    };
  }

  // 5. DEC 28 — THE HOLY INNOCENTS, MARTYRS
  if (mmdd === '12-28' || titulo.includes('inocentes') || titulo.includes('innocents')) {
    return {
      antifona_entrada:
        'The innocents were slaughtered as infants for Christ; spotless, they follow the Lamb and sing for ever: Glory to you, O Lord.',
      oracion_colecta:
        'O God, whom the Holy Innocents confessed and proclaimed on this day, not by speaking but by dying, grant, we pray, that the faith in you which we confess with our lips may also speak through our manner of life. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'Receive, O Lord, we pray, the offerings of your devoted servants and purify us as we faithfully serve these your mysteries, by which you grant justification even to those who lack understanding. Through Christ our Lord.',
      antifona_comunion:
        'Behold those redeemed as the first fruits of the human race for God and the Lamb, and on their lips no deceit was found. (Cf. Rev 14:4–5)',
      oracion_comunion:
        'Grant, O Lord, abundant salvation to your faithful as they receive your holy gifts on the feast day of these your Saints, who, though still unable to profess your Son in speech, were crowned with heavenly grace on account of his Birth. Who lives and reigns for ever and ever.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nWe praise you, O God, we acclaim you as Lord; the white-robed army of martyrs praises you.\nR. Alleluia, alleluia.',
    };
  }

  // 6. JAN 1 — SOLEMNITY OF MARY, THE HOLY MOTHER OF GOD
  if (mmdd === '01-01' || titulo.includes('madre de dios') || titulo.includes('mother of god')) {
    return {
      antifona_entrada:
        'Hail, Holy Mother, who gave birth to the King, who rules heaven and earth for ever. (Sedulius)',
      oracion_colecta:
        'O God, who through the fruitful virginity of Blessed Mary bestowed on the human race the grace of eternal salvation, grant, we pray, that we may experience the intercession of her, through whom we were found worthy to receive the author of life, our Lord Jesus Christ, your Son. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'O God, who in your kindness begin all good things and bring them to fulfillment, grant to us, who find joy in the Solemnity of the holy Mother of God, that, just as we glory in the beginnings of your grace, so one day we may rejoice in its completion. Through Christ our Lord.',
      antifona_comunion: 'Jesus Christ is the same yesterday, today, and for ever. (Heb 13:8)',
      oracion_comunion:
        'We have received this heavenly Sacrament with joy, O Lord: grant, we pray, that it may lead us to eternal life, for we rejoice to proclaim the blessed ever-Virgin Mary Mother of your Son and Mother of the Church. Through Christ our Lord.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nIn the past God spoke to our ancestors through the prophets; in these last days, he has spoken to us through the Son.\nR. Alleluia, alleluia.',
    };
  }

  // 7. EPIPHANY OF THE LORD
  if (mmdd === '01-06' || titulo.includes('epifanía') || titulo.includes('epiphany')) {
    return {
      antifona_entrada:
        'Behold, the Lord, the Mighty One, has come; and kingship is in his grasp, and power and dominion. (Cf. Mal 3:1; 1 Chr 29:12)',
      oracion_colecta:
        'O God, who on this day revealed your Only Begotten Son to the nations by the guidance of a star, grant in your mercy that we, who know you already by faith, may be brought to behold the beauty of your sublime glory. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'Look with favor, Lord, we pray, on these gifts of your Church, in which are offered now not gold or frankincense or myrrh, but he who by them is proclaimed, sacrificed and received, Jesus Christ. Who lives and reigns for ever and ever.',
      antifona_comunion:
        'We have seen his star in the East, and have come with gifts to adore the Lord. (Cf. Mt 2:2)',
      oracion_comunion:
        'Go before us with heavenly light, O Lord, always and everywhere, that we may perceive with clear sight and revere with true affection the mystery in which you have willed us to participate. Through Christ our Lord.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nWe saw his star at its rising and have come to do him homage.\nR. Alleluia, alleluia.',
    };
  }

  // 8. OCTAVE OF CHRISTMAS & CHRISTMAS TIME
  if (tiempo.includes('navidad') || mmdd === '12-29' || mmdd === '12-30' || mmdd === '12-31') {
    return {
      antifona_entrada:
        'When a profound silence covered all things and night was in the middle of its course, your all-powerful Word, O Lord, bounded from heaven’s royal throne. (Cf. Wis 18:14–15)',
      oracion_colecta:
        'Almighty and invisible God, who dispersed the darkness of this world by the coming of your light, look, we pray, with serene countenance upon us, that we may acclaim with fitting praise the greatness of the Nativity of your Only Begotten Son. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'Receive our oblation, O Lord, by which is brought about a glorious exchange, that, by offering what you have given, we may merit to receive your very self. Through Christ our Lord.',
      antifona_comunion:
        'Through the tender mercy of our God, the Dawn from on high will visit us. (Lk 1:78)',
      oracion_comunion:
        'Grant, we pray, almighty God, that by the power of these holy mysteries our life may be constantly sustained. Through Christ our Lord.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nA light of revelation to the Gentiles, and glory for your people Israel.\nR. Alleluia, alleluia.',
    };
  }

  // 9. ADVENT
  if (tiempo.includes('adviento')) {
    return {
      antifona_entrada:
        'Drop down dew from above, you heavens, and let the clouds rain down the Just One; let the earth be opened and bring forth a Savior. (Cf. Is 45:8)',
      oracion_colecta:
        'Pour forth, we beseech you, O Lord, your grace into our hearts, that we, to whom the Incarnation of Christ your Son was made known by the message of an Angel, may by his Passion and Cross be brought to the glory of his Resurrection. Who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'May the Holy Spirit, O Lord, sanctify these gifts laid upon your altar, just as he filled with his power the womb of the Blessed Virgin Mary. Through Christ our Lord.',
      antifona_comunion:
        'Behold, a Virgin shall conceive and bear a son; and his name will be called Emmanuel. (Is 7:14)',
      oracion_comunion:
        'Having received this pledge of eternal redemption, we pray, almighty God, that, as the feast day of our salvation draws ever nearer, so we may press forward all the more eagerly to the worthy celebration of the mystery of your Son’s Nativity. Who lives and reigns for ever and ever.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nCome, Lord, and do not delay; forgive the sins of your people.\nR. Alleluia, alleluia.',
    };
  }

  // 10. LENT
  if (tiempo.includes('cuaresma') || tiempo.includes('semana santa')) {
    return {
      antifona_entrada:
        'You are merciful to all, O Lord, and despise nothing that you have made. You overlook people’s sins, to bring them to repentance, and you spare them, for you are the Lord our God. (Cf. Wis 11:24–25, 27)',
      oracion_colecta:
        'Grant, almighty God, through the yearly observances of holy Lent, that we may grow in understanding of the riches hidden in Christ and by worthy conduct pursue their effects. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'Give us the right dispositions, O Lord, we pray, to make these offerings, for with them we celebrate the beginning of this venerable and sacred time. Through Christ our Lord.',
      antifona_comunion:
        'One does not live by bread alone, but by every word that comes forth from the mouth of God. (Mt 4:4)',
      oracion_comunion:
        'Renewed now with heavenly bread, by which faith is nourished, hope increased, and charity strengthened, we pray, O Lord, that we may learn to hunger for Christ, the true and living Bread, and strive to live by every word which proceeds from your mouth. Through Christ our Lord.',
      aclamacion_evangelio:
        'R. Praise to you, Lord Jesus Christ, King of endless glory.\nOne does not live on bread alone, but on every word that comes forth from the mouth of God.\nR. Praise to you, Lord Jesus Christ, King of endless glory.',
    };
  }

  // 11. EASTER TIME
  if (tiempo.includes('pascua')) {
    return {
      antifona_entrada:
        'Cry out with joy to God, all the earth; O sing to the glory of his name. O render him glorious praise, alleluia. (Cf. Ps 66:1–2)',
      oracion_colecta:
        'May your people exult for ever, O God, in renewed youthfulness of spirit, so that, rejoicing now in the restored glory of our adoption, we may look forward in confident hope to the rejoicing of the day of resurrection. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'Receive, O Lord, we pray, these offerings of your exultant Church, and, as you have given her cause for such great gladness, grant also that the gifts we bring may bear fruit in perpetual happiness. Through Christ our Lord.',
      antifona_comunion:
        'The Christ had to suffer and on the third day rise from the dead; in his name repentance and remission of sins must be preached to all the nations, alleluia. (Cf. Lk 24:46–47)',
      oracion_comunion:
        'Look with kindness upon your people, O Lord, and grant, we pray, that those you were pleased to renew by eternal mysteries may attain in their flesh the incorruptible glory of the resurrection. Through Christ our Lord.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nChrist, our paschal lamb, has been sacrificed; let us then feast with joy in the Lord.\nR. Alleluia, alleluia.',
    };
  }

  // 12. MARTYRS (RED)
  if (color.includes('rojo')) {
    return {
      antifona_entrada:
        'The souls of the Saints are rejoicing in heaven, the Saints who followed the footsteps of Christ, and since for love of him they shed their blood, they now exult with Christ for ever.',
      oracion_colecta:
        'Almighty ever-living God, who gave your holy Martyrs the grace to profess their faith even to the shedding of blood, grant us, through their intercession, the strength to endure all adversity for love of you and to hasten with all our hearts toward you, who alone are life. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
      oracion_ofrendas:
        'Sanctify our offerings by your blessing, O Lord, we pray, and by your grace may we be set afire with that flame of your love through which your holy Martyrs overcame every bodily torment. Through Christ our Lord.',
      antifona_comunion:
        'Whoever wishes to come after me must deny himself, take up his cross, and follow me, says the Lord. (Mt 16:24)',
      oracion_comunion:
        'May the sacred mysteries of which we have partaken, O Lord, we pray, give us that determination which made your blessed Martyrs faithful in your service and victorious in suffering. Through Christ our Lord.',
      aclamacion_evangelio:
        'R. Alleluia, alleluia.\nBlessed are they who are persecuted for the sake of righteousness, for theirs is the Kingdom of heaven.\nR. Alleluia, alleluia.',
    };
  }

  // 13. ORDINARY TIME (DEFAULT OFFICIAL USCCB SUNDAY/WEEKDAY PROPERS)
  return {
    antifona_entrada:
      'All the earth shall bow down before you, O God, and shall sing to you, shall sing to your name, O Most High! (Cf. Ps 66:4)',
    oracion_colecta:
      'Almighty ever-living God, who govern all things, both in heaven and on earth, mercifully hear the pleading of your people and bestow your peace on our times. Through our Lord Jesus Christ, your Son, who lives and reigns with you in the unity of the Holy Spirit, God, for ever and ever.',
    oracion_ofrendas:
      'Grant us, O Lord, we pray, that we may participate worthily in these mysteries, for whenever the memorial of this sacrifice is celebrated the work of our redemption is accomplished. Through Christ our Lord.',
    antifona_comunion:
      'You have prepared a table before me, and how precious is the chalice that quenches my thirst. (Cf. Ps 23:5)',
    oracion_comunion:
      'Pour on us, O Lord, the Spirit of your love, and in your kindness make those you have nourished by this one heavenly Bread one in mind and heart. Through Christ our Lord.',
    aclamacion_evangelio:
      'R. Alleluia, alleluia.\nSpeak, Lord, your servant is listening; you have the words of everlasting life.\nR. Alleluia, alleluia.',
  };
}
