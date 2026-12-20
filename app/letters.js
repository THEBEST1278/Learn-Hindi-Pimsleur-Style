// Devanagari, the script of Hindi, for the Letters tab. Devanagari is written left to right, hanging
// from a line along the top. Each consonant letter carries a short a (क is ka); any other vowel after a
// consonant is a sign (a matra) around it: का kaa, कि ki, की kee, कु ku. A vowel at the start of a word
// or syllable has its own letter (आ, इ, ई…). Hindi spelling is close to how words are said, once you know
// that the short a is often silent (the Long and short page).
//
// Each item is one letter, or one vowel with its letter and its sign.
//   th      – the letter (and its sign), shown big on screen; its forms are separated by a space
//   name    – what the Hindi voice says for it
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'vowel', 'cons', 'breath', 'curl', 'dot', 'join' or 'mark'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels1', title: 'Letters 1 · a, i, u: short and long',
        items: [
          S('vowel', 'अ', 'अ', 'a', 'अ is a short a, the a of about or the u of cup. Every consonant letter already carries it, so after a consonant it has no sign', ex('अब', 'now')),
          S('vowel', 'आ ा', 'आ', 'aa', 'आ is a long aa, as in father. After a consonant it is the sign ा, a standing line: का kaa', ex('आम', 'a mango')),
          S('vowel', 'इ ि', 'इ', 'i', 'इ is a short i, as in bit. Its sign ि is written before the consonant but said after it: कि ki', ex('दिन', 'a day')),
          S('vowel', 'ई ी', 'ई', 'ee', 'ई is a long ee, as in see. Its sign ी comes after the consonant: की kee', ex('पानी', 'water')),
          S('vowel', 'उ ु', 'उ', 'u', 'उ is a short u, as in put. Its sign ु hangs below: कु ku', ex('तुम', 'you, to a friend')),
          S('vowel', 'ऊ ू', 'ऊ', 'oo', 'ऊ is a long oo, as in moon. Its sign ू hangs below, open the other way: कू koo', ex('दूध', 'milk')),
        ],
      },
      {
        key: 'vowels2', title: 'Letters 2 · e, ai, o, au and the nose',
        items: [
          S('vowel', 'ए े', 'ए', 'e', 'ए is a long e, like the a of late without the glide to y. Its sign े sits on top: के ke', ex('एक', 'one')),
          S('vowel', 'ऐ ै', 'ऐ', 'ai', 'ऐ is written ai but said as one vowel, between the a of cat and the e of bed. Its sign ै has two strokes on top: है hai, is', ex('पैसा', 'money')),
          S('vowel', 'ओ ो', 'ओ', 'o', 'ओ is a long o, as in go without the glide to w. Its sign ो is the aa line with a stroke on top: को ko', ex('दो', 'two')),
          S('vowel', 'औ ौ', 'औ', 'au', 'औ is written au and said like the aw of saw: और aur, and', ex('और', 'and')),
          S('mark', 'ँ ं', 'चंद्रबिंदु', 'ⁿ', 'The moon-dot ँ, or the dot ं, sends the vowel through the nose: हाँ haaⁿ, yes. Before a consonant the dot ं is the n or m of that consonant: हिंदी hindee', ex('हाँ', 'yes')),
          S('vowel', 'ऋ ृ', 'ऋ', 'ri', 'ऋ is said ri. It is found in words from Sanskrit: कृपया kripayaa, please', ex('कृपया', 'please')),
        ],
      },
      {
        key: 'cons1', title: 'Letters 3 · First consonants',
        items: [
          S('cons', 'क', 'क', 'k', 'क is k, without the puff of air English puts after it. On its own it is ka', ex('कल', 'yesterday; tomorrow')),
          S('cons', 'ग', 'ग', 'g', 'ग is g, as in go', ex('गाना', 'a song; to sing')),
          S('cons', 'च', 'च', 'ch', 'च is ch, as in church, but without a puff of air', ex('चाय', 'tea')),
          S('cons', 'ज', 'ज', 'j', 'ज is j, as in jam', ex('जल्दी', 'quickly')),
          S('cons', 'त', 'त', 't', 'त is t with the tongue against the back of the top teeth, softer than English t', ex('तीन', 'three')),
          S('cons', 'द', 'द', 'd', 'द is d with the tongue against the back of the top teeth', ex('दस', 'ten')),
          S('cons', 'न', 'न', 'n', 'न is n', ex('नाम', 'a name')),
          S('cons', 'म', 'म', 'm', 'म is m', ex('माँ', 'mother')),
        ],
      },
      {
        key: 'cons2', title: 'Letters 4 · More consonants',
        items: [
          S('cons', 'प', 'प', 'p', 'प is p, without a puff of air. Don\'t mix it up with ष', ex('पाँच', 'five')),
          S('cons', 'ब', 'ब', 'b', 'ब is b. Don\'t mix it up with व, which has no line through it', ex('बस', 'a bus; enough')),
          S('cons', 'य', 'य', 'y', 'य is y, as in yes', ex('यहाँ', 'here')),
          S('cons', 'र', 'र', 'r', 'र is r, a quick tap of the tongue tip, as in Spanish pero. Its vowel signs ु and ू sit beside it: रु ru, रू roo', ex('रात', 'night')),
          S('cons', 'ल', 'ल', 'l', 'ल is l, a clear l with the tongue tip forward, as in leaf', ex('लाल', 'red')),
          S('cons', 'व', 'व', 'v', 'व is between v and w, with the lips nearly touching', ex('वहाँ', 'there')),
          S('cons', 'स', 'स', 's', 'स is s', ex('सब', 'all, everyone')),
          S('cons', 'श ष', 'श', 'sh', 'श is sh, as in shop. ष is said the same; it is found in words from Sanskrit', ex('शाम', 'evening')),
          S('cons', 'ह', 'ह', 'h', 'ह is h, said a little breathier than in English', ex('हम', 'we')),
        ],
      },
      {
        key: 'breath', title: 'Letters 5 · With a puff of air',
        items: [
          S('breath', 'ख', 'ख', 'kh', 'ख is k with a puff of air: kh. Not the ch of loch', ex('खाना', 'food; to eat')),
          S('breath', 'घ', 'घ', 'gh', 'घ is g with a breathy puff: gh', ex('घर', 'a house, home')),
          S('breath', 'छ', 'छ', 'chh', 'छ is ch with a puff of air: chh', ex('छह', 'six')),
          S('breath', 'झ', 'झ', 'jh', 'झ is j with a breathy puff: jh', ex('समझना', 'to understand')),
          S('breath', 'थ', 'थ', 'th', 'थ is the soft t with a puff of air: th. Never the th of think', ex('थोड़ा', 'a little')),
          S('breath', 'ध', 'ध', 'dh', 'ध is the soft d with a breathy puff: dh. Never the th of this', ex('धन्यवाद', 'thank you')),
          S('breath', 'फ', 'फ', 'ph', 'फ is p with a puff of air: ph, not f. (Many people say f, and with a dot below, फ़, it is f.)', ex('फल', 'fruit')),
          S('breath', 'भ', 'भ', 'bh', 'भ is b with a breathy puff: bh', ex('भारत', 'India')),
        ],
      },
      {
        key: 'curl', title: 'Letters 6 · Tongue curled back',
        items: [
          S('curl', 'ट', 'ट', 'T', 'ट is t with the tongue tip curled back to the roof of the mouth. The guide writes it T', ex('टमाटर', 'a tomato')),
          S('curl', 'ठ', 'ठ', 'Th', 'ठ is the curled-back T with a puff of air: Th', ex('ठीक', 'fine, all right')),
          S('curl', 'ड', 'ड', 'D', 'ड is d with the tongue tip curled back: D', ex('डर', 'fear')),
          S('curl', 'ढ', 'ढ', 'Dh', 'ढ is the curled-back D with a breathy puff: Dh', ex('ढंग', 'a way, a manner')),
          S('curl', 'ण', 'ण', 'N', 'ण is n with the tongue curled back: N. It is found in words from Sanskrit', ex('गणित', 'maths')),
          S('curl', 'ड़', 'ड़', 'R', 'ड़, with a dot below, is a quick flap of the curled-back tongue, like the tt of an American butter: R', ex('लड़का', 'a boy')),
          S('curl', 'ढ़', 'ढ़', 'Rh', 'ढ़ is the same flap with a breathy puff: Rh', ex('पढ़ना', 'to read, to study')),
        ],
      },
      {
        key: 'dots', title: 'Letters 7 · Dots, and letters that join',
        items: [
          S('dot', 'ज़', 'ज़', 'z', 'ज़, ज with a dot below, is z. It is in words from Persian, Arabic and English', ex('ज़रूर', 'of course')),
          S('dot', 'फ़', 'फ़', 'f', 'फ़, फ with a dot below, is f', ex('फ़ोन', 'a phone')),
          S('dot', 'क़', 'क़', 'q', 'क़ is a k from deep in the throat. Many people say a plain k', ex('क़लम', 'a pen')),
          S('mark', '्', 'हलंत', 'no a', 'The halant ् under a letter takes its a away, so it joins the next letter. Most often a letter simply loses its upright stroke and leans on the next: स्त st, न्य ny', ex('नमस्ते', 'hello')),
          S('join', 'क्ष', 'क्ष', 'ksh', 'क्ष is k and sh joined: ksh', ex('कक्षा', 'a class')),
          S('join', 'त्र', 'त्र', 'tr', 'त्र is t and r joined: tr. An r after a letter is a small slanting stroke at its foot', ex('मित्र', 'a friend')),
          S('join', 'ज्ञ', 'ज्ञ', 'gy', 'ज्ञ is written j and ny, but in Hindi said gy', ex('ज्ञान', 'knowledge')),
          S('join', 'श्र', 'श्र', 'shr', 'श्र is sh and r joined: shr', ex('श्री', 'Mr; honoured')),
          S('join', 'र्', 'र्', 'r', 'An r before another letter is a little hook on top of that letter: कर्म karm, a deed; धर्म dharm, faith', ex('धर्म', 'faith, religion')),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
