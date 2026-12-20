// Songs for the Song tab. Only words that are free to use: a vowel chant written for this app, two
// nursery rhymes sung in every Hindi-speaking home, Iqbal's Saare Jahan Se Achha (1904), two dohas of
// Kabir (15th century), and two verses of Psalm 23 in the old Hindi Bible. (A modern song needs its
// writer's permission; one without it can still be "words only", with sections: [], teaching its
// vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Hindi), en (meaning), gloss: [English, Hindi] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'vowels',
    title: 'छोटा, लंबा',
    titleEn: 'The long and short chant',
    artist: 'A vowel chant · written for this app',
    source: '',
    video: '',
    about: 'In Hindi a short vowel and a long one make different words: kam is less, kaam is work. Say each pair, clap once for the short word and hold your hands apart for the long one.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'कम, काम', en: 'less, work', gloss: [['less', 'कम'], ['work', 'काम']] },
        { th: 'दिन, दीन', en: 'a day, poor and humble', gloss: [['a day', 'दिन'], ['poor and humble', 'दीन']] },
        { th: 'मिल, मील', en: 'meet!, a mile', gloss: [['meet!', 'मिल'], ['a mile', 'मील']] },
        { th: 'कल, काल', en: 'tomorrow or yesterday, time', gloss: [['tomorrow or yesterday', 'कल'], ['time', 'काल']] },
        { th: 'छोटा, लंबा, छोटा, लंबा!', en: 'short, long, short, long!', gloss: [['short', 'छोटा'], ['long', 'लंबा'], ['short', 'छोटा'], ['long', 'लंबा']] },
      ] },
    ],
    words: [
      { id: 'song-short', en: 'short, small (a he-word)', th: 'छोटा' },
      { id: 'song-long', en: 'long, tall (a he-word)', th: 'लंबा' },
      { id: 'song-mile', en: 'a mile', th: 'मील' },
    ],
    more: [
      { id: 'song-time', en: 'time; death (poetic)', th: 'काल' },
    ],
  },
  {
    id: 'machhli',
    title: 'मछली जल की रानी है',
    titleEn: 'The Fish Is the Queen of the Water',
    artist: 'A nursery rhyme · traditional',
    source: '',
    video: '',
    about: 'Every child in north India learns this one, with hands swimming like a fish. Touch her and she gets scared; take her out and she dies. Notice जाएगी, she will go: the fish is a she-word.',
    sections: [
      { name: 'Rhyme', lines: [
        { th: 'मछली जल की रानी है', en: 'the fish is the queen of the water', gloss: [['the fish', 'मछली'], ['is', 'है'], ['the queen', 'रानी'], ['of', 'की'], ['the water', 'जल']] },
        { th: 'जीवन उसका पानी है', en: 'water is her life', gloss: [['water', 'पानी'], ['is', 'है'], ['her', 'उसका'], ['life', 'जीवन']] },
        { th: 'हाथ लगाओ, डर जाएगी', en: 'touch her, she will get scared', gloss: [['touch', 'हाथ लगाओ'], ['she will get scared', 'डर जाएगी']] },
        { th: 'बाहर निकालो, मर जाएगी', en: 'take her out, she will die', gloss: [['take', 'निकालो'], ['out', 'बाहर'], ['she will die', 'मर जाएगी']] },
      ] },
    ],
    words: [
      { id: 'song-fish', en: 'a fish', th: 'मछली' },
      { id: 'song-queen', en: 'a queen', th: 'रानी' },
      { id: 'song-life', en: 'life', th: 'जीवन' },
    ],
    more: [
      { id: 'song-water-poetic', en: 'water (a more formal word)', th: 'जल' },
      { id: 'song-outside', en: 'outside, out', th: 'बाहर' },
    ],
  },
  {
    id: 'aloo',
    title: 'आलू-कचालू',
    titleEn: 'Potato-Kachalu',
    artist: 'A nursery rhyme · traditional',
    source: '',
    video: '',
    about: 'A silly rhyme about a little potato: where did you go, son? I was sleeping in the monkey\'s hut. Every line ends in रहे थे, was ...-ing: a free lesson in the past continuous.',
    sections: [
      { name: 'Rhyme', lines: [
        { th: 'आलू-कचालू बेटा, कहाँ गए थे?', en: 'little potato, son, where did you go?', gloss: [['little potato', 'आलू-कचालू'], ['son', 'बेटा'], ['where', 'कहाँ'], ['did you go', 'गए थे']] },
        { th: 'बंदर की झोपड़ी में सो रहे थे', en: 'I was sleeping in the monkey\'s hut', gloss: [['I was sleeping', 'सो रहे थे'], ['in', 'में'], ['the monkey\'s', 'बंदर की'], ['hut', 'झोपड़ी']] },
        { th: 'बंदर ने लात मारी, रो रहे थे', en: 'the monkey kicked me, I was crying', gloss: [['the monkey', 'बंदर ने'], ['kicked', 'लात मारी'], ['I was crying', 'रो रहे थे']] },
        { th: 'मम्मी ने प्यार किया, हँस रहे थे', en: 'Mummy cuddled me, I was laughing', gloss: [['Mummy', 'मम्मी ने'], ['cuddled', 'प्यार किया'], ['I was laughing', 'हँस रहे थे']] },
      ] },
    ],
    words: [
      { id: 'song-potato', en: 'a potato', th: 'आलू' },
      { id: 'song-monkey', en: 'a monkey', th: 'बंदर' },
      { id: 'song-was-sleeping', en: 'was sleeping, were sleeping', th: 'सो रहे थे' },
    ],
    more: [
      { id: 'song-hut', en: 'a hut', th: 'झोपड़ी' },
      { id: 'song-was-laughing', en: 'was laughing, were laughing', th: 'हँस रहे थे' },
    ],
  },
  {
    id: 'saare-jahan',
    title: 'सारे जहाँ से अच्छा',
    titleEn: 'Better Than All the World',
    artist: 'Muhammad Iqbal · 1904',
    source: '',
    video: '',
    about: 'Written by the poet Iqbal in 1904 and sung at schools, parades and on Independence Day ever since. Its words come from Urdu as much as Hindi: जहाँ, the world; गुलसिताँ, a garden; मज़हब, religion.',
    sections: [
      { name: 'Verse 1', lines: [
        { th: 'सारे जहाँ से अच्छा, हिंदोस्ताँ हमारा', en: 'better than all the world is our India', gloss: [['better', 'अच्छा'], ['than', 'से'], ['all', 'सारे'], ['the world', 'जहाँ'], ['our', 'हमारा'], ['India', 'हिंदोस्ताँ']] },
        { th: 'हम बुलबुलें हैं इसकी, यह गुलसिताँ हमारा', en: 'we are its nightingales, it is our garden', gloss: [['we', 'हम'], ['are', 'हैं'], ['its', 'इसकी'], ['nightingales', 'बुलबुलें'], ['it', 'यह'], ['our', 'हमारा'], ['garden', 'गुलसिताँ']] },
      ] },
      { name: 'Verse 2', lines: [
        { th: 'मज़हब नहीं सिखाता आपस में बैर रखना', en: 'religion does not teach us to hate one another', gloss: [['religion', 'मज़हब'], ['does not', 'नहीं'], ['teach', 'सिखाता'], ['to hate', 'बैर रखना'], ['one another', 'आपस में']] },
        { th: 'हिंदी हैं हम, वतन है हिंदोस्ताँ हमारा', en: 'we are Hindi (Indians), our homeland is India', gloss: [['we', 'हम'], ['are', 'हैं'], ['Hindi', 'हिंदी'], ['our', 'हमारा'], ['homeland', 'वतन'], ['is', 'है'], ['India', 'हिंदोस्ताँ']] },
      ] },
    ],
    words: [
      { id: 'song-world', en: 'the world (poetic; also: where)', th: 'जहाँ' },
      { id: 'song-our', en: 'our (a he-word)', th: 'हमारा' },
      { id: 'song-religion', en: 'religion, a faith', th: 'मज़हब' },
    ],
    more: [
      { id: 'song-homeland', en: 'a homeland', th: 'वतन' },
      { id: 'song-each-other', en: 'with each other, among ourselves', th: 'आपस में' },
    ],
  },
  {
    id: 'kabir',
    title: 'कबीर के दोहे',
    titleEn: 'Two Couplets of Kabir',
    artist: 'Kabir · 15th century',
    source: '',
    video: '',
    about: 'Kabir, a weaver of Benares, wrote short two-line poems, dohe, that Indians still quote every day. His Hindi is old: देखन for देखने, मिलिया for मिला, कोय for कोई, आपना for अपना.',
    sections: [
      { name: 'The first doha', lines: [
        { th: 'बुरा जो देखन मैं चला, बुरा न मिलिया कोय', en: 'I went out looking for the bad one, and found no one bad', gloss: [['I', 'मैं'], ['went out', 'चला'], ['looking', 'देखन'], ['for the bad one', 'बुरा जो'], ['found', 'मिलिया'], ['no', 'न'], ['one', 'कोय'], ['bad', 'बुरा']] },
        { th: 'जो दिल खोजा आपना, मुझसे बुरा न कोय', en: 'when I searched my own heart, there is no one worse than me', gloss: [['when', 'जो'], ['I searched', 'खोजा'], ['my own', 'आपना'], ['heart', 'दिल'], ['no one', 'न कोय'], ['worse', 'बुरा'], ['than me', 'मुझसे']] },
      ] },
      { name: 'The second doha', lines: [
        { th: 'ऐसी बानी बोलिए, मन का आपा खोय', en: 'speak such words that you lose your pride', gloss: [['speak', 'बोलिए'], ['such', 'ऐसी'], ['words', 'बानी'], ['that you lose', 'खोय'], ['your pride', 'मन का आपा']] },
        { th: 'औरन को सीतल करै, आपहु सीतल होय', en: 'they cool others, and you grow cool and calm yourself', gloss: [['they cool', 'सीतल करै'], ['others', 'औरन को'], ['yourself', 'आपहु'], ['grow cool and calm', 'सीतल होय']] },
      ] },
    ],
    words: [
      { id: 'song-bad', en: 'bad (a he-word)', th: 'बुरा' },
      { id: 'song-heart', en: 'the heart', th: 'दिल' },
      { id: 'song-than-me', en: 'than me, from me', th: 'मुझसे' },
    ],
    more: [
      { id: 'song-mind', en: 'the mind, the heart', th: 'मन' },
      { id: 'song-please-speak', en: 'please speak, one should say', th: 'बोलिए' },
    ],
  },
  {
    id: 'psalm',
    title: 'भजन संहिता 23',
    titleEn: 'Psalm 23',
    artist: 'The Hindi Bible · old version',
    source: '',
    video: '',
    about: 'The Lord is my shepherd, in the Hindi Bible that Christians in north India have read for a century. Its Hindi is formal and a little old: घटी for कमी, a lack, and चराई, a pasture. Read slowly, and let each phrase rest.',
    sections: [
      { name: 'Verses 1 and 2', lines: [
        { th: 'यहोवा मेरा चरवाहा है', en: 'the Lord is my shepherd', gloss: [['the Lord', 'यहोवा'], ['is', 'है'], ['my', 'मेरा'], ['shepherd', 'चरवाहा']] },
        { th: 'मुझे कुछ घटी न होगी', en: 'I shall not want (I shall lack nothing)', gloss: [['I', 'मुझे'], ['shall not', 'न होगी'], ['want', 'कुछ घटी']] },
        { th: 'वह मुझे हरी-हरी चराइयों में बैठाता है', en: 'he makes me lie down in green pastures', gloss: [['he', 'वह'], ['makes', 'बैठाता है'], ['me', 'मुझे'], ['in', 'में'], ['green', 'हरी-हरी'], ['pastures', 'चराइयों']] },
        { th: 'वह मुझे सुखदाई जल के झरने के पास ले चलता है', en: 'he leads me beside the waters of comfort', gloss: [['he', 'वह'], ['leads', 'ले चलता है'], ['me', 'मुझे'], ['beside', 'के पास'], ['the waters', 'जल के झरने'], ['of comfort', 'सुखदाई']] },
      ] },
    ],
    words: [
      { id: 'song-shepherd', en: 'a shepherd', th: 'चरवाहा' },
      { id: 'song-green', en: 'green (a she-word)', th: 'हरी' },
      { id: 'song-the-lord', en: 'the Lord (God\'s name, Yahweh)', th: 'यहोवा' },
    ],
    more: [
      { id: 'song-he-leads', en: 'he leads, he takes along', th: 'ले चलता है' },
      { id: 'song-spring', en: 'a spring, a stream', th: 'झरना' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
