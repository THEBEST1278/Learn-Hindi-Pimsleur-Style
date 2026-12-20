# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Hindi:** Hindi as people say it today in everyday situations, with the everyday English
  and Urdu words people really use (*स्टेशन*, *शुक्रिया*), not only the formal Sanskrit ones. With people
  you don't know, the polite *आप*; with friends, *तुम*. Say in the meaning which one a phrase is:
  `(politely)` or `(to a friend)`.
- **Spelling:** ordinary Devanagari, with the nukta where people write it (ज़, फ़, ख़, ग़, क़; ड़, ढ़).
  Write nukta letters as two characters (ज + ़), as `node tools/check_course.js` expects. Use the dot
  (ं) for *n* / *m* before a consonant (*हिंदी*, not *हिन्दी*) and the moon dot (ँ) for a nasal vowel
  where there is room for it (*हूँ*, *कहाँ*). Write numbers as words.
- **A man's and a woman's forms:** where they differ, write both, `{man's form|woman's form}`:
  `मैं हिंदी {बोलता|बोलती} हूँ।` A form that depends on whom the line is said to is `{>…|…}`:
  `तुम कल {>आओगे|आओगी}?`.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A word said
  otherwise than the rules give goes in its `SAID` table (`'जनवरी': 'janvaree'`).
- **Notes:** a note can have Hindi in it, in [square brackets]; the Hindi voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
