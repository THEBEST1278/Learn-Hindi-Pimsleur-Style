# Learn Hindi by Ear

*सुनकर हिंदी सीखिए*

A free, audio-first course in **Hindi** (everyday spoken Hindi, with the polite *aap* for people you
don't know) for English speakers. It works like Pimsleur and Anki combined: **you learn by listening and
speaking, with no reading required at the start**. Hindi is written in Devanagari, so **every phrase comes
with a pronunciation guide in English letters**: *नमस्ते* is *namaste*, *धन्यवाद* *dhanyavaad*. Long
vowels are doubled (*aa*, *ee*, *oo*), capitals mark the sounds made with the tongue curled back (*T*,
*D*, *R*), *h* after a consonant is a puff of air (*kh*, *bh*), and *ⁿ* is a vowel said through the nose
(*maiⁿ*, I).

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Russian by Ear and Learn Polish by Ear: the same method and engine, adapted
for Hindi.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** Devanagari, a group of letters at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Long or short and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the Devanagari by `app/lang.js`, so there is nothing to keep
  in step by hand. It knows the rules a beginner can't see: the silent *a* at the end of a word (*कमरा*
  is *kamraa*, not *kamaraa*; *घर* is *ghar*), the one in the middle (*समझना* *samajhnaa*), the dot that
  is an *n* or *m* before a consonant (*हिंदी* *hindee*, *लंबा* *lambaa*) but a nasal vowel elsewhere
  (*मैं* *maiⁿ*), and *a* before an *h* said *e* (*रहता* *rehtaa*, *पहले* *pehle*). A short table
  (`SAID`) holds the words said otherwise.
- **Long and short vowels** matter: *kam* is less, *kaam* work. **Letters › Long and short** shows
  which syllable is long, pairs one length apart, and the sound changes; **Listen › Long or short** trains
  the ear for it.
- **Letters** ([app/letters.js](app/letters.js)): 53 cards in 7 groups: the vowels, the vowel signs, the
  consonants, the breathy ones, the curled-back ones, and the dots, joins and conjuncts. **Read** shows
  phrases you know by ear in plain Devanagari.
- **Listen › Tricky sounds:** 15 pairs one sound apart: with or without a puff of air (*पल* / *फल*), a
  dental or curled-back *t* or *d* (*दाल* / *डाल*), long or short (*कम* / *काम*), a nasal vowel or not
  (*है* / *हैं*), *ai* or *e* (*सेर* / *सैर*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Hindi → English) and *How do you say…?* (English → Hindi).
- **A man's and a woman's forms.** Hindi verbs change for who speaks: *मैं ठीक हूँ* is the same for
  everyone, but *I speak* is *बोलता हूँ* for a man and *बोलती हूँ* for a woman. The learner picks the
  voice they answer with, Rahul's or Priya's, and learns that voice's forms. Verbs also change for the
  person spoken to (*तुम आओगे?* to a man, *आओगी?* to a woman), and *Listen › To him or to her?* trains
  the ear for it.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word families and stories** (Words › Families): *-वाला*, the one who, in *चायवाला*, a tea seller;
  the days of the week named for the sun, moon and planets, as in Europe.
- **Songs:** a long-and-short vowel chant, the nursery rhymes *मछली जल की रानी है* and *आलू-कचालू*,
  Iqbal's *सारे जहाँ से अच्छा* (1904), two couplets of Kabir, and Psalm 23:1–2 in the Hindi Bible.

### The voices

Microsoft's Hindi neural voices, Madhur (called Rahul here) and Swara (Priya), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 517 phrases, 36 conversations, 144 new sentences for
  listening, 6 songs, 53 letter cards, 15 sound pairs, 34 word stories and 9 word families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Hindi the engine needs: voices, pronunciation guide, vowel length
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          Devanagari, for the Letters tab
app/tones.js            the long-and-short chart, pairs, sound changes and sound pairs
app/drills.js           new sentences for Listen › New sentences
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/hi.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'tea, please', 'एक चाय, प्लीज़।'),
I('speak', 'I speak Hindi', 'मैं हिंदी {बोलता|बोलती} हूँ।'),   // a man's form | a woman's form
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
