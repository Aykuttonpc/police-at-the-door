# Writing a case

Example: `src/cases/elevator.ts`, its Turkish in `src/i18n/tr/common.ts`, the engine in `src/game/engine.ts`, the types in `src/game/types.ts`. Read those first.

## Files per case (id = elevator | wedding | car | office)
- `src/cases/<id>.ts`: `export const <id>: CaseFile`. Same structure as the elevator case; relative imports keep the `.ts` extension. The English in this file is the original text.
- `src/i18n/tr/<id>.ts`: `export const <ID>_TR: Record<string, string>`, English sentence → Turkish. Every sentence the case shows goes here, even one `common.ts` already has; leave `common.ts` alone. `src/i18n/i18n.test.ts` checks that nothing is missing or left over.
- `src/cases/<id>.test.ts`: balance tests built on `outcomes` and `phone` from `play.ts`.
- `src/art/<id>.tsx`: react-native-svg drawings. `Ending({ id })` draws on a 300×168 canvas and returns only a `<G>`, background included. `Arrival({ progress, height })` shows the police getting closer (0→1) as a full `<Svg>` with an `accessibilityLabel`. Words on screen go through `t('…')`. The style is set by `src/ui/Art.tsx` and `src/ui/Building.tsx`.
- `scripts/photos_<id>.py`: uses the helpers in `models.py` and writes `<id>_<photo>.jpg`, plus `<id>_<photo>_tr.jpg` when there is writing in the picture. New colors are added there with `COLORS.update`.

## Text rules (the tests look at these)
- `text:` and `reply:` are plain single-quoted strings, no templates. Apostrophes are always ’. Numbers come in through `{n}`.
- `src/i18n/<lang>.ts` (de, es, fr, id, it, ja, ko, nl, pl, pt, ru, zh): one dictionary per language for the whole game, translated from the English. Names, places, events and dollars stay as they are; the Turkish adaptation is never the source. A new or changed sentence goes into all of them, and the same test checks it.
- Times are written `Mon 09:12`, `Yesterday 13:20`, `Sep 14`, `18:32`, voice lengths `0:14`. The game formats them for each language, so they are not in the dictionary.
- Bank evidence ids start with `bank`, a sent favor is `fav_<thread>`, and both have an `evidence` entry.
- The detective is always Sloane (Selma in Turkish). Tired, sharp, dry.

## Size
7 threads with about 38 messages, 6 photos, 6 notes, 4 voice messages, 7–8 bank rows, 4 favors, 12 questions, 8 endings, 3 live texts.
Some things look guilty but help you, and some leave a visible gap when they are deleted. Behind the player’s own guilt there is a second person’s bigger one; exposing it is a hard ending.

### Live texts (`live`)
- Three per case, in order of arrival. Ids start with `new_`, the replies are `new_<name>_a` and `new_<name>_b`, and all three have an `evidence` entry.
- The sender already has a thread. The player has 12 seconds: two short sentences at most, one-line replies.
- Every reply has at least one `reads` line: when the detective hears that option to that question, she reads the reply back. If it helps the player, `delta` is negative and `good: true`. Both replies look innocent; one supports a story, the other breaks a different one.
- The text may never arrive, so no question or option depends on it.
- `live.test.ts` replays the balance with every text and reply. Add the new case to its list.

## Balance (every path of answers is walked)
- Deleting nothing never gets away with a lie; only the hard “real culprit” ending stays open, under 6%. Confessing always works.
- Deleting everything gets away under 5% of the time, whichever favor is asked.
- Deleting the right evidence gets away 10–80% of the time; at least six different right phones are tried.
- Every ending can be reached. A favor that was sent and not deleted counts against the player.
- The arrest ending has `bad: true` and comes last.

## America first
The main market is the US. Events, places, customs, money and jokes are built for an American player, and most of the work goes into the English. The Turkish is the same story adapted for a Turkish player, not a translation. No plot point rests on a detail only one of the two would understand. Photos and drawings look American.

## Tone
Short sentences, dry humor, concrete details. Nobody knows they are being funny. No swearing, violence, sex, politics, religion, or real brands and people. Numbers and events have to add up in both languages.
