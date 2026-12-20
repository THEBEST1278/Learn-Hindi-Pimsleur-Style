// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Hindi builds words from pieces, many of them from Sanskrit, and borrows freely from Persian, Arabic,
// Portuguese and English: धन्य, blessed, and वाद, saying, give धन्यवाद, thank you; डाक, the post, and घर,
// a house, give डाकघर, a post office. Once you know the pieces, many long words come apart.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Hindi or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course.
// The stories are the ones Hindi teachers tell; for some, scholars know an older, more complicated
// history. Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'नमस्ते': { en: 'hello; goodbye', parts: [['नमः', 'namah', 'Sanskrit: a bow'], ['ते', 'te', 'Sanskrit: to you']], note: 'A bow to you, said with the palms together. नमस्कार, the more formal one, is नमः with कार, a doing: making a bow.' },
  'नमस्कार': { en: 'hello (more formal)', parts: [['नमः', 'namah', 'Sanskrit: a bow'], ['कार', null, 'a doing, a making']], note: 'The making of a bow. The same कार is in चमत्कार, a miracle: a making of wonder.' },
  'धन्यवाद': { en: 'thank you', parts: [['धन्य', 'dhanya', 'blessed, fortunate'], ['वाद', null, 'a saying']], note: 'A saying of blessing. शुक्रिया, the everyday thank you, comes from Arabic shukr, thanks.' },
  'शुक्रिया': { en: 'thanks', parts: [['shukr', 'shukr', 'Arabic: thanks, gratitude'], ['-इया', 'iyaa', '(makes a noun)']], note: 'From Arabic through Persian and Urdu. शुक्र है, thank God, is the same word.' },
  'स्वागत': { en: 'welcome', parts: [['सु', 'su', 'Sanskrit: well, good'], ['आगत', 'aagat', 'come, arrived']], note: 'Well come: the very same idea as the English word welcome.' },
  'शुभकामनाएँ': { en: 'good wishes', parts: [['शुभ', null, 'good, auspicious'], ['कामना', null, 'a wish, a desire'], ['-एँ', null, '(more than one)']], note: 'शुभ is in शुभ रात्रि, good night, and शुभ दिन, a lucky day.' },
  'शाकाहारी': { en: 'vegetarian', parts: [['शाक', null, 'vegetables, greens'], ['आहार', null, 'food, a diet'], ['-ई', null, '(one who)']], note: 'One whose food is greens. मांसाहारी, one whose food is meat, is a meat eater.' },
  'संग्रहालय': { en: 'a museum', parts: [['संग्रह', null, 'a collection'], ['आलय', 'aalay', 'a house, a home']], note: 'A house of collections. आलय is in हिमालय, the house of snow, and पुस्तकालय, the house of books, a library.' },
  'गुरुद्वारा': { en: 'a gurdwara, a Sikh temple', parts: [['गुरु', null, 'a teacher, a guru'], ['द्वारा', null, 'a door, a gateway']], note: 'The door of the Guru. द्वार, a door, is a cousin of English door.' },
  'अध्यापक': { en: 'a teacher', parts: [['अधि', 'adhi', 'over, upon'], ['आपक', 'aapak', 'one who makes (you) reach']], note: 'One who makes you study. अध्यापिका is a woman teacher.' },
  'परमेश्वर': { en: 'God, the Supreme Lord', parts: [['परम', null, 'highest, supreme'], ['ईश्वर', null, 'lord, God']], note: 'The highest Lord, the word Hindi Bibles use for God.' },
  'सोमवार': { en: 'Monday', parts: [['सोम', null, 'the moon'], ['वार', null, 'a day']], note: 'Moon-day, like English Monday. Every day of the week ends in वार and is named for a sky body, as in Europe.' },
  'मंगलवार': { en: 'Tuesday', parts: [['मंगल', null, 'Mars'], ['वार', null, 'a day']], note: 'Mars-day, like French mardi.' },
  'बुधवार': { en: 'Wednesday', parts: [['बुध', null, 'Mercury'], ['वार', null, 'a day']], note: 'Mercury-day, like French mercredi.' },
  'गुरुवार': { en: 'Thursday', parts: [['गुरु', null, 'Jupiter (also: a teacher)'], ['वार', null, 'a day']], note: 'Jupiter-day, like French jeudi. Jupiter was the teacher of the gods.' },
  'शुक्रवार': { en: 'Friday', parts: [['शुक्र', null, 'Venus'], ['वार', null, 'a day']], note: 'Venus-day, like French vendredi. This शुक्र is not the Arabic one in शुक्रिया.' },
  'शनिवार': { en: 'Saturday', parts: [['शनि', null, 'Saturn'], ['वार', null, 'a day']], note: 'Saturn-day, like English Saturday.' },
  'रविवार': { en: 'Sunday', parts: [['रवि', null, 'the sun'], ['वार', null, 'a day']], note: 'Sun-day.' },
  'दिवाली': { en: 'Diwali, the festival of lights', parts: [['दीप', null, 'a lamp'], ['आवली', 'aavalee', 'a row']], note: 'From दीपावली, a row of lamps: on Diwali night every house sets lamps along its walls.' },
  'डाकघर': { en: 'a post office', parts: [['डाक', null, 'the post, mail'], ['घर', null, 'a house']], note: 'The post house. घर is in many words: रसोईघर, a kitchen (a cooking house).' },
  'दफ़्तर': { en: 'an office', parts: [['daftar', 'daftar', 'Persian: a register, a ledger']], note: 'Once the book of records, then the room where it was kept. The same word came into English in India as dufter.' },
  'बाज़ार': { en: 'a market', parts: [['baazaar', 'baazaar', 'Persian: a market']], note: 'From Persian, and from there into English as bazaar.' },
  'अस्पताल': { en: 'a hospital', parts: [['hospital', 'hospital', 'English']], note: 'The English word, shaped to Hindi sounds. Many words came this way: स्टेशन, a station; कमरा, a room, came earlier from Portuguese câmara.' },
  'मस्जिद': { en: 'a mosque', parts: [['masjid', 'masjid', 'Arabic: a place of bowing down']], note: 'English mosque comes from the same Arabic word.' },
  'मंदिर': { en: 'a temple', parts: [['मंदिर', null, 'Sanskrit: a house, a dwelling']], note: 'At first any house; now the house of a god.' },
  'पिताजी': { en: 'father (with respect)', parts: [['पिता', null, 'a father'], ['जी', null, '(respect)']], note: 'पिता is a cousin of Latin pater and English father. जी after a name or title shows respect: माताजी, शर्मा जी.' },
  'प्रार्थना': { en: 'a prayer', parts: [['प्र', 'pra', 'forth, before'], ['अर्थना', 'arthanaa', 'asking']], note: 'An asking before (God).' },
  'विश्वास': { en: 'faith, trust', parts: [['वि', 'vi', 'fully'], ['श्वास', null, 'a breath']], note: 'To breathe easy, to rest fully on someone: to trust.' },
  'स्वादिष्ट': { en: 'tasty, delicious', parts: [['स्वाद', null, 'taste'], ['-इष्ट', 'ishT', 'most']], note: 'Most tasty. स्वाद, taste, is a cousin of English sweet.' },
  'शून्य': { en: 'zero', parts: [['शून्य', null, 'Sanskrit: empty, the void']], note: 'Indian mathematicians wrote zero as a sign for empty. Through Arabic sifr it became both English zero and cipher.' },
  'दोपहर': { en: 'noon, the afternoon', parts: [['दो', null, 'two'], ['पहर', 'pahar', 'a watch of three hours']], note: 'The day had four watches, पहर; noon is when the second one ends.' },
  'बिल्कुल': { en: 'absolutely, completely', parts: [['bil', 'bil', 'Arabic: with, in'], ['kull', 'kul', 'Arabic: the whole']], note: 'In the whole: altogether.' },
  'समोसा': { en: 'a samosa', parts: [['sambosa', 'sambosa', 'Persian: a filled pastry']], note: 'It came from Central Asia with traders, and found its potatoes in India.' },
  'ज़रूर': { en: 'of course, surely', parts: [['zaroor', 'zaroor', 'Arabic, through Persian: needed, necessary']], note: 'ज़रूरी, necessary, is the same word.' },
};

// Families: words that share a piece. They are shown in Words › Families, and when a word is tapped.
window.ROOTS = [
  { root: 'वाला', en: 'the one who does or has it', note: 'It changes like an adjective: वाली for a woman, वाले for many.', words: [['चायवाला', null, 'a tea seller'], ['दिल्लीवाला', null, 'someone from Delhi'], ['सब्ज़ीवाला', null, 'a vegetable seller'], ['घरवाले', null, 'family: the house people']] },
  { root: 'वार', en: 'a day of the week', words: [['सोमवार', null, 'Monday: moon-day'], ['मंगलवार', null, 'Tuesday: Mars-day'], ['शुक्रवार', null, 'Friday: Venus-day'], ['रविवार', null, 'Sunday: sun-day']] },
  { root: 'घर', en: 'a house', words: [['घर', null, 'a house, home'], ['डाकघर', null, 'a post office: the post house'], ['रसोईघर', null, 'a kitchen: the cooking house'], ['घरवाली', null, 'a wife: the woman of the house']] },
  { root: 'आलय', en: 'a house, a home (Sanskrit)', words: [['संग्रहालय', null, 'a museum: a house of collections'], ['पुस्तकालय', null, 'a library: a house of books'], ['विद्यालय', null, 'a school: a house of learning'], ['हिमालय', null, 'the Himalaya: the house of snow']] },
  { root: 'ख़ाना', en: 'a house, a room (Persian)', words: [['दवाख़ाना', null, 'a clinic: a medicine house'], ['डाकख़ाना', null, 'a post office: the post house'], ['ग़ुसलख़ाना', null, 'a bathroom: a washing room']] },
  { root: 'शुभ', en: 'good, auspicious', words: [['शुभ रात्रि', null, 'good night'], ['शुभकामनाएँ', null, 'good wishes'], ['शुभ विवाह', null, 'a happy wedding']] },
  { root: 'आहार', en: 'food, a diet', words: [['शाकाहारी', null, 'vegetarian: greens-eating'], ['मांसाहारी', null, 'meat-eating'], ['आहार', null, 'food, a diet']] },
  { root: 'पढ़', en: 'reading, studying', words: [['पढ़ना', null, 'to read, to study'], ['पढ़ाई', null, 'studies'], ['पढ़ाना', null, 'to teach: to make read'], ['पढ़ा-लिखा', null, 'educated: read and written']] },
  { root: 'सीख', en: 'learning', words: [['सीखना', null, 'to learn'], ['सिखाना', null, 'to teach: to make learn'], ['सीख', null, 'a lesson, advice']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
