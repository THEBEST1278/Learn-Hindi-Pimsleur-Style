// Long and short vowels and the tricky sounds of Hindi, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Hindi has short vowels (a, i, u) and long ones (aa, ee, oo, and e, ai, o, au), and the length is part
// of the word: कम kam is less, काम kaam is work. The long vowels are said a good deal longer, and the
// short a is the quick a of about. The pages here draw a word syllable by syllable with its long vowels
// raised; a word with exactly one long vowel goes into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in the length of a vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^\u0900-\u0963\u0970-\u097F]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('बादल', null, 'a cloud'), W('मौसम', null, 'the weather')], 2: [W('किताब', null, 'a book'), W('दुकान', null, 'a shop')], 3: [] },
      '3 syllables': { 1: [], 2: [W('अदालत', null, 'a court'), W('मुसाफ़िर', null, 'a traveller')], 3: [W('समझना', null, 'to understand'), W('रविवार', null, 'Sunday')] },
    },
  };

  // Words that differ only in the length of one vowel. The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'kam', title: 'कम, काम', note: 'kam, short: less. kaam, long: work. Hold the long one about twice as long.', words: [W('कम', null, 'less, little'), W('काम', null, 'work')] },
    { key: 'bal', title: 'बल, बाल', note: 'bal, strength; baal, hair.', words: [W('बल', null, 'strength'), W('बाल', null, 'hair')] },
    { key: 'jal', title: 'जल, जाल', note: 'jal, water (a formal word); jaal, a net.', words: [W('जल', null, 'water'), W('जाल', null, 'a net')] },
    { key: 'din', title: 'दिन, दीन', note: 'din, a day: a short i, as in bit. deen, poor and humble: a long ee, as in seen.', words: [W('दिन', null, 'a day'), W('दीन', null, 'poor, humble')] },
    { key: 'mil', title: 'मिल, मील', note: 'mil, meet! (and a mill); meel, a mile.', words: [W('मिल', null, 'meet; a mill'), W('मील', null, 'a mile')] },
    { key: 'suna', title: 'सुना, सूना', note: 'sunaa, heard: a short u, as in put. soonaa, empty and lonely: a long oo, as in moon.', words: [W('सुना', null, 'heard'), W('सूना', null, 'empty, lonely')] },
    { key: 'kal', title: 'कल, काल', note: 'kal, yesterday or tomorrow; kaal, time (and death).', words: [W('कल', null, 'yesterday; tomorrow'), W('काल', null, 'time; an age')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'end-a', title: 'No a at the end', note: 'Every consonant letter carries a short a, but at the end of a word it is not said: कमल is kamal, not kamala; घर is ghar.',
      words: [W('घर', null, 'a house, home'), W('नाम', null, 'a name'), W('दिल', null, 'a heart'), W('कमल', null, 'a lotus')] },
    { key: 'mid-a', title: 'No a in the middle, either', note: 'In the middle of a word the short a drops too, when a vowel and a consonant come before it and a consonant and a vowel after: कमरा is kamraa, अपना apnaa, लड़का laRkaa.',
      words: [W('कमरा', null, 'a room'), W('अपना', null, 'one\'s own'), W('लड़का', null, 'a boy'), W('समझना', null, 'to understand')] },
    { key: 'puff', title: 'h after a letter is a puff of air', note: 'kh, gh, chh, jh, th, dh, ph and bh are single sounds with a puff of breath: hold your hand in front of your mouth and feel it. th is never the th of think, and ph is not f.',
      words: [W('खाना', null, 'food; to eat'), W('घर', null, 'a house'), W('थोड़ा', null, 'a little'), W('भारत', null, 'India'), W('फल', null, 'fruit')] },
    { key: 'curl', title: 'Two kinds of t and d', note: 'त and द (t, d) touch the back of the top teeth. ट and ड (T, D) curl the tongue back to the roof of the mouth: the guide writes them as capitals. English t and d fall in between, so Hindi speakers hear an English t as ट.',
      words: [W('तुम', null, 'you (to a friend)'), W('टमाटर', null, 'a tomato'), W('दाल', null, 'lentils'), W('डाक', null, 'the post')] },
    { key: 'flap', title: 'ड़ and ढ़: a flap', note: 'With a dot below, ड and ढ are a quick flap of the curled-back tongue, like the tt of an American butter: लड़का laRkaa, पढ़ना paRhnaa. They never start a word.',
      words: [W('लड़का', null, 'a boy'), W('बड़ा', null, 'big'), W('सड़क', null, 'a road'), W('पढ़ना', null, 'to read, to study')] },
    { key: 'nasal', title: 'Vowels through the nose', note: 'The moon-dot ँ, and the dot ं where no consonant follows, send the vowel through the nose: हाँ haaⁿ, yes; नहीं naheeⁿ, no. There is no n sound at the end: just let the vowel ring in the nose.',
      words: [W('हाँ', null, 'yes'), W('नहीं', null, 'no, not'), W('हूँ', null, 'am'), W('मैं', null, 'I')] },
    { key: 'ai', title: 'ऐ is said like the e of bed', note: 'Written ai, but said as one vowel, between the a of cat and the e of bed: है is hai, said heh; पैसा, money, is pai-saa, said peh-saa.',
      words: [W('है', null, 'is'), W('पैसा', null, 'money'), W('बैठिए', null, 'please sit'), W('ऐसा', null, 'like this')] },
    { key: 'eh', title: 'a next to h', note: 'A short a before or after h is said more like e in everyday speech: बहन behen, a sister; शहर shehar, a city; पहले pehle, first.',
      words: [W('बहन', null, 'a sister'), W('शहर', null, 'a city'), W('पहले', null, 'first, before'), W('कहना', null, 'to say')] },
    { key: 'dots', title: 'The dot below: z and f', note: 'A dot under ज makes it z, under फ f, under क q (a k from deep in the throat). They come from Persian, Arabic and English: ज़रूर zaroor, of course; फ़ोन fon, a phone.',
      words: [W('ज़रूर', null, 'of course'), W('फ़ोन', null, 'a phone'), W('बाज़ार', null, 'a market'), W('ज़्यादा', null, 'more, too much')] },
    { key: 'v', title: 'व is between v and w', note: 'Hindi has one sound for English v and w, said with the lips nearly touching: वहाँ vahaaⁿ, there; स्वागत svaagat, welcome.',
      words: [W('वहाँ', null, 'there'), W('स्वागत', null, 'welcome'), W('सवाल', null, 'a question'), W('शुक्रवार', null, 'Friday')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'kal', kind: 'breath', title: 'काल or खाल', words: [W('काल', null, 'time'), W('खाल', null, 'skin, hide')] },
    { key: 'pal', kind: 'breath', title: 'पल or फल', words: [W('पल', null, 'a moment'), W('फल', null, 'fruit')] },
    { key: 'baat', kind: 'breath', title: 'बात or भात', words: [W('बात', null, 'a matter, talk'), W('भात', null, 'cooked rice')] },
    { key: 'daan', kind: 'breath', title: 'दान or धान', words: [W('दान', null, 'a gift, charity'), W('धान', null, 'rice in the field')] },
    { key: 'daal', kind: 'curl', title: 'दाल or डाल', words: [W('दाल', null, 'lentils'), W('डाल', null, 'a branch')] },
    { key: 'taal', kind: 'curl', title: 'ताल or टाल', words: [W('ताल', null, 'a beat; a pond'), W('टाल', null, 'put it off')] },
    { key: 'kam', kind: 'len', title: 'कम or काम', words: [W('कम', null, 'less'), W('काम', null, 'work')] },
    { key: 'mil', kind: 'len', title: 'मिल or मील', words: [W('मिल', null, 'meet'), W('मील', null, 'a mile')] },
    { key: 'hai', kind: 'nasal', title: 'है or हैं', words: [W('है', null, 'is'), W('हैं', null, 'are')] },
    { key: 'kaha', kind: 'nasal', title: 'कहा or कहाँ', words: [W('कहा', null, 'said'), W('कहाँ', null, 'where')] },
    { key: 'pada', kind: 'flap', title: 'पड़ा or पढ़ा', words: [W('पड़ा', null, 'lying, fallen'), W('पढ़ा', null, 'read, studied')] },
    { key: 'zara', kind: 'dot', title: 'ज़रा or जरा', words: [W('ज़रा', null, 'a little, just'), W('जरा', null, 'old age')] },
    { key: 'raaz', kind: 'dot', title: 'राज़ or राज', words: [W('राज़', null, 'a secret'), W('राज', null, 'rule, a kingdom')] },
    { key: 'sair', kind: 'ai', title: 'सेर or सैर', words: [W('सेर', null, 'a seer (an old weight)'), W('सैर', null, 'a stroll')] },
    { key: 'mel', kind: 'ai', title: 'मेल or मैल', words: [W('मेल', null, 'a meeting; harmony'), W('मैल', null, 'dirt')] },
  ];
  const KINDS = { breath: 'puff or no puff', curl: 't d or T D', len: 'short or long', nasal: 'nasal or not', flap: 'R or Rh', dot: 'z or j', ai: 'e or ai' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
