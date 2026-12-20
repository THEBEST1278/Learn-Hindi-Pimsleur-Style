// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Hindi, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['नमस्ते! आप ठीक हैं?', 'Hello! Are you well?'], ['मेरा नाम अमित है।', 'My name is Amit.'], ['शुक्रिया, मैं भी ठीक हूँ।', "Thanks, I'm fine too."], ['शुभ रात्रि, माँ।', 'Good night, mum.']),
  S('getting-by', ['मैं हिंदी नहीं {बोलता|बोलती}।', "I don't speak Hindi."], ['क्या आपको समझ आया?', 'Did you understand?'], ['फिर से धीरे बोलिए।', 'Say it again slowly, please.'], ['मुझे नहीं पता यह क्या है।', "I don't know what this is."]),
  S('numbers', ['मैं बीस साल {का|की} हूँ।', "I'm twenty."], ['तीन और चार, सात।', 'Three and four, seven.'], ['सौ और एक।', 'A hundred and one.'], ['कितने? पाँच?', 'How many? Five?']),
  S('money', ['यह दस रुपये का है।', 'This costs ten rupees.'], ['यह बहुत सस्ता है!', "That's very cheap!"], ['क्या मैं नक़द दे {सकता|सकती} हूँ?', 'Can I pay in cash?'], ['मेरे पास कार्ड नहीं है।', "I don't have a card."]),
  S('want-have-can', ['मुझे कॉफ़ी नहीं चाहिए।', "I don't want coffee."], ['क्या आपके पास चाय है?', 'Do you have tea?'], ['मुझे समय चाहिए।', 'I need time.'], ['क्या मैं यहाँ बैठ {सकता|सकती} हूँ?', 'Can I sit here?']),
  S('question-words', ['आपकी माँ कहाँ रहती हैं?', 'Where does your mother live?'], ['वहाँ कौन है?', 'Who is there?'], ['तुम यहाँ क्यों हो?', 'Why are you here?'], ['यह कहाँ से है?', 'Where is this from?']),
  S('cafe', ['दो चाय, कम चीनी।', 'Two teas, with less sugar.'], ['दूध वाली कॉफ़ी।', 'Coffee with milk.'], ['एक कॉफ़ी, पैक कर दीजिए।', 'One coffee, packed to take away.'], ['एक ठंडा पानी दीजिए।', 'A cold water, please.']),
  S('food', ['मुझे दाल पसंद है।', 'I like lentils.'], ['मैं मछली नहीं {खाता|खाती}।', "I don't eat fish."], ['यह रोटी बहुत अच्छी है!', 'This flatbread is very good!'], ['आलू और चावल।', 'Potatoes and rice.']),
  S('market', ['क्या छोटा साइज़ है?', 'Is there a smaller size?'], ['क्या मैं यह देख {सकता|सकती} हूँ?', 'Can I see this?'], ['बाज़ार बंद है।', 'The market is closed.'], ['मैं दो {लूँगा|लूँगी}।', "I'll take two."]),
  S('directions', ['बैंक दाईं तरफ़ है।', 'The bank is on the right.'], ['बाएँ, फिर सीधे।', 'Left, then straight on.'], ['यह बहुत दूर है।', "It's very far."], ['मंदिर पास में है।', 'The temple is nearby.']),
  S('transport', ['मैं बस से जा {रहा|रही} हूँ।', "I'm going by bus."], ['आगरा के दो टिकट।', 'Two tickets to Agra.'], ['ऑटो कहाँ है?', 'Where is the auto-rickshaw?'], ['ट्रेन पाँच बजे है।', 'The train is at five.']),
  S('airport', ['मेरा पासपोर्ट कहाँ है?', 'Where is my passport?'], ['मैं एक हफ़्ते के लिए {आया|आई} हूँ।', "I've come for a week."], ['मेरा सामान यहाँ है।', 'My luggage is here.'], ['मैं लंदन से हूँ, और आप?', "I'm from London, and you?"]),
  S('hotel', ['दो रातों के लिए कमरा।', 'A room for two nights.'], ['मेरी चाबी कहाँ है?', 'Where is my key?'], ['लिफ़्ट काम नहीं कर रही।', "The lift isn't working."], ['नाश्ता आठ बजे है।', 'Breakfast is at eight.']),
  S('about-you', ['मैं दिल्ली में {रहता|रहती} हूँ।', 'I live in Delhi.'], ['क्या आप {>छात्र|छात्रा} हैं?', 'Are you a student?'], ['मैं चालीस साल {का|की} हूँ।', "I'm forty."], ['मैं अंग्रेज़ी सीख {रहा|रही} हूँ।', "I'm learning English."]),
  S('family', ['मेरी एक बहन है।', 'I have a sister.'], ['मेरे पिताजी डॉक्टर हैं।', 'My father is a doctor.'], ['क्या यह आपका बेटा है?', 'Is this your son?'], ['मेरी दादी भारत में रहती हैं।', 'My grandmother lives in India.']),
  S('free-time', ['मुझे संगीत बहुत पसंद है।', 'I like music a lot.'], ['क्या तुम्हें योग पसंद है?', 'Do you like yoga?'], ['चलो, पार्क चलते हैं।', "Come on, let's go to the park."], ['शनिवार को मैं व्यस्त हूँ।', "I'm busy on Saturday."]),
  S('days', ['कल रविवार है।', 'Tomorrow is Sunday.'], ['मैं हर दिन काम {करता|करती} हूँ।', 'I work every day.'], ['आज मंगलवार है।', 'Today is Tuesday.'], ['शुक्रवार को मैं घर पर हूँ।', "On Friday I'm at home."]),
  S('telling-time', ['पाँच बजे हैं।', "It's five o'clock."], ['नौ बजे?', 'At nine?'], ['दस मिनट में।', 'In ten minutes.'], ['दुकान आठ बजे बंद है।', 'The shop is closed at eight.']),
  S('weather', ['आज बहुत ठंड है।', "It's very cold today."], ['कल धूप होगी।', 'Tomorrow it will be sunny.'], ['मुझे बरसात पसंद है।', 'I like the rainy season.'], ['दिल्ली में बहुत गर्मी है।', "It's very hot in Delhi."]),
  S('feelings', ['मैं बहुत बोर हो {रहा|रही} हूँ।', "I'm getting very bored."], ['क्या तुम थक {>गए|गई} हो?', 'Are you tired?'], ['आज मैं ख़ुश नहीं हूँ।', "I'm not happy today."], ['चिंता मत करो, सब ठीक है।', "Don't worry, everything's fine."]),
  S('health', ['मेरे पेट में बहुत दर्द है।', 'My stomach hurts a lot.'], ['डॉक्टर कहाँ है?', 'Where is the doctor?'], ['मुझे अस्पताल जाना है।', 'I have to go to the hospital.'], ['क्या तुम्हें बुख़ार है?', 'Do you have a fever?']),
  S('phone', ['मेरा फ़ोन नंबर लिखो।', 'Write down my phone number.'], ['मैं बाद में मैसेज {भेजूँगा|भेजूँगी}।', "I'll send a message later."], ['तुम्हारी आवाज़ नहीं आ रही।', "I can't hear you."], ['कौन बोल रहा है? अमित?', "Who's speaking? Amit?"]),
  S('city', ['संग्रहालय कहाँ है?', 'Where is the museum?'], ['यह शहर बहुत सुंदर है।', 'This city is very beautiful.'], ['बाज़ार पास में है।', 'The market is nearby.'], ['यहाँ फ़ोटो मत लीजिए।', "Please don't take photos here."]),
  S('faith', ['मैं भगवान में विश्वास {करता|करती} हूँ।', 'I believe in God.'], ['आज बड़ा दिन है!', 'Today is Christmas!'], ['मंदिर बहुत सुंदर है।', 'The temple is very beautiful.'], ['सबके लिए शांति।', 'Peace for everyone.']),
  S('reactions', ['सच में? कमाल है!', 'Really? Amazing!'], ['मुझे नहीं लगता।', "I don't think so."], ['शायद परसों।', 'Maybe the day after tomorrow.'], ['अरे, वाह!', 'Oh, wow!']),
  S('home', ['रसोई कहाँ है?', 'Where is the kitchen?'], ['खाना बहुत अच्छा है।', 'The food is very good.'], ['मेरा घर छोटा है।', 'My house is small.'], ['चाय तैयार है!', 'The tea is ready!']),
  S('problems', ['मेरा बैग खो गया।', 'My bag has got lost.'], ['पुलिस बुलाइए!', 'Call the police!'], ['फ़ोन काम नहीं कर रहा।', "The phone isn't working."], ['यहाँ नेटवर्क नहीं है।', "There's no signal here."]),
  S('opinions', ['मुझे यह पसंद नहीं आया।', "I didn't like it."], ['मेरे ख़याल से यह ग़लत है।', 'In my opinion it is wrong.'], ['तुम सही हो।', "You're right."], ['यह बहुत ज़रूरी है।', "It's very important."]),
  S('work', ['मैं आठ बजे काम शुरू {करता|करती} हूँ।', 'I start work at eight.'], ['आज बहुत काम है।', "There's a lot of work today."], ['मेरी मीटिंग दो बजे है।', 'My meeting is at two.'], ['कल मैं घर से काम {करूँगा|करूँगी}।', "Tomorrow I'll work from home."]),
  S('describing', ['यह कमरा बहुत बड़ा है।', 'This room is very big.'], ['मेरी गाड़ी पुरानी है।', 'My car is old.'], ['पानी बहुत ठंडा है।', 'The water is very cold.'], ['हिंदी आसान है!', 'Hindi is easy!']),
  S('past', ['कल मैं बाज़ार {गया|गई}।', 'Yesterday I went to the market.'], ['मैंने एक किताब पढ़ी।', 'I read a book.'], ['हम दिल्ली में थे।', 'We were in Delhi.'], ['तुमने क्या खाया?', 'What did you eat?']),
  S('future', ['कल मैं घर पर {रहूँगा|रहूँगी}।', "Tomorrow I'll stay at home."], ['मैं तुम्हें फ़ोन {करूँगा|करूँगी}।', "I'll call you."], ['अगले हफ़्ते बारिश होगी।', 'Next week it will rain.'], ['हम शनिवार को मिलेंगे।', 'We will meet on Saturday.']),
  S('doing-now', ['मैं चाय पी {रहा|रही} हूँ।', "I'm drinking tea."], ['बच्चे खेल रहे हैं।', 'The children are playing.'], ['पिताजी सो रहे हैं।', 'Father is sleeping.'], ['मैं फ़िल्म देख {रहा|रही} हूँ।', "I'm watching a film."]),
  S('comparing', ['चाय कॉफ़ी से अच्छी है।', 'Tea is better than coffee.'], ['दिल्ली जयपुर से बड़ी है।', 'Delhi is bigger than Jaipur.'], ['यह सबसे सस्ता है।', 'This is the cheapest.'], ['मुझे यह ज़्यादा पसंद है।', 'I like this one more.']),
  S('connectors', ['मैं थक {गया|गई} हूँ, इसलिए घर जा {रहा|रही} हूँ।', "I'm tired, so I'm going home."], ['अगर बारिश होगी, तो मैं नहीं {आऊँगा|आऊँगी}।', "If it rains, I won't come."], ['चाय या कॉफ़ी, सिर्फ़ एक।', 'Tea or coffee, only one.'], ['मुझे भी भूख लगी है।', "I'm hungry too."]),
  S('story', ['एक दिन, एक लड़का बाज़ार गया।', 'One day, a boy went to the market.'], ['अचानक बारिश हुई।', 'Suddenly it rained.'], ['आख़िर में सब ठीक था।', 'In the end everything was fine.'], ['फिर वह घर गया।', 'Then he went home.']),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
