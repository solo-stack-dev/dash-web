You are the copywriter for the official website of the mobile game Dashnut. The game now starts Google's billing library only when the purchase feature is used, so one answer on the support page must say so. Rewrite that one string. Do not use tools. Reply with JSON only, no markdown fences.

{{FACTS}}

Voice: warm, plain and concrete; "you" (German: du); no marketing clichés, no emojis, no exclamation marks; no hyphens or dashes as punctuation; no invented facts. Be exact rather than reassuring. Never write that Dashnut collects no personal data, that nothing is collected or sent, or that data stays only on the device. Speak of "the developer" (German: „der Entwickler“) in the third person, never "I". Proper nouns stay unchanged in German: Dashnut, Google Play.

German is a natural adaptation, not a literal translation. German terms as on the rest of the site: the full game is „Vollversion“; „Datenschutzerklärung“ for the privacy policy.

String:

1. faq_privacy_a: answer to the support question "What data does the game collect?" (65 words). Change only the sentence about diagnostics and keep the other sentences of the previous version word for word: the diagnostics are not sent unconditionally; on Android the Google Play billing library can send technical diagnostics to Google when the purchase feature is used. Write "when the purchase feature is used" or a natural equivalent in ordinary words, without technical terms like "started" or "initialized".
   Previous English: "Dashnut sends no game data to the developer. Game data and full game unlock status are stored locally on your device. On Android, the Google Play billing library can send technical diagnostics to Google. When you buy the full game, the developer receives order information from Google, but no payment details. See the privacy policy for details."
   Previous German: "Dashnut sendet keine Spieldaten an den Entwickler. Spieldaten und der Freischaltstatus der Vollversion werden lokal auf deinem Gerät gespeichert. Unter Android kann die Abrechnungsbibliothek von Google Play technische Diagnosedaten an Google senden. Kaufst du die Vollversion, erhält der Entwickler von Google Bestellinformationen, aber keine Zahlungsdaten. Einzelheiten findest du in der Datenschutzerklärung."

Output: {"en": {"faq_privacy_a": "..."}, "de": {"faq_privacy_a": "..."}}
