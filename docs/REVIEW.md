# Checking the Hindi: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in India actually say it this way?** The course teaches everyday spoken Hindi: *आप*
   with strangers, *तुम* with friends, as each phrase's meaning says, and the English and Urdu words
   people really use. If people would say it differently, change it.
2. **The man's and woman's forms** (`{बोलता|बोलती}`) and the forms for the person spoken to
   (`{>कैसे|कैसी}`): both right, and nothing missing where a woman would say it differently.
3. **The pronunciation guide** under each phrase (*धन्यवाद* → *dhanyavaad*). It is made by rules in
   [app/lang.js](../app/lang.js): if a word comes out wrong (usually a silent *a* that is said, or one
   that is dropped), add it to the `SAID` table there.
4. **The English meaning** and the short notes the narrator reads.
5. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **The long-and-short page** in [app/tones.js](../app/tones.js): the chart, the pairs, the sound changes
  and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js): please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `nice-to-meet` | आपसे मिलकर ख़ुशी हुई: or आपसे मिलकर अच्छा लगा? Both? |
| `keep-change` | बाक़ी रख लीजिए: natural to a taxi or auto driver? |
| `think-so` | मुझे लगता है, हाँ: right for "I think so"? Or मुझे ऐसा लगता है? |
| `shoes` | क्या जूते उतार दूँ?: natural as a guest's question? |
| `battery` | मेरे फ़ोन की बैटरी ख़त्म हो गई: or would people just say फ़ोन बंद हो गया? |
| `merry-christmas` | क्रिसमस की शुभकामनाएँ: or मेरी क्रिसमस, as many people say? |
| `god`, `believe` | The faith unit: भगवान, परमेश्वर, प्रभु, अल्लाह, ख़ुदा. Is the note fair to everyone, and is परमेश्वर what Hindi-speaking Christians say? |
| the forms | Where a verb changes for the person spoken to (`{>…|…}`), is anything missing? |
| `vowels` (song) | छोटा, लंबा: a chant written for this course. Natural? |
| `machhli`, `aloo` (songs) | The nursery rhymes: the words as children sing them? There are several versions of आलू-कचालू. |
| `saare-jahan` (song) | Two verses of Iqbal's poem, in Hindi spelling (हिंदोस्ताँ, गुलसिताँ): the words and spelling as schools teach them? |
| `kabir` (song) | Two dohas of Kabir, in his old Hindi: the words as they are usually printed? Are the meanings right? |
| `psalm` | Psalm 23:1–2 from the old Hindi Bible (Hindi O.V.): the wording was written from memory, so please check it against a printed Bible. Is this the version people read, and is it free to quote? If not, use another public-domain wording. |
| the guide | *a* before *h* said *e* (*रहता* → *rehtaa*, *पहले* → *pehle*, but *कहाँ* → *kahaaⁿ*): is that how you would teach it? And *ⁿ* for a nasal vowel, *aa* / *ee* / *oo* for long vowels, capitals for the curled-back sounds? |
| the guide | The silent *a*: any word where the guide drops an *a* that people say, or keeps one they drop? |

## Spellings for the voices

The voices read यह and वह the careful way, *yah* and *vah*. They are given ये and वो, so that they say *yeh* and *voh*, as
people do; the screen keeps the normal spelling. The list is `SAY` in [tools/hi.py](../tools/hi.py).
