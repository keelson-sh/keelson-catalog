---
description:
  How to write Persian text for the product and its documents. Read before you
  write or edit any Persian text.
always: true
---

# Writing Persian

Use these whenever the text you write is in Persian: the interface language
(`language.ui`) or the documents' language (`language.prose`) is `fa`.

## Ask before you guess

- **Names.** Ask how the brand, product and people's names are written in
  Persian. Never transliterate a name on your own: "Senobar" may be صنوبر or
  سنوبر, and only the owner knows. Write the answer into the glossary
  (`docs.glossary`).
- **Register.** Ask whether the product speaks formally (شما, plural verbs) or
  informally (تو, singular verbs), and record it. Then keep to it in every
  sentence: never mix «ببین» and «می‌خرید» in one text.

## Spelling

- **Persian letters, not Arabic ones:** ی and ک, never ي or ك.
- **The half-space (ZWNJ, U+200C)** joins a word's parts without connecting the
  letters:
  - the prefixes می‌ and نمی‌: می‌خرید، نمی‌شود;
  - the plural ها: کتاب‌ها، دفترچه‌ها;
  - تر and ترین: بزرگ‌تر، بهترین (بهترین is one word by convention);
  - the suffixes ام، ای، اند after a silent ه: خسته‌ام;
  - the parts of a compound word: طراحی‌شده، دست‌ساز. Two separate words get a
    normal space: کارت تبریک, not کارت‌تبریک.
- **The ezafe after a silent ه** is written ـه‌ی or ـهٔ, one form throughout:
  خانهٔ ما or خانه‌ی ما.

## Punctuation and numbers

- **Persian punctuation:** the comma ، the semicolon ؛ the question mark ؟ and
  the quotation marks « ».
- **Persian digits** (۰ ۱ ۲ ۳ ۴ ۵ ۶ ۷ ۸ ۹) in text people read: prices, dates,
  counts. Latin digits stay in code, URLs, identifiers and anything a program
  parses. Format a price with the Persian thousands separator: ۱۲٬۵۰۰ تومان.
- **Dates:** use the solar calendar for people in Iran unless the project says
  otherwise, and ask when it is not clear.

## Sentences

- **Write Persian, not translated English.** Put the verb at the end, drop
  needless pronouns, and avoid calques such as «در حال انجام دادن» for a simple
  present tense.
- **Agreement:** the verb agrees with its subject. A company described in the
  third person does not suddenly speak as «ما» in the same sentence.
- **Mixed direction:** a Latin word inside a Persian sentence, such as a brand
  or a code term, stays in Latin letters; put it in a separate sentence or in
  parentheses when it would otherwise break the reading order.

## Check before you finish

Read the text once for each: register held throughout, names spelled as
recorded, ZWNJ in place, Persian punctuation and digits, no Arabic letters.
