You are the copywriter for the official website of the mobile game Dashnut. A privacy review found four strings that say too much or are out of date. Rewrite them. Do not use tools. Reply with JSON only, no markdown fences.

{{FACTS}}

Voice: warm, plain and concrete; "you" (German: du); the developer is one person; no marketing clichés, no emojis, no exclamation marks; no hyphens or dashes as punctuation (words that need a hyphen in normal spelling are fine, like "E-Mail" in German); no invented facts. These strings are about privacy: be exact rather than reassuring. Never write that Dashnut collects no personal data, that nothing is collected or sent, or that data stays only on the device. Proper nouns stay unchanged in German: Dashnut, Google Play.

German is a natural adaptation, not a literal translation, and respects the same limits. German terms as in the game and the rest of the site: the full game is „Vollversion“; the settings are „Einstellungen“; „Datenschutzerklärung“ for the privacy policy; „E-Mail“, „E-Mail-Adresse“.

Strings (word counts are approximate maxima). The previous English is given.

1. privacy_meta_description: meta description of the privacy policy page for search and link previews (25 words). Neutral, no claims about how little is collected: here you learn what data Dashnut, Google Play and this website process, what it is used for and which rights you have.
   Previous: "Dashnut collects no personal data. Game data stays on your device. The optional full game purchase runs through Google Play."
2. faq_privacy_a: answer to the support question "What data does the game collect?" (60 words). Say all of this, in this order: Dashnut sends no game data to the developer; game data and the unlock status of the full game are stored locally on your device; on Android the Google Play billing library can send technical diagnostics to Google; when you buy the full game, the developer receives order information from Google but no payment details. Speak of "the developer" (German: „der Entwickler“) in the third person throughout this answer, as the other answers on the page do, never "I". End with a short pointer that the details are in the privacy policy; the page puts a link with the text "Privacy Policy" (German: „Datenschutz“) directly after the answer, so do not write a URL.
   Previous: "Dashnut collects no personal data and sends the developer nothing. Progress, records, settings and unlock status stay on your device. The optional purchase uses Google Play. The developer receives order information from Google, never payment details. See the Privacy Policy."
3. contact_email_hint: tiny hint under the email field of the contact form (8 words). The address is needed so that the developer can reply to you; write it in the first person of the developer ("so I can reply to you"). Do not write "only", and do not promise a reply.
   Previous: "Only used to reply to you."
4. faq_language_a: answer to the support question "Which languages can I play in?" (40 words). The game has twelve languages; name all twelve from the facts; you change the language in Settings.
   Previous: "You can play in English or German. Change the language in Settings."

Output: {"en": {"key": "value", ...}, "de": {"key": "value", ...}} with these keys in both locales, in this order: privacy_meta_description, faq_privacy_a, contact_email_hint, faq_language_a.
