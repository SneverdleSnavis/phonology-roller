# Phonology Challenge: card expansion plan

As of 2026-11-08 (Phases 1 to 7 built; Phase 8, motion and sound, has sessions 1 to 5 of 6 done, with session 6 parked; Phase 9, the phonology build phase, has all 6 sessions done). Editable copy: [Claude Doc](https://claude.ai/artifact/6R1fk5PSq4ZNwtJ4TxJ9CR). This file is the repo snapshot of that doc; if they differ, ask which one is current.

## Where things stand

- **Built:** the roller in `phonology-challenge.html`, with all 57 hand-made cards (now 60 after the Phase 1 split), the parser (`[dN]`, `A+[dN]`, `[dN*K]`, lists, coin flips, `(If x: …)`), dice physics, the deck, and account or browser saving.
- **Phase 4, done:** 12 phoneme mandate cards, the `[ipa:…]` pool syntax (feature terms joined with `+`), the bundled PHOIBLE 2.0 table (871 segments), a dealt hand of up to 20, and the phoneme name on the card. Since Phase 3, hands are dealt only from phonemes that fit the profile, and a kept phoneme writes its features back (see "Phase 3 as built").
- **Phase 1, done:** the fixes table is applied to the card list (the Include special feature tags followed in Phase 2). Rows take an optional last column of `key=value` tags; only `family=` is read so far. The 3 consonant count cards and the 3 vowel count cards are families: keeping one sets the others aside (a count shows under the pile), and they return when it leaves the deck. Saved piles, decks and cards in play from the old list carry over.
- **Phase 7, done:** curse and power-up cards, built as decided. Settled 2026-11-04: Phase 6 modifiers merge into power-ups (tokens you spend when you choose), curses never make the language easier, cursed cards stay cursed, the names stay, power-ups and curses come in several copies (fewer for stronger ones), the game layer is a setting, curses stack, you hold at most 3 tokens, the curse counter counts kept cards, and discarding a curse costs a Discard token. See "Curses and power-ups" for the decisions and "Phase 7 as built" for what was built and the small details the user still has to confirm.
- **Phase 2, done:** `@name` rows define named lists, and cards use them as `[@name]`. The built-in cards now use `@place`, `@manner`, `@vheight`, `@vback`, `@special` and `@vfeature`, with no change to any card's wording or dice. Options can carry a `{type}` mark; `@special` uses it for the Include special fix. The parser reads and checks `needs`, `effect` (one of the six values below) and `counts`, but only `family` changes play. `needs` and `counts` take any value until Phase 3 settles their vocabulary. The Edit cards preview lists each named list (options, types, how many cards use it) and each card's tags, with unknown tags, effects, lists and types flagged. Kept cards now store `entry.rolled` (each roll's value, list and type) for the profile to read; cards kept before this only have their text.
- **Phase 3, done:** every built-in card that writes to the language now carries `effect`, `counts`, `feature` or `needs` tags. The profile is rebuilt from the deck on every change and shown in a panel beside the deck. Clashing options are struck through and the die shrinks to what's left, a slot with one value left is set without a roll (with the reason on the card), and the pile sets aside cards whose family is taken, whose `needs` is missing, or that have no roll that fits. The set-aside list, with a reason for each card, is in the profile panel. Details and the interpretations behind the checks are in "Phase 3 as built".
- **Phase 5, done:** 21 new cards (93 in all): two gap cards, templates for syllable size, codas and hiatus, four tone cards, rule-interaction and morphology cards, and cards for each coverage gap. Extrametricality now waits for a foot-based stress system. The new card wording is a first draft for the user to reword. Details and the new interpretations are in "Phase 5 as built".
- **Phase 6, done:** 3 modifier cards (96 in all): Re-roll, Flip and Free pick, marked with a new `modifier=` tag. Re-roll and Flip change a kept card, checked against the deck without it, and save over the old entry with a note of what it said before. Free pick gives a token for choosing the next option yourself. Consonant harmony now has a `[do/don't]`. Details and the interpretations behind them are in "Phase 6 as built".
- **Phase 8, in progress:** motion and sound. The user chose arcade-style effects, a full sound set on by default, big curse moments, and flourishes for rare outcomes, the top face and deck milestones. Sessions 1 to 5 of 6 are done and on the [preview page](https://claude.ai/artifact/QcHr6yG52pxqmynRCPPMHv). See "Motion and sound".
- **Phase 9, done:** the phonology build phase, where the player builds the phoneme chart their cards describe. Session 1, the chart logic with no interface yet, is done. It found decks with no possible chart. The pile now crosses out numbers the table can't reach, and Finish anyway will cover the rest. The definition of a symmetrical set still needs the user's check. See "Session 1 as built" under "Phonology build phase (Phase 9)". Session 2, the screen, is done: at 12 cards the tray offers Build or Draw one more, and building locks the deck and opens the three-column screen. See "Session 2 as built". Session 3, adding sounds, is done: the IPA chart, search, tap or drag to add, removing a sound, and dimmed sounds with reasons. See "Session 3 as built". Session 4, the hand, is done: the cards overlap and show their status live, with the reason, and the profile shows how many sounds on the chart count toward each line. It's the first full playable loop, though Finish waits for session 6. See "Session 4 as built". Session 5, combining, is done: drag a row or column heading onto another to combine them, or tap it for a menu that combines, splits or takes a line out, and each chart shows its open cells. See "Session 5 as built". Session 6, finishing, is done: Finish when every card the chart can settle is settled, or Finish anyway with a list of what isn't, then the finished chart and a summary to copy, sounds and effects for the build, and tabs on a phone. See "Session 6 as built".
- **Next step:** Phase 9 is built and on the preview page. Ask the user what comes next: playing the preview and fixing what they find, going live (Phase 8 session 6), or the items under "Parked for later". The small choices in each "as built" note are still for the user to confirm.

## Summary

The roller gets a **language profile**: a running record of what your kept cards have committed the language to. The profile does three jobs. It removes impossible cards from the pile, it crosses out options that would contradict earlier cards, and it makes phoneme cards possible.

Around that core, the plan adds six new card types, fills coverage gaps in the current 57 cards, and fixes cards whose wording or dice don't work. Work is split into nine phases, and the first one needs no profile at all.

## Decisions made

**Clashing options are crossed out, and the die rolls only what's left.** Before a roll, every option that contradicts the profile is struck through on the option strip. The remaining options are renumbered, and the tray offers a die with that many sides. For example, a d12 place roll with 3 places ruled out becomes a d9 over the 9 places still open.

- **Number rolls** shrink the same way. If the inventory budget leaves room for only 6 more rare phonemes, a d10 rolls as a d6.
- **Coin flips** with one side crossed out are decided without a flip. The card shows the forced result and why.
- **A slot with nothing left** can't happen in play, because the pile filter (below) sets such cards aside before they can be drawn.

**Clashes filter the pile.** After every keep, the tool re-checks each card in the pile. A card leaves the pile when no outcome of it fits the profile, when a card from its family is already in the deck, or when its prerequisite is missing. Set-aside cards stay visible in a small "set aside" list with the reason for each, and they return automatically if you remove the card that blocked them.

## The language profile

The profile is rebuilt from the deck every time the deck changes, so removing a kept card also removes the facts it added. Each card writes to one or more areas:

| Area | What it records | Written by (examples) |
| --- | --- | --- |
| Inventory size | Consonant and vowel count ranges, diphthong count, open cells | Consonant Count Small/Medium/Large, Vowel Count, Diphthong Count, Open cells |
| Places | Included, excluded, neutralized, symmetrical; minor and major place totals | Include place, Place neutralization, Place limitations, Total minor/major places |
| Manners | Included, excluded, neutralized, symmetrical | Include manner, Manner neutralization, Manner limitations |
| Special series | Airstream (ejective, implosive, click), laryngeal (aspirated, breathy), secondary articulation, prenasalization | Include special, Special limitations |
| Vowel space | Heights, backness and rounding included or excluded | Include vowel position, Vowel position limitation and symmetry |
| Vowel features | Nasality, phonation, length, tone | Include vowel feature, Total vowel features |
| Prosody | Quantity yes or no, tone yes or no, stress system, foot type and direction, pitch accent | Quantity distinction, Pitch accent, Foot type, Quantity sensitivity |
| Syllables | Moras per syllable, structure limits | Mora per syllable, Syllable/Foot/Word limitations |
| Mandated phonemes | Each phoneme with its full feature set | New phoneme cards |
| Phoneme budget | How many phonemes are already spoken for by frequency band | Common, Uncommon and Rare phonemes cards |

Four kinds of clash are checked against these areas:

1. **Contradiction.** One card includes something another excludes. Example: "Don't include velar" against "neutralization of velar".
2. **Budget.** Required phonemes exceed the inventory size. Example: 15 rare plus 20 common phonemes in a 5+d15 consonant inventory.
3. **Dependency.** A card needs something that isn't there. Example: tone sandhi without tone, or quantity sensitivity after "Don't include any sort of quantity distinction".
4. **Family.** Only one card per family. Example: one consonant count card per set.

```mermaid
flowchart LR
  draw[Draw a card] --> cross[Cross out options that clash]
  cross --> roll[Roll a die sized to what is left]
  roll --> keep[Keep the card]
  keep --> rebuild[Rebuild the profile from the deck]
  rebuild --> recheck[Re-check every card in the pile]
  recheck -- the rest stay in the pile --> draw
  recheck -- "no valid outcome, family taken, or prerequisite missing" --> aside[Set aside impossible cards]
```

The profile is checked twice: once on the whole pile after each keep, and again on each slot just before its roll.

## Phoneme mandate cards

These cards require specific phonemes, such as "Include a rare phoneme" or "Include a co-articulated stop". Each phoneme is classified by **articulatory features**, the same terms the IPA chart and your current cards use. Acoustic classes like strident or grave wouldn't line up with what the cards say.

**Features per phoneme**

- Consonants: place, manner, voicing and phonation, airstream (pulmonic, ejective, implosive, click), secondary articulation, laterality, sibilance, length. Co-articulated stops such as k͡p and ŋ͡m carry two places.
- Vowels: height, backness, rounding, nasality, phonation, length.

**Data source.** [PHOIBLE](https://phoible.org) 2.0 lists segments from 3,020 inventories covering 2,185 languages. Its frequency bands match your existing thresholds: 6% or more is common, 1% or less is rare, and everything in between is uncommon (so the 14 segments between 5% and 6% count as uncommon, though the Uncommon phonemes card says "5% or less"). Frequency is the share of languages (distinct Glottocodes) that have a segment.

As built: the page ships only symbols and language counts (about 5 KB). Features come from reading the IPA symbol itself (`describePhoneme`), so the terms match the IPA chart and your cards. `scripts/build-phonemes.js` regenerates the table from the PHOIBLE CSV. It drops tones, diphthongs, merged `a|b` segments and anything found in fewer than 3 languages, which leaves 871 segments (93 common, 200 uncommon, 578 rare). PHOIBLE data is licensed **CC BY 4.0** (not CC BY-SA), and the page credits it under the deck.

**How a phoneme roll works**

1. The card names a pool, for example `[ipa:rare]` or `[ipa:coarticulated]`.
2. The tool filters the pool against the profile. A phoneme drops out if its place, manner, series or vowel position is excluded, or if the inventory budget is full.
3. Pools are often larger than any die, so the tool deals a hand of up to 20 candidates from the filtered pool onto the strip. Clashing candidates never make the hand.
4. You roll a die sized to the hand. The phoneme lands on the card.
5. Keeping the card writes the phoneme's features into the profile. A mandated /ʈ/ adds retroflex to included places and plosive to included manners, and counts toward the consonant total and the rare-phoneme count.

## New card types

Six types join the current constraint cards and the phoneme cards above.

| Type | What it does | Example | Needs the profile |
| --- | --- | --- | --- |
| Family | Groups cards so only one per family can be in a set | Consonant Count Small, Medium and Large | No |
| Prerequisite | Stays out of the pile until something it depends on is in the deck | Tone sandhi needs tone; extrametricality needs a foot-based stress system | Yes |
| Gap | Leaves one expected cell of the inventory empty | "Leave out the [voiced/voiceless] [place] [manner]", like a language with no /p/ | Yes |
| Template | Sets a concrete structure instead of a count | "Maximum syllable: C(d3)VC(d3)"; "Resolve hiatus by [deletion/epenthesis/glide formation/coalescence]" | Partly |
| Rule interaction | Asks for a specific relationship between rules | "Include a [feeding/bleeding/counterfeeding/counterbleeding] interaction"; "Include a chain shift" | No |
| Modifier | Changes other cards instead of the language | "Re-roll one die on a kept card"; "Flip a do/don't"; "Your next pick is your choice" | Yes, to re-check after the change |

## Curses and power-ups

A game layer on top of the roller. Both kinds are shuffled into the pile and drawn like any other card, but they change how you play rather than the language. The names stay as they are: curse and power-up.

### Decided (2026-11-04)

- **A power-up is a modifier you hold.** Phase 6's modifier cards merge into power-ups. Drawing any power-up card gives a token, and you spend it when you choose. Free pick already works this way; Re-roll and Flip change to work this way too. Spending Re-roll or Flip starts Phase 6's change flow (pick a card, then a die) from the token instead of from a draw.
- **One Re-roll token covers both uses.** It re-rolls one die on the card in play or on a kept card. There is no separate Re-roll power-up.
- **Curses never make the language easier.** A curse pushes toward a bigger or more marked language. So Multiplier skips ceiling (`effect=at-most`) cards, where a bigger number would loosen the limit.
- **Cursed cards stay cursed.** A card kept under a curse keeps its cursed wording and values for good, and its entry notes the curse ("cursed by Exact count"). Re-rolling or flipping it later works on the cursed card, not the plain one. Cleanse ends an active curse but doesn't undo kept cards.
- **Several copies of each power-up and curse card.** The stronger the power-up, or the harsher the curse, the fewer copies in the pile.
- **Game layer is a setting.** Off: no curse cards, no Discard or Cleanse cards, free discards, no token cap. Re-roll, Flip and Free pick still come up as tokens.
- **Stacking.** Different curses stack. Drawing a curse that's already active resets its counter instead of doubling it.
- **Token cap of 3** (in all), since paid discards encourage hoarding.
- **The curse counter counts kept cards, not draws,** so discarding doesn't run a curse down.
- **Curses can't be discarded for free.** Discarding one costs a Discard token; Cleanse is the proper answer.

### Copies

Copies come from a `copies=N` tag on the card row rather than repeated rows, so the Edit cards table stays one row per card and the numbers can be tuned there. In the pile each copy gets its own id (`c93-re-roll#2`), and a used copy stays out of the pile until the next reshuffle, as modifiers do now.

| Power-up | What the token does | Strength | Copies |
| --- | --- | --- | --- |
| Discard | Discard the card in play | Avoids one card, changes nothing | 4 |
| Free pick | Choose the next list, coin or phoneme pick instead of rolling | Picks one option | 3 |
| Re-roll | Re-roll one die, on the card in play or a kept card | One die, still random | 2 |
| Cleanse | End one active curse | Removes a curse's remaining draws | 2 |
| Flip | Turn a kept card's do into don't, or back | Reverses a whole card, no luck involved | 1 |

The power-up counts are confirmed. The curse counts below are a starting point (the user asked for several copies but gave no numbers); tune them with `copies=`.

### Curses

| Curse | Effect | Notes | Copies |
| --- | --- | --- | --- |
| Exact count | Ceiling cards become exact counts: "Allow at most 3 velar consonants" becomes "Include exactly 3 velar consonants" | Mildest, since only 7 of the 93 language cards are ceilings. A d12-kept-cards curse would often do nothing, so it lasts for the next 2 ceiling cards instead. 6 of the 7 say "at most"; Maximum syllable ("Cap the onset at…") needs its own cursed wording. | 3 |
| Long odds | Rarer outcomes come up more often | Clear for phoneme hands (deal from the rare band first). Lists like places and manners have no frequencies yet; they could be worked out from the bundled PHOIBLE table, or the curse could cover phoneme cards only. | 2 |
| Multiplier | Number rolls get a multiplier, such as ×[d3] | Harshest. Raises the slot's existing `mult` (the `[d4*2]` syntax). Skips ceiling cards. | 2 |

With game layer on, the pile has 93 language cards, 12 power-up cards and 7 curse cards: 112 in all, so about 1 draw in 9 is a power-up and 1 in 16 a curse. With it off, 93 language cards and 6 power-up cards (Free pick, Re-roll, Flip).

Cursed results still pass the clash checks, so an exact count can't go over the inventory budget. While a curse is active, the pile filter judges cards as cursed: a card that fits as a ceiling but not as an exact count is set aside with the curse as the reason, and comes back when the curse ends.

### Small details for the build session

These weren't settled. Each was given a default in the build; see "Phase 7 as built".

- What happens when you draw a power-up while holding 3 tokens: suggested, you choose one token to give up (which may be the new one).
- Exact count lasting "the next 2 ceiling cards" rather than [d12] kept cards.
- Whether Long odds covers lists too (frequencies from PHOIBLE) or only phoneme hands.
- How the curse counter and tokens are saved: game state like the pile (`localStorage` keys, or prefs in `db`), not part of the profile.

### More ideas (not decided)

- Curse "Always do": coins land on do without a flip.
- Curse "Heavy dice": number rolls take the higher of two.
- Power-up "Peek": look at the top 3 cards of the pile and play one.
- Power-up "Nudge": move a number roll up or down by 1.

## Motion and sound

Phase 8 makes the game feel punchy: arcade-style effects, a full sound set, and bigger moments for curses, tokens and rare rolls, without making a card slower to play. The user chose this on 2026-11-04.

### Decided (2026-11-04)

- **Arcade, juicy.** Impacts, particle bursts, screen shake on big moments and big floating text. Chosen over a weighty tabletop style and over subtle polish.
- **A full sound set, on by default.** Every moment below gets a synthesized sound. Browsers allow sound only after the first tap or key press, so the first sound comes then. The Sound button still turns it off.
- **Curses are a big moment.** Taking one shakes the page, sends a red pulse out from the card and slams in "CURSED". The tray stays tinted red while any curse is active, and a cursed card flickers red as it turns over.
- **Flourishes for rare outcomes, the top face and deck milestones.** Not for big numbers in general, since a bigger number isn't better in this game.
- **Faster, not slower.** Effects play on an overlay and never hold up input. The 0.65s pause between a die landing and its value flying to the card goes.
- **Keep confetti scales.** A small burst on an ordinary keep and full confetti at a milestone, so 90-plus keeps don't wear it thin.
- **An Effects setting** in the header next to Sound. Off: no shake, particles or floating text; cards and dice still move. A device set to reduce motion turns those off too.
- **Still one file.** Sounds are synthesized with Web Audio and particles are drawn on one canvas, with no audio or image files.
- **Preview first.** The build is published to a separate preview page, and replaces the live page only after the user has played it.

### Moment by moment

| Moment | What you see | Sound |
| --- | --- | --- |
| Draw | The top card lifts off the pile, then snaps into place with a slight bounce. A cursed card flickers red as it turns over. | Swish |
| Die in flight | Hard wall hits shake the tray and throw sparks from the edge. The die squashes on impact, and its shadow grows with its speed. | Clack per hit, as now |
| Die lands | A spark burst in the card's suit colour; the result pops out of the die big, then settles. | Thunk |
| Value to card | No pause. The chip leaves a trail and stamps into its blank with a small burst. | Tick |
| Card complete | The card pulses once and the Keep button wiggles. | Soft chord |
| Keep | The card arcs into its real spot in the deck, which thumps and throws confetti. Profile chips that changed light up one by one. | Thunk and sparkle |
| Discard | The card is flung off the board. With the game layer on, a Discard token visibly breaks. | Whoosh |
| Token gained | A coin flies from the card into the Power-ups panel and "+1 Re-roll" floats up. At the cap, the held tokens rattle. | Chime |
| Token spent | The token flies to what it acts on: the die for Re-roll, the kept card for Flip, the curse for Cleanse. | Falling chime |
| Curse taken | The page shakes, a red pulse spreads from the card, "CURSED" slams in, and the badge drops into place. | Low tone |
| Curse active | The tray stays faintly tinted red. | None |
| Curse ends | The badge cracks and fades. Cleanse adds a bright sweep across it. | Crack; a bright rise for Cleanse |
| Rare outcome | A gold "rare · 3% of languages" flare. | Shimmer |
| Top face | A "max!" flare on the die. | Ding |
| Milestone | Full confetti and a banner at 5, 10 and 20 kept cards. | Fanfare |
| Crossed-out options | The strike draws across each option, and the die counts down (d12 to d9) before you roll. | Ticks as it counts |

### Small details for the build session

These weren't settled; each has a default the user can change.

- *Rare* means under 10% of languages in PHOIBLE: a phoneme's own frequency, or a list option's from `optionFreq` (the one Long odds uses). Options with no frequency ("dorsal", "tone") never flare.
- *Top face* is for number dice only, since a list's order means nothing. It's the highest face of the die actually rolled, so on a shrunk die it's the highest number still open.
- *Milestones* play when the deck reaches 5, 10 or 20 cards.
- *Settings:* Effects is saved in the browser as `pc.fx`, like `pc.sound`. Sound defaults to on, so anyone who never touched the Sound button hears it; anyone who turned it off keeps it off.
- The pile's card back shows a ghost of the circle on the card under it. Fix it in this phase.

### Sessions

Phase 8 is built over six sessions, in this order. Each one leaves the game working and adds something new to play on the preview page.

Preview page: https://claude.ai/artifact/QcHr6yG52pxqmynRCPPMHv

| Session | What it builds | Main code | Status |
| --- | --- | --- | --- |
| 1. Foundations | Overlay canvas, shake, floating text, the Effects setting, reduced-motion handling and the sound engine. Sounds wired to the moments that already exist. First preview publish. | New effects section after the Dice marker, `clack`, wiring | Done |
| 2. Dice and values | Impacts, the landing burst and number pop, the cut pause, the trail and stamp, the strike and die countdown. | `Die`, `onSlotResult`, `choose`, `fly`, `liveSlot` | Done |
| 3. Cards | The draw lift and snap, the complete pulse, keeping into the real deck slot with confetti, the discard fling, profile chips lighting up, and the pile fix. | `renderCurrent`, `keep`, `discard`, `renderDeck`, `renderProfile`, `renderPile` | Done |
| 4. Game layer | Tokens flying in and out, the cap rattle, the Discard token breaking, curses (taken, the active tint, the cursed flicker, ending) and Cleanse. | `takeToken`, `useToken`, `rerollInPlay`, `cleanse`, `takeCurse`, `tickCurses`, `renderTokens` | Done |
| 5. Highlights | Rare outcomes, the top face and milestones, with their sounds. | `onSlotResult`, `keep`, `optionFreq` | Done |
| 6. Feedback and go live | The user's fixes from playing the preview, then the live page is replaced once they're happy. | Whatever the feedback touches | Not started |

**Every session**

- Start by reading this section and the decisions above. Start from any feedback the user has given on the preview.
- Finish by running `node scripts/check-cards.js`, which should report the same as before, since the effects sit after the Dice marker. Then do one headless Playwright run with effects on, effects off and reduced motion, watching for page errors.
- Then commit, republish the same preview page, and mark the session's status here and in the other copy of the plan.
- A headless run only catches errors. The user judges the look and sound on the preview page.

**Session 1**

- The sound engine replaces `clack`, and `pc.sound` now defaults to on.
- Today `RM` is the only motion check. This session adds a second one: Effects off or reduced motion stops the extras, while cards and dice still move unless reduced motion is on.
- Wire each sound here so there is something to hear straight away. Only the crossed-out ticks (session 2) and the highlight sounds (session 5) wait.
- Publish without `url` to make the preview page, with capabilities `{db: {}, user: {}}`, and write its link in this section. Never publish to the live page before session 6.
- The preview has its own storage, so it starts with an empty deck and can't touch the user's real one.
- As built: `sfx(name, arg)` plays a sound and `fxOn()` is the new check. `fxBurst`, `fxShake`, `fxFloat` and `fxClear` are ready for sessions 2 to 5; so far only turning Effects on uses them, as a demonstration. The user can change these small choices: Cleanse plays its crack and bright rise without the falling chime, a paid discard plays only the whoosh, leaving a power-up at the cap plays the whoosh, and a card with nothing to roll plays no chord.

**Session 2**

- Cutting the 0.65s pause isn't enough to stop effects holding up input. `state.busy` also stays on during the 0.56s value flight. Fill the value in at once and make the flying chip visual only. `choose` has the same problem, with its own 0.25s pause.
- Rolls that get thrown again (above the list length, or the first roll of Long odds) still get a landing burst, but they don't fill anything in.
- As built: `fillSlot` puts the value on the card and moves play on at once, and `state.busy` no longer stays on during a value's flight. The blank keeps its value hidden (`c.incoming`, not saved) until the chip lands, and the complete glow and chord wait for the last chip. A die that just landed fades over the next one (`Die.retire`) so its result can finish popping. The prompt no longer pauses on the result, so a small line above it says what the last roll came to (`promptSaid`). Sparks and the tray jolt start at a wall hit of 1100 px per second (`WALL_HARD`). The user can change these small choices: squash, shadow, the chip, the strikes and the countdown count as cards and dice moving, so they stay with Effects off and only reduced motion stops them; the chip's flight went from 0.56s to 0.4s; the countdown shows at most 8 steps, so a big drop skips numbers; the strikes and countdown play once per die size on a card, not after a reload or on Roll instead.

**Session 3**

- `keep` adds the entry only after its animation, and aims at the top of the deck. To land in the real slot, add the entry first, keep it hidden, measure its spot, fly there, then reveal it. New entries are always last in the deck.
- Release `state.busy` at the start of the flight in `keep` and `discard`, as in session 2.
- `renderDeck` and `renderProfile` rebuild from scratch, so lighting up changed chips needs a comparison of the profile before and after.
- Check the flight at phone width, where the deck slot can be off screen.
- Drawing shouldn't take longer than it does now: the flip is 0.9s, and the first die and the strip wait for it.
- As built: `keep` and `discard` change the state at once and never set `state.busy`, so you can draw again while a card is in the air. A copy of the card (`cardGhost`) does the moving. A kept entry goes into the deck straight away, hidden by `landing`, and `flyToDeck` re-measures its slot every frame, so scrolling can't make it miss. `landed` reveals it with the thump, confetti and sound, then `lightChips` lights what changed by comparing the profile's chip and row text before and after. `cardComplete` does the pulse, wiggle and chord. The pile's ghost came from dimming each stacked layer, so the pile now dims as a whole. The user can change these small choices: the slot is often off screen (at 1280 by 900 the first row of the deck is just below the fold, and on a phone it's far below), so the card fades out at the screen edge and the confetti rises from there, without scrolling the page; the card shrinks to fit the slot's height; the fling goes left or right at random; total rows like "consonants" light up along with chips; changed chips still light up with Effects off or reduced motion, without moving under reduced motion; a Re-roll or Flip token saving a change doesn't light chips.

**Session 4**

- The tray tint comes from `state.curses`, so it is back after a reload. "CURSED" and the coin effects play only on the action itself, never when saved state loads.
- `renderTokens` rebuilds the row, so measure a token's position before it re-renders.
- Session 3 flings the discarded card. This session adds the token breaking.
- As built: `coinTo` flies a spent token's coin to its target and `tokenArrives` flies a gained one into the row, where it stays hidden (`arriving`) until it lands, so the "+1" and chime come at the landing. `breakPiece` splits a copy of a token or badge (`pieceCopy`) along a jagged line. `curseMoment` does the shake, pulse (`fxPulse`), "CURSED" slam and badge drop (`dropBadge`). `cleanseBadge` holds the ended curse's place in the row (`cleansing`) until the coin reaches it, because the "End which curse?" row closes and moves the badges. `renderTokens` sets the tray's tint from `state.curses`, so it's back after a reload. The user can change these small choices: coins, breaking and the badge drop count as pieces moving, so they stay with Effects off and only reduced motion stops them, while the shake, pulse, big text, rattle, flicker and sweep stop with Effects off too; Free pick's coin goes to the option you chose; Re-roll on a kept card sends its coin to the die, or to the kept card if nothing is left to roll; a token given up at the cap breaks like a Discard token; leaving a power-up at the cap flings the card; a taken power-up or curse card fades out, turning red for a curse, instead of vanishing; the rattle plays when you draw a power-up at the cap or try to take one there, with its own clicking sound, which the table didn't list; Cleanse's sound waits for the coin to land; the flicker is three flashes and only on cards changed by a curse, not on curse cards; turning the game layer off ends curses and drops tokens with no effects; a paid discard still plays only the whoosh.

**Session 5**

- Flares only for values that were rolled. A Free pick or a value set without a roll doesn't flare. The user can change this default.
- On a shrunk die, the top face is the highest of `slot.faces`.
- Milestones play only when keeping a card brings the deck to 5, 10 or 20, never on load or sync. Falling below a milestone and reaching it again plays it again. The user can change this default too.
- Rare needs a phoneme's own frequency as well as `optionFreq`.
- As built: `onSlotResult` checks the value going on the card, so a roll that gets thrown again (above the list length, or the first of Long odds) never flares. `rarePct` reads a phoneme's own frequency or `optionFreq`, and `rareFlare` and `topFaceFlare` play at the die. `keep` works out the milestone after adding the entry, and `landed` plays it with `milestoneMoment` when the card comes down. The flares and the banner are pills in a new fixed gold (`--gold`, `--gold-ink`) because `--suit-5` is a dull ochre in the light theme and hard to read on the tray. The user can change these small choices: rare shows at the die rather than on the option, as the chip leaves from the option; with Long odds the rare flare goes by the value kept, even if the die shows the other roll; the top face flares on any number die, so a d2 does it half the time; a milestone plays the fanfare in place of the keep sparkle; the banner says "5 cards kept"; shimmer, ding and fanfare still play with Effects off, so the line above the prompt adds "Rare: 2.9% of languages" and the toast adds "That's 5 cards in your deck", and both show with Effects on too; a Re-roll token's roll can flare like any other.

**Session 6**

- This session waits until the user has played the preview. Follow "The app" in `CLAUDE.md` to read and republish the live page.
- Publishing replaces the code only. The user's deck, kept in the live page's own storage, stays.

## Phonology build phase (Phase 9)

Phase 9 adds the game's second half: after enough kept cards, the player builds the actual phoneme chart their cards describe. The player drags sounds onto a central chart, each sound locks into its place and manner, and each kept card shows live whether the chart satisfies it. Status: all 6 sessions done.

### Decided (2026-11-06)

- **Getting there:** when the deck reaches the card count, a prompt offers **Build** or **Draw one more**. Once the player builds, the deck is locked. Clearing the deck still starts over.
- **Sounds that break a card:** the sound still locks in and the card shows as broken, with the reason. Sounds that would break a card are dimmed in the IPA chart and search as a warning. The player can't finish while anything is broken.
- **Cards the chart can't settle:** stress, tone, phonotactics, sound rules and morphology cards stay in the hand, marked "for later". They don't block finishing, and later phases can settle them.
- **Finishing:** Finish opens when every chart card is settled and nothing is broken. It shows the final chart and a summary to copy as text.
- **Finish anyway:** the player can also finish with cards still unsettled, since some decks have no possible chart. Built in session 6 as proposed: it's always offered and lists the unsettled cards first, because the solver can't prove a deck has no chart.
- **Card count:** 12 kept cards for now, set by one constant (`BUILD_AT`). It may tie in with the parked question about a fixed challenge size.
- **Settled cards:** they fade and tuck to the bottom of the hand for now, kept in one CSS class so the look is easy to swap.
- **Natural classes:** the classes stick to categories established by phonetics. Trills and taps are not approximants.

### The screen

```
+--------------+--------------------------------------+----------------+
| YOUR CARDS   | [ IPA chart v ]  [ Search sounds... ]|  LANGUAGE      |
| overlapping, |                                      |  PROFILE       |
| hover brings |        labial  coronal  velar        |  stays in      |
| one to top   | stop    p b     t d      k g         |  view for      |
|              | nasal    m       n        ŋ          |  reference     |
| settled      |                                      |                |
| broken       | vowels   i       u                   |                |
| for later    |          e       o                   |                |
|              |              a                       |  [ Finish ]    |
+--------------+--------------------------------------+----------------+
```

- **Below 1200 px wide:** the cards and profile become panels that slide in.
- **On a phone:** the chart fills the screen, with tabs for Cards and Profile. There's no hover on touch, so tapping a card brings it to the top.

### The chart

**It grows as sounds arrive.** Only columns and rows with a sound in them show. All of them at once would be about 15 columns across, too wide for the centre of the screen, and most languages will use far fewer.

- **Columns:** the 12 `@place` values without "dorsal" (no sound in the table has that place), plus alveolo-palatal and epiglottal, plus labial-velar and labial-palatal.
- **Rows:** plosive, nasal, trill, tap, fricative, lateral fricative, affricate, lateral affricate, glide, approximant, lateral approximant, lateral tap, click.
- **Vowels:** a second chart below the consonants, with the 7 heights by 3 backness values and the rounded sound on the right of each pair.

**What the data means for the chart** (measured on the bundled table of 871 segments, 659 of them consonants and 212 vowels):

- **Cells hold several sounds.** 480 of the 659 consonants carry something extra, like /tʰ/ or /kʷ/, and alveolar plosive alone has 55 candidates. Inside a cell, voiceless goes left, voiced goes right, and modified sounds follow.
- **22 sounds have two places, including /w/ and /k͡p/.** That's why the labial-velar and labial-palatal columns exist. Merging lets the player move those sounds in with labial or velar, which is what many real charts do.
- **"Approximant" has to split.** The app treats /j/, /w/ and /ɹ/ as one manner, so glide + liquid can't be a merge until glide becomes its own row. This is for the chart only: the profile's terms don't change.
- **Search needs to work by name.** Most players can't type IPA, so search reads the symbol and the name ("voiced velar"), and shows the most common sounds first with their frequency.

### Combining rows and columns

Dragging one row or column header onto another combines them if every line involved fits one named class. The merged line takes the name of the smallest class that fits, and it can be split again. Valid targets light up during a drag. An invalid drop snaps back with a reason, such as "Alveolar and velar don't form a natural class."

Class table, reviewed by the user on 2026-11-06. New classes should stick to categories established by phonetics:

| Merges | Class | Lines it can contain |
| --- | --- | --- |
| Columns | labial | bilabial, labiodental, labial-velar, labial-palatal |
| Columns | denti-alveolar | dental, alveolar |
| Columns | coronal | dental, alveolar, postalveolar, retroflex |
| Columns | palato-alveolar | postalveolar, alveolo-palatal |
| Columns | palatal | postalveolar, alveolo-palatal, palatal, labial-palatal |
| Columns | velar | velar, labial-velar |
| Columns | dorsal | alveolo-palatal, palatal, velar, uvular, labial-velar, labial-palatal |
| Columns | laryngeal | pharyngeal, epiglottal, glottal |
| Columns | guttural | uvular, pharyngeal, epiglottal, glottal |
| Columns | peripheral | bilabial, labiodental, velar, uvular |
| Rows | stop | plosive, affricate, lateral affricate |
| Rows | occlusive | plosive, affricate, lateral affricate, nasal |
| Rows | fricative | fricative, lateral fricative |
| Rows | affricate | affricate, lateral affricate |
| Rows | obstruent | plosive, affricate, lateral affricate, fricative, lateral fricative |
| Rows | continuant | fricative, lateral fricative, approximant, glide, lateral approximant |
| Rows | rhotic | trill, tap |
| Rows | liquid | trill, tap, lateral tap, approximant, lateral approximant |
| Rows | approximant | glide, approximant, lateral approximant |
| Rows | sonorant | nasal, glide, approximant, lateral approximant, trill, tap, lateral tap |
| Vowel rows | high | close, near-close |
| Vowel rows | mid | close-mid, mid, open-mid |
| Vowel rows | low | near-open, open |
| Vowel rows | non-low | close, near-close, close-mid, mid, open-mid |
| Vowel columns | non-back | front, central |
| Vowel columns | non-front | central, back |

This covers both of the user's examples: alveolar + retroflex gives coronal, and glide + liquid gives approximant. That second merge holds when the liquid line contains only approximants. If it includes a trill or tap row, the result is named sonorant, since those aren't approximants. Approximant + lateral approximant alone is named liquid, which takes priority over approximant for that pair. Clicks don't combine with anything.

Details to check:

- **Merges change the display, not the facts.** A sound keeps its real place and manner, so "Contrast 5 minor places" still counts real places. Open cells are the one exception (see the rulings below).
- **Contrasts stay visible.** Merging dental + alveolar with both /t̪/ and /t/ present is allowed, and both stay in the cell.
- **A merged line that isn't next to its partner** sits where the leftmost or topmost one was, as with peripheral.
- **A keyboard route:** each header also has a "Combine with" menu listing only valid partners.

### Card status

Every kept card has one status, worked out from the deck and the chart and never stored:

| Status | Meaning | Cards |
| --- | --- | --- |
| Waiting | The chart doesn't satisfy it yet | Inventory cards |
| Settled | The chart satisfies it | Inventory cards, and "Don't" cards as soon as the build starts |
| Broken | A sound on the chart goes against it, or there are too many sounds | Inventory cards |
| For later | A chart can't settle it | 38 of the 93 language cards: stress, tone, phonotactics, realizations, morphology and rules |

The other 55 language cards are in the Consonant Inventory, Vowel Inventory and Inventory categories. 43 of them can be checked directly. The other 12 need a ruling:

| Cards | Proposed ruling |
| --- | --- |
| Place symmetry, Manner symmetry, Vowel height symmetry, Vowel backness symmetry, Vowel feature symmetry | Settled when the line holds a full set, with every row holding the same series of sounds. Voiced and voiceless velar stops with voiced and voiceless velar fricatives is symmetrical, and leaving any of them out isn't. See "Session 1 as built" for what's scanned. |
| Consonant open cells, Vowel open cells | An open cell is an empty cell where a row and a column in use cross, on the chart as displayed. So merging can change the count, which makes it a real choice. Confirmed by the user. |
| Place neutralization, Manner neutralization | Settled when that place or manner is present, as the profile already reads them. The environment itself is for later. |
| Phoneme neutralization, Marginal phonemes | For later in this version. |
| Diphthong Count | For later, because the table has no diphthongs. Building one from two vowels could come later. |

Two related points:

- **Tone** isn't in the table either, so a "do include tone" outcome on a vowel feature card is for later.
- **"Dorsal" on `@place`** matches no sound. Proposal: "Include 3 dorsal" counts palatal, velar and uvular sounds. This is the card data flagged under "Phase 3 as built", and the card itself doesn't change.

### The hand of cards

- Cards overlap like a physical hand, spaced so the whole deck fits the column height without scrolling.
- Hovering or focusing a card brings it to the top, using only a transform and stacking order, so nothing else moves.
- Cursed cards keep their cursed wording.
- Tokens and active curses have no job in this version. They stay saved but out of sight.

### How it fits the code

- **Saved state:** a chart holds the sounds and merges, `{ sounds: [symbols], merges: { cols, rows, vcols, vrows } }`. It's stored in `data/users/<id>/prefs/chart` with `db`, or `pc.chart` in the browser, since it's the player's own work. `pc.phase` holds cards, build or done.
- **Checks:** pure logic goes before the Dice marker so `check-cards.js` can run it. `phonemeWrites` already turns a sound into counts per profile key, and `cardWrites` already says what each card asks, so `cardStatus` compares the two. `describePhoneme`, `phonemes()`, `cellOf` and the `band` and `pct` values also carry over.
- **Interface:** dragging uses pointer events, as the dice do, so it works on touch. Effects use `sfx`, `fxOn` and `RM`.
- **Adding sounds without dragging:** a tap, or Enter, also adds a sound. Consonant Count Large allows up to 100 consonants and Vowel Count Large up to 40 vowels, so dragging alone would be tedious, and keyboard players need a route anyway.
- **A new risk to test:** the profile's checks only compare numbers, so a deck might pass them and still have no real chart. For example, a card could ask for more pharyngeal sounds than the table has (it has 7, plus 3 epiglottal). `check-cards.js` gains a solver that tries to build a chart for each random deck and reports any it can't.

### Sessions

Phase 9 is built over six sessions, on the same preview page as Phase 8. Each one leaves the game working.

| Session | What it builds | Main code | Status |
| --- | --- | --- | --- |
| 1. Chart logic | The grid, which cell each sound goes in, the class table and merge check, and card status, with no interface yet. The solver and new checks in `check-cards.js`. Report on any deck with no possible chart. | New chart section before the Dice marker | Done |
| 2. The screen | The prompt at the card count, the phase switch and deck lock, the three-column layout, the chart and vowel chart drawing from saved state, saving and reload. | Boot, `keep` or `landed`, new render functions, CSS | Done |
| 3. Adding sounds | The collapsible IPA chart, PHOIBLE search, dragging with lock-in, tap to add, removing a sound. Dimmed sounds with reasons. | New palette and drag code | Done |
| 4. The hand | Overlapping cards with hover, live statuses, settled cards fading and tucking to the bottom, and placed counts in the profile panel. First full playable loop. | New hand render, `renderProfile` | Done |
| 5. Combining | Header dragging, valid targets lighting up, snap-back with a reason, named merged lines, splitting, the "Combine with" menu, open cells. | Chart render, drag code | Done |
| 6. Finish and polish | The Finish screen, Finish anyway and copy as text, sounds and effects for lock-in and settling, phone layout, and the user's fixes from playing. | New finish screen, effects | Done |

**Every session:** run `node scripts/check-cards.js`, do one headless Playwright run with effects on, effects off and reduced motion, then commit, republish the preview page and mark the status in both copies of the plan.

**Going live:** the preview will hold Phase 8 and Phase 9 together. To put Phase 8 live on its own first, publish `phonology-challenge.html` as it stands at commit `5308efb`.

### Session 1 as built

The chart section sits before the Dice marker, with no interface yet: `CHART_LINES`, `CHART_CLASSES`, `mergeCheck`, `chartLayout`, `chartFacts`, `chartGoals`, `deckStatus` and `solveChart`. `check-cards.js` adds 1008 fixed tests, all passing, and tries to solve each random deck. Adding `why` as its last argument cuts each unsolved deck down to the fewest cards that still have no chart.

**About 1 deck in 15 at 12 cards has no chart found.** With the table limits in place, the solver found none for 10 of 150 decks at the card count (6 of 87 without curses) and 40 of 150 at the end of a game (13 of 45 without curses). The solver can miss a chart, so these are upper bounds. Don't include back with 7 open vowel cells, for one, was solved only at higher effort.

| Cause | Example | Share |
| --- | --- | --- |
| The table has too few sounds | Non-Vocalic Nucleus rolls 8 to 10, and the table has 7 syllabic consonants. Laminal can ask for 20, and the table has 11. | Fixed: the pile crosses these numbers out |
| Cards add up past a count | 4 front rounded vowels plus a mandated /ɞ/ with Vowel Count 4 | Common at the end of a game |
| The shape of a chart | 1 vowel with any open vowel cells. At most 1 back vowel with a symmetrical set of back vowels, since a set takes at least 2 sounds. | Some |
| A vowel feature set with no match in the table | /ʉ/ with a symmetrical set of phonation types | A few |
| "Dorsal" as a group | Don't include dorsal with a mandated /ŋm/ | A few |

**Table limits (decided by the user).** A card can't ask for more sounds than the table has, so those numbers are crossed out and the die shrinks, as with any clash. Non-Vocalic Nucleus stops at 7 and laminal at 11. Totals have limits too: 11 minor places, 5 major places and 14 open vowel cells. A saved deck already over a limit shows a clash in the panel.

The profile can't see the other causes, because it compares each number on its own. They stay until the player uses Finish anyway.

**Rulings made in this session, for the user to check:**

- Frequency cards are floors: "Include 5 phonemes represented by 6% or more" means at least 5, like "Include 5 velar". An exact reading would leave most decks with all three frequency cards with no chart.
- Velar + uvular is named dorsal, not peripheral, though peripheral is the smaller class. This is a second exception to the smallest-class rule, beside liquid.
- A voicing distinction counts consonants that have a partner differing only in voicing, so /pʰ/ and /bʱ/ aren't a pair.
- A symmetrical set is a full grid inside one line: every row the line uses holds the same series of sounds. The user corrected the first version, which compared one line with another. The user also noted that what gets scanned is the hard part, so these choices are proposals:
    - A place line scans only its obstruents, so /ŋ/ doesn't stop /k ɡ x ɣ/ from being a full set.
    - A manner line scans every column in its row, so /p b t/ is missing /d/.
    - A height or backness line ignores rounding, so /i u/ is a full set, and /i u ĩ/ is missing /ũ/.
    - A series is everything but place and manner, including aspiration, airstream and secondary articulation, so /kʷ/ asks for /xʷ/.
    - A set takes at least 2 sounds, and one row is enough, so /k ɡ/ counts and so does /ħ ʕ/.
- "Don't include a symmetrical set of velar" is broken when the velars form a full set. The profile records this card without checking it, so this is new.
- Vowel feature symmetry: the vowels with the feature fill the same cells as the vowels without it.
- Total vowel features: tone isn't on the chart, so a deck that includes tone needs one fewer. Any features the chart can't show are left to tone.
- Apical and laminal count sounds written with those marks. Non-vocalic nuclei count sounds with the syllabic mark.
- Open cells that are off show as waiting, never broken, since more sounds or a merge can fix them.
- Minor places follow the profile, so alveolo-palatal counts as palatal and dorsal adds no place of its own.

**An older problem it cleared up:** `check-cards.js` used to report clashes in larger runs, on earlier commits too (22 in 120 games). The script spent a token after picking a card, then filled the card against the old profile. It now checks the card again, as the game does, and 150 games show 0 clashes. A kept card left without its prerequisite after a Re-roll or Flip is allowed, since the panel shows it, so it's counted on its own.

### Session 2 as built

At 12 kept cards, once the last card lands, the idle tray says "You've kept 12 cards" and offers **Build your chart** and **Draw one more**. Building locks the deck and swaps the roller for the build screen: cards on the left, the chart in the centre, the profile on the right. Below 1200 px the cards and profile are panels that slide in, which also covers phones until session 6 adds tabs. A reload comes back to the same screen.

The chart and vowel chart draw from saved state, with merged lines, open cells and the cell order from session 1. They were checked with a seeded chart, because sounds can't be added until session 3. The hand is a plain scrolling list until session 4.

**Small choices, for the user to check:**

- The offer stays until you act on it. Drawing from the pile counts as Draw one more, and it comes back after the next card, or after a discard. Removing a card to drop below 12 takes it away.
- The pile waits for a kept card to land when the deck is at 12 or more, so a quick D can't skip the offer.
- There's no key for Build, because it can't be undone without clearing the deck.
- Clear deck on the build screen asks "Clear your deck and chart? Click again", then returns to the roller. As in the card phase, it doesn't reshuffle the pile.
- Game layer is hidden while building, as tokens and curses have no job there. Edit cards stays.
- The chart's document also holds the phase (`prefs/chart`, with `phase`), so a locked deck stays locked on another device. The plan had only `pc.phase`, in the browser. When the account and browser differ, the newer chart wins.
- An empty deck always shows the roller, even if the saved phase is build, so a deck still loading can't lose a chart.

### Session 3 as built

A palette sits above the chart: an IPA chart button, which collapses it, and a search box. Tap a sound or drag it onto the chart, and it locks into its own place and manner wherever it's dropped. Enter adds a focused sound, or the top search result. Sounds that would break a card are dimmed, with the reason in the tooltip and on the search result, and they can still be added. Adding one shows the reason in a message, until session 4 puts it on the card.

Search reads symbols and names, so "voiced velar", "kʷ" and "tʃ" all work, with the closest match first and then the most common. `check-cards.js` adds about 570 tests of the IPA chart, search and warnings. The tap, drag, search, remove and reload checks passed with effects on, effects off and reduced motion, and tap, swipe and hold-to-drag passed on a phone screen.

**Small choices, for the user to check:**

- The IPA chart shows the 150 consonants and 55 vowels with nothing extra on them, plus 37 ejectives and implosives in two rows of their own. On the chart itself those lock into the plosive or fricative row. Everything else, like /kʰ/ or /iː/, is found through search.
- Each IPA chart cell puts the most common voiceless and voiced sounds on the first line, with rarer sounds below.
- Tapping a sound on the chart shows its name and a Remove button. It can also be dragged off the chart, or removed with Delete. Tapping a highlighted sound in the palette removes it too, without asking.
- Search also finds class names like coronal or sonorant, but only classes that aren't also a line's name. "Palatal" finds palatal sounds and not /ʃ/.
- On touch, a drag starts after a short hold (220 ms), so a swipe still scrolls the IPA chart.
- A sound also dims if it would make an already broken card worse. Once a consonant count is full, every other consonant dims. Open cell cards never dim anything.
- The palette sticks to the top of the screen, so it's always in reach on a long chart. It takes a lot of a phone screen, which session 6 can revisit. It can be collapsed, and the choice is remembered.
- Keyboard players tab through every button in the open IPA chart. Search with Enter is the quicker route.

### Session 4 as built

The hand on the build screen is a stack of overlapping cards, placed so the whole deck fits the column. Hovering or focusing a card brings it to the top with a transform and the stacking order, so nothing else moves, and a card near the bottom rises so all of it shows. Tapping a card does the same on touch. Each card shows its status (Broken, Waiting, For later or Settled) and, unless it's settled, the reason. Statuses update live as sounds are added and removed. A line above the hand counts each status.

While building, the profile panel puts a small count on each chip and total: how many sounds on the chart count toward it. The count turns green once the need is met, and red when a cap or rule-out is passed. Mandated phonemes turn green once they're on the chart.

**Small choices, for the user to check:**

- Order in the hand: broken first, then waiting, for later, and settled at the bottom. Within each group, deck order.
- Broken and waiting cards get the room first. When there's room they show in full, and the others overlap more. Each card shows at least its name and status (48 px), or one line of its name (30 px) on a crowded hand, before the column scrolls.
- Settled cards fade (the `st-settled` class) over a solid card, so the card underneath doesn't show through. Hovering one brings it back to full strength.
- A card that has just become broken or settled gets a short coloured ring. Sounds and bigger effects for settling come in session 6.
- On the hand's cards the category moved below the rule, so the overlap shows the name and status.
- Session 3's message when a sound breaks a card now appears only when the cards are out of sight, in a closed panel below 1200 px. The "Your cards" button says how many are broken. Screen readers hear which cards settled or broke after each sound.
- When every card a chart can settle is settled, the line above the hand says so, and says that Finish arrives in a later update.

### Session 5 as built

Every row and column heading on the chart is a button. Drag one onto another to combine them. While dragging, the headings it can combine with light up and the rest dim, and dropping it on one that doesn't fit snaps it back with the reason, such as "Alveolar and velar don't form a natural class." Tapping a heading, or Enter, opens a menu: what the line holds, **Combine with** listing only the valid partners and the name each merge would take, and for a merged line **Split** and **Take out**. Each chart's heading shows its open cell count, and Open cells cards update as lines combine. Merges are saved with the chart.

`check-cards.js` adds tests for merging a merged line, taking a line out and the partner list. The drag, menu, keyboard, reload and phone checks passed with effects on, effects off and reduced motion.

**Small choices, for the user to check:**

- Only lines on show can combine, since a line shows only when it has a sound. A merge stays when its sounds are removed, and comes back with them.
- A merged heading shows its class name, with the lines inside in small type below it.
- **Take out** removes one line from a merge of three or more, and the rest stay combined under a new name if one fits better: coronal without retroflex is denti-alveolar. **Split** takes the whole merge apart.
- Dropping a row on a column says "A row only combines with another row."
- The heading that changed gives a short pulse, except with reduced motion. Sounds for combining wait for session 6, with the other sounds for the build.
- On touch, a heading drag starts after the same short hold as a sound. Near the edges, the page scrolls, and so does a wide chart.
- Found while testing: on a phone, the open IPA chart covers almost the whole screen, so the chart is out of reach until it's collapsed. That's for session 6's phone layout.

### Session 6 as built

A **Finish** button sits in the build screen's header. Until every card the chart can settle is settled, with nothing broken, it reads **Finish anyway**, and it asks first: a box lists the unsettled cards, broken first, each with its reason, and offers Keep building or Finish anyway. Once everything is settled, the button reads Finish and lights up.

Finishing locks the chart and shows the finished screen: the chart as built, without the buttons, the cards grouped as Not settled, Settled and For later, and **Copy as text**, with the plain text below it. The text holds the chart one line per row, every sound with its name, and the cards by group, with the reason for each one not settled. A reload, or another device, comes back to the same screen.

`check-cards.js` adds tests for the chart as text and checks the summary of every random deck. The finish, Finish anyway, copy, reload and phone checks passed with effects on, effects off and reduced motion.

**Small choices, for the user to check:**

- The Finish button is in the header beside Clear deck, not under the profile as in the sketch, so it's in reach at every width, including on a phone.
- **Back to the chart** on the finished screen reopens the build, with the deck still locked. Clear deck is there too.
- Sounds for the build: a click that climbs a scale as the chart fills when a sound locks in, a soft fall when one is removed, two notes meeting when lines combine, and a low buzz when a drop doesn't fit. A card settling chimes and a card breaking cracks, a beat after the lock so both are heard. When the last card settles, a shimmer, confetti from the Finish button and "All settled". Finishing plays a fanfare with confetti. Sound follows the Sound setting. Sparks and confetti follow Effects and reduced motion.
- **On a phone** (560 px and below): tabs along the bottom for Chart, Cards and Profile replace the header's panel buttons. Cards and Profile fill the screen above the tabs, and the Cards tab shows how many cards are broken. Messages sit above the tabs.
- The open IPA chart is shorter on a phone (about a quarter of the screen), so the chart below keeps more than half of it. On a phone held sideways, the palette scrolls with the page instead of sticking.
- No fixes from playing were noted, so none were made in this session.

**Found while testing:** `check-cards.js` sometimes never finished, about 1 run in 6. The solver sampled sounds from a list with repeats, and when the list had fewer different sounds than it asked for, the loop never ended. Repeats are dropped first now, and 12 runs in a row finished. Only the check was affected, not the game.

### More ideas (not decided)

- A new card from the user: "Don't include set symmetry between velars and another set". It would be broken when the velar column has the same shape as another column, which was the first version of the symmetry check.
- Hovering a card highlights the rows, columns or sounds it's about.
- Splitting a row by series, such as a separate aspirated stops row.
- Adding a whole row or column in one action, for very large inventories.
- Power-up tokens with a use in the build phase.
- Later phases that settle the "for later" cards: syllable shapes, stress, tone and rules.

## Gaps in the current cards

The 57 cards cover places, manners, counts and metrical stress well. These areas had no cards. Phase 1 fixed the low vowels and Phase 5 added cards for the rest (see "Phase 5 as built"), except morphologically conditioned alternations in general:

- **Low vowels.** No card can produce an open or open-mid vowel (see Fixes).
- **Rounding.** No card asks for front rounded or back unrounded vowels. Only vowel harmony mentions roundness.
- **Airstream.** Ejectives are the only non-pulmonic series. Implosives and clicks never come up.
- **Tone as its own category.** Nothing sets the number of tones, level versus contour tones, or the choice between tone, pitch accent and stress.
- **Common processes.** Lenition, fortition, final devoicing, palatalization, unstressed vowel reduction and compensatory lengthening are missing.
- **Syllable templates.** The limitation cards set a count of limits but never a concrete shape, onset or coda cluster, or sonority rule.
- **Morphology-linked phonology.** Reduplication, ablaut and morphologically conditioned alternations are missing. Consonant mutation and vowel harmony cover part of this.

## Fixes to existing cards

These are changes to your card list, not to the tool. The clash checks depend on the first four.

Applied in Phase 1. The Include special feature tags followed in Phase 2: co-articulated is marked place, semivowels and sibilant fricative manner, ejectives airstream, palatalized and labialized secondary, aspirated laryngeal, and prenasalization its own type. Decisions: seven IPA heights on a d7, each vowel position card split into a height card and a backness card (3 new cards), nasals as the sixth Final constraint option, and `[d10]` for Phoneme neutralization. Special limitations reads "Limit [ejectives] to at most [d2] consonants" so every option fits the sentence.

| Card(s) | Problem | Suggested fix |
| --- | --- | --- |
| All 3 vowel position cards | "High" and "close" name the same height, as do "mid-high" and "mid-close". There is no low or open option, and height and backness share one list. | Split into a height list [close/near-close/close-mid/mid/open-mid/near-open/open] and a backness list [front/central/back]. |
| Place, Manner, Special and Vowel position limitations | They print the same sentence as the inclusion cards, e.g. "Include 3 labiodental". | Reword as a ceiling: "Allow at most [d3] [place] consonants". |
| Include special | The list mixes airstream, laryngeal, secondary articulation and manner. | Keep the card, but tag each option with its feature type so clashes can be checked. |
| Include manner category | Peripheral, coronal, apical and laminal are place categories. | Rename it "Include place category". |
| Total major places | Most frameworks have about 5 major places, so 6 to 8 can't be met. | Use a d5. |
| Final constraint | A d6 against 5 options. | Add a sixth option (for example nasals) or use a d5. |
| Phoneme neutralization | `[10]` is fixed, so there is nothing to roll. | Use `[d10]` if a roll was intended. |
| Tone Allophones | Filed under Vowel Realizations, though tone is suprasegmental. | Move it to a new Tone category with a prerequisite on tone. |
| Mora per syllable | "Don't allow 3 moras" doesn't say whether 3 is the ceiling. | Reword as "Allow at most [d4] moras per syllable". |
| Non-Vocalic Nucelus | Typo. | "Nucleus". |

## Card-table syntax changes

Your spreadsheet format stays the same. Three additions let the tool understand what a card means, not just what it says.

**Named lists.** Each shared list is defined once and referenced by name. The name tells the tool which profile area a roll writes to.

```
@place    bilabial/labiodental/dental/alveolar/postalveolar/retroflex/palatal/velar/dorsal/uvular/pharyngeal/glottal
@manner   plosive/nasal/trill/tap/fricative/approximant/lateral/affricate
@vheight  close/near-close/close-mid/mid/open-mid/near-open/open
```

**Option types.** In a list that mixes kinds, a type in braces after an option says what kind of feature it is, such as `ejectives {airstream}`. The card shows only "ejectives". The built-in `@special` list is the only one that uses this so far.

**Phoneme pools.** `[ipa:rare]`, `[ipa:uncommon]`, `[ipa:common]`, `[ipa:coarticulated]`, or a feature pool such as `[ipa:ejective]`.

**A tags column** at the end of the row, written as `key=value` pairs separated by semicolons:

| Tag | Meaning | Example |
| --- | --- | --- |
| `family` | Only one card with this family per set | `family=consonant-count` |
| `needs` | Prerequisite that must be in the profile | `needs=tone` |
| `effect` | How the roll writes to the profile: include, exclude, neutralize, at-most, symmetric, count | `effect=neutralize` |
| `counts` | Which total a number roll sets | `counts=consonants` |
| `feature` | What the card is about when it has no named list (added in Phase 3) | `feature=pitch accent` |

Two rows in the new format (columns are tab-separated):

```
Consonant Inventory	Place neutralization		Include	the neutralization of	[d12] [@place]		effect=neutralize
Consonant Inventory	Consonant Count Small		Include	5+[d15] consonants		family=consonant-count; counts=consonants
```

Rows without tags still work, so your list can be upgraded a little at a time. Untagged cards are drawn as they are today, without clash checks.

Added in Phase 5: `effect=gap` (see "Phase 5 as built"), and `counts=` can name several totals for a card with several numbers, in order: `counts=onset-consonants, coda-consonants`.

## Phase 3 as built

**Tags.** Each card's tags say how its rolls write to the profile:

- `effect=include` on a card with a named list writes that option: "Include 3 velar" needs at least 3 velar consonants, and "Don't include velar" rules velar out. `at-most` sets a ceiling, `neutralize` and `symmetric` also mean the option is present, and "Don't include a symmetrical set" is recorded but doesn't constrain anything.
- `feature=…` names what a card is about when it has no named list. Bare features are things like `pitch accent`, `quantity`, `voicing` and `quantity sensitivity`. With an inline list it prefixes the option, as in `foot type: iambic` or `consonant rules: deletion`.
- `counts=…` sets a total: consonants, vowels, diphthongs, moras, minor-places, major-places, vowel-features, common-, uncommon- and rare-phonemes, allophonic-consonants and -vowels, neutralized-phonemes, syllabic-consonants (non-vocalic nuclei), open cells, and the limit and environment counts. With `effect=at-most` it's a ceiling, as on Mora per syllable.
- `needs=tone` keeps a card in the set-aside list until something in the deck includes tone. A kept card whose prerequisite later leaves the deck shows as a clash in the panel.
- The editor flags unknown `counts`, `needs` values nothing can add, and tags that don't fit the card's dice.

**What the checks read.** Every check is "something needs at least N, something else allows at most M". Beyond the direct contradictions:

- Counts of places, heights and backness add up toward the inventory size, and any single count (velar consonants, nasal vowels, ejectives, a voicing contrast for 2N consonants, consonants with allophones, non-vocalic nuclei) can't exceed it.
- The frequency-band cards and mandated phonemes add up to at most consonants plus vowels. A mandated rare phoneme counts toward the rare card's number rather than on top of it.
- Mandated phonemes write their features: place, manner, laterality, the `@special` series (co-articulated, ejectives, palatalized, labialized, aspirated, prenasalization, sibilant fricative, semivowels), height, backness, rounding, nasality, phonation and length.
- Implications: quantity sensitivity and vowel length both need a quantity distinction, and a quantity distinction needs at least 2 moras per syllable.

**Interpretations to check.** These are choices the card text leaves open. Each one is a few lines in `phonology-challenge.html` if it should change.

- *Minor places* are the options on `@place`, so "Contrast 5 minor places" needs exactly 5 of them included or still open.
- *Major places* are labial (bilabial, labiodental), coronal (dental, alveolar, postalveolar, retroflex), dorsal (palatal, velar, dorsal, uvular), pharyngeal and laryngeal (glottal).
- *Place categories*: peripheral is bilabial, labiodental, velar, dorsal and uvular, and coronal matches the major place. "Don't include coronal" rules out each coronal place. Apical and laminal don't map to places.
- Phoneme places outside `@place`: alveolo-palatal counts as palatal and epiglottal as pharyngeal.
- `needs=tone` is strict, so Tone Allophones stays set aside until Include vowel feature comes up "do … tone". That's the only built-in card that can add tone, so Tone Allophones will be rare.

**Card data to look at** (not changed):

- Total vowel features has `[do/don't]` but its d4 rolls either way, so it can read "Don't include 3 contrastive vowel features". `(If do: [d4])` may have been meant. The "don't" side writes nothing to the profile.
- `@place` lists "dorsal" next to velar and uvular, though dorsal is the major place that covers them.

## Phase 5 as built

**New cards.** All 21 go at the end of the card list, so no saved pile, deck or card in play moves. The wording is a draft; reword any of them in Edit cards.

| Card | Category | Rule | Type |
| --- | --- | --- | --- |
| Consonant gap | Consonant Inventory | Leave out the [voiced/voiceless] [d12] [@place] [@obstruent] | Gap |
| Vowel gap | Vowel Inventory | Leave out the [d7] [@vheight] [d3] [@vback] vowel | Gap |
| Marked rounding | Vowel Inventory | [do/don't] Include (If do: [d4]) [front rounded/back unrounded] vowels | Coverage: rounding |
| Airstream | Consonant Inventory | [do/don't] Include (If do: [d6]) [d3] [@airstream] (ejectives, implosives, clicks) | Coverage: airstream |
| Word prosody | Tone | Mark words mainly with [stress/pitch accent/tone] | Coverage: tone |
| Tone count | Tone | Contrast 1+[d7] tones | Prerequisite (tone) |
| Contour tones | Tone | [do/don't] Include contour tones | Prerequisite (tone) |
| Tone-bearing unit | Tone | Make the [mora/syllable] the tone-bearing unit | Prerequisite (tone) |
| Maximum syllable | Phonotactics | Cap the onset at [d3] and the coda at -1+[d4] | Template |
| Coda condition | Phonotactics | Allow only [d4] [stops/fricatives/nasals/approximants] in codas | Template |
| Sonority sequencing | Phonotactics | [do/don't] Require rising sonority in onset clusters | Template |
| Hiatus resolution | Phonotactics | Resolve hiatus by [d4] [deletion/epenthesis/glide formation/coalescence] | Template |
| Lenition | Consonant Realizations | Include [lenition/fortition] of [@obstruent] consonants | Coverage: processes |
| Final devoicing | Consonant Realizations | [do/don't] Include [word/syllable] final devoicing | Prerequisite (voicing) |
| Palatalization | Consonant Realizations | [do/don't] Include palatalization before front vowels | Coverage: processes |
| Vowel reduction | Vowel Realizations | [do/don't] Include unstressed vowel reduction | Coverage: processes |
| Compensatory lengthening | Vowel Realizations | [do/don't] Include compensatory lengthening | Coverage: processes |
| Reduplication | Morphophonology | Include [full/partial] reduplication | Coverage: morphology |
| Ablaut | Morphophonology | [do/don't] Mark grammar with ablaut, a change in a root's vowel | Coverage: morphology |
| Rule interaction | Rules | Include a [d4] [feeding/bleeding/counterfeeding/counterbleeding] interaction between two rules | Rule interaction |
| Chain shift | Rules | Include a [vowel/consonant] chain shift | Rule interaction |

Two new lists: `@airstream` (ejectives/implosives/clicks, sharing the special series with `@special`) and `@obstruent` (plosive/fricative/affricate, a subset of the manners). Morphophonology and Rules are new categories, with corners M and R.

**Gaps.** A gap card needs its row and column in the language (the place and the manner, or the height and the backness) and leaves their crossing empty. A mandated phoneme can't fill it, so after "Leave out the voiceless bilabial plosive" the hand never deals /p/. A voiced gap also needs a voicing distinction. Only plain phonemes fill a cell: /pʰ/, /pʼ/ or /pː/ don't fill the /p/ cell, and nasalized or long vowels don't fill a vowel cell. A cell that no phoneme in the PHOIBLE table fills, like a voiced glottal plosive or anything dorsal, is crossed out, since there's no gap to leave.

**Implications.** Keeping one thing now commits the language to others:

- Foot type, Foot directionality, Primary stress and "Do allow degenerate feet" add a foot-based stress system, which Extrametricality now needs.
- Word prosody: tone adds tone (so the tone cards and Tone Allophones can come up) and pitch accent adds pitch accent.
- Final devoicing: word rules out "Allow word final voicing"; syllable also rules out syllable final voicing and needs codas.
- "Allow syllable final …" needs codas of at least 1 consonant. "Allow word final …" doesn't, since word-final consonants can be extrasyllabic.
- Coda condition "only nasals" needs syllable final nasals and rules out syllable final stops, fricatives and approximants.
- Sonority sequencing needs onsets of at least 2 consonants. Compensatory lengthening needs a quantity distinction. Palatalization needs front vowels. Marked rounding "front rounded" needs front and rounded vowels.

**Interpretations to check.**

- *Extrametricality* (an original card) now has `needs=feet`, as the plan's prerequisite example asked. It stays set aside until a foot card is kept.
- *Tone-bearing unit: mora* needs at least 2 moras per syllable.
- *Word prosody* only adds; "mainly tone" doesn't rule out stress cards.
- *Word-final versus syllable-final* consonants, as above.
- *Gaps* count plain phonemes only, as above.

**Card data to look at:** Consonant harmony had no dice, so it always read "Include consonant harmony". Since Phase 6 it reads "[do/don't] Include consonant harmony", as the user asked.

## Phase 6 as built

**New cards.** All 3 go at the end of the card list, in a new Modifier category with the corner ±. The wording is a draft.

| Card | Rule | Tag | What happens |
| --- | --- | --- | --- |
| Re-roll | Re-roll one die on a kept card | `modifier=reroll` | Pick a kept card, then the die if it has more than one that can change. That die rolls again, with clashing values crossed out as usual. |
| Flip | Flip a do or don't on a kept card | `modifier=flip` | Pick a kept card. Its do becomes don't, or the reverse, without a roll. |
| Free pick | Your next pick is your choice | `modifier=choose` | Use it to get a token. The next roll over options (a list, a coin or a phoneme hand) shows the open options as buttons, and you pick one. |

**How a change works.** The kept card goes back into play with its rolls filled in. The changed slot is cleared, along with any slot whose `(If …)` depends on it, so flipping "don't" to "do" on Include place rolls the count and the place, and flipping "do" to "don't" skips them. Everything is checked against the deck without the card being changed, so a change can't add a clash. **Save change** replaces the kept entry: same id, same place in the deck, rolls that didn't change keep their old summary, and `entry.changes` records which modifier changed it and what the card said before. The deck shows "changed by Re-roll", with the old wording on hover.

**In the pile** (replaced in Phase 7, where these became tokens). Re-roll and Flip are set aside while no kept card can take the change, with the reason in the set-aside list, so they never come up at the start of a game. A used modifier stays out of the pile until the next reshuffle (the count under the pile shows how many are used). Discard works as for any card until a change is under way; after that, the only way out is Save change. A reload in the middle of a change comes back to the same point. A reload while you're picking a card or a die goes back to picking the card.

**Interpretations to check.**

- *Which dice can be re-rolled.* Only dice with at least two values that fit the deck. A die with one value left would land on the same thing, so its card isn't offered.
- *Which cards can flip.* Only cards whose do or don't can change without a clash. For example, "Don't include tone" can't flip while a tone card depends on tone.
- *Free pick* covers lists, coins and phoneme hands, but not numbers. "Pick" is how the editor's syntax help describes rolling on a list. Re-roll and Flip changes don't use the token.
- *Free pick tokens* stack, and a discarded card doesn't spend one.
- *Used modifiers* leave the pile until a reshuffle, rather than going to the bottom like a discard.
- *Overlap with the Re-roll power-up (Phase 7).* Settled: Phase 7 merges modifiers into power-ups, and one Re-roll token covers the card in play and kept cards. The "set aside while nothing can take the change" rule goes away, since a token can wait.

**Card data to look at** (not changed): Total vowel features can still read "Don't include 1 contrastive vowel features" (see "Phase 3 as built"), and Flip now makes that more likely to come up.

## Phase 7 as built

**Cards.** Re-roll, Flip and Free pick move to a new Power-up category (corner ±) with new wording, and five cards join the end of the list (101 in all). The pile holds copies: 112 cards with the game layer on (93 language cards, 12 power-ups, 7 curses), 99 with it off. Copy 1 keeps the card's id, so saved piles carry over; the others are `c93-re-roll#2` and so on. The wording is a draft.

| Card | Category | Rule | Tags |
| --- | --- | --- | --- |
| Re-roll | Power-up | Re-roll one die, on the card in play or a kept card | `powerup=reroll; copies=2` |
| Flip | Power-up | Flip a do or don't on a kept card | `powerup=flip; copies=1` |
| Free pick | Power-up | Choose one list, coin or phoneme pick instead of rolling it | `powerup=choose; copies=3` |
| Discard | Power-up | Discard the card in play | `powerup=discard; copies=4` |
| Cleanse | Power-up | End one active curse | `powerup=cleanse; copies=2` |
| Exact count | Curse | Your next 2 ceiling cards become exact counts, so "at most" means exactly | `curse=exact-count; lasts=2; copies=3` |
| Long odds | Curse | Rarer outcomes come up more often on your next [d6] kept cards | `curse=long-odds; copies=2` |
| Multiplier | Curse | Multiply number rolls by 1+[d2] on your next [d4] kept cards | `curse=multiplier; copies=2` |

**New tags.** `powerup=` (reroll, flip, choose, discard, cleanse; the Phase 6 `modifier=` still works), `curse=` (exact-count, long-odds, multiplier), `copies=N`, and `lasts=N` for a curse with no die for its length. A curse lasts for the last number rolled on it, or `lasts=`; a multiplier's first number is the factor. Curse cards have the corner † in the danger colour.

**Tokens.** Drawing a power-up card shows it in play with **Take token**. Tokens sit in a Power-ups panel under the card in play, grouped by kind. Tapping one spends it; when it can't be used right now, tapping says why.

- *Re-roll* works on the card in play when there is one: pick the die (tap a blank or a button), and it and anything depending on it roll again. With no card in play it starts Phase 6's change flow on a kept card.
- *Flip* starts the change flow on a kept card, so it needs nothing in play.
- *Free pick* works while a list, coin or phoneme hand is waiting to be rolled. The options become buttons, **Roll instead** backs out, and the token is spent when you choose.
- *Discard* discards the card in play, like the Discard button. *Cleanse* ends a curse, asking which one if several are active.
- A change to a kept card can be cancelled (the token goes back) until you pick the card and die; the token is spent when the change starts.

**Game layer.** A header button, on by default. On: curse, Discard and Cleanse cards are in the pile, discarding costs a Discard token (the button reads "Discard (1 token)", and without one it explains why), and you hold at most 3 tokens. Off: those cards leave the pile, discards are free and tokens have no limit. Turning it off also ends active curses and drops Discard and Cleanse tokens; turning it on shuffles the game cards back in.

**Curses.** **Take curse** (after its dice are rolled) makes it active, shown in red under the tokens with its count. The same curse again resets it with the new rolls. A curse changes only cards drawn after it, and the kept entry stores `entry.curse`, so the profile, Re-roll and Flip rebuild the cursed card later. The card shows "Cursed by …", the deck shows "cursed by …", and so does the plain-text copy.

- *Exact count* changes ceiling cards (`effect=at-most`) into exact counts: the profile reads them as `count`, and the wording changes ("Allow at most" becomes "Include exactly", "Cap the onset at" becomes "Make the largest onset exactly", other "at most" becomes "exactly"). For example, "Make the largest onset exactly 2 and the largest coda exactly 1."
- *Multiplier* multiplies the `mult` of every number roll on cards that aren't ceilings. The die shows it ("d10×2") and clash checks cross out totals that don't fit.
- *Long odds* deals phoneme hands from the rarest phonemes first. On a list pick it rolls twice and keeps the rarer option. A list option's frequency is the share of languages with the most common PHOIBLE phoneme that has it (velar 92%, retroflex 16%, pharyngeal 3%), a lower bound that is enough to say which is rarer.
- While a curse is active, the pile filter judges cards as cursed. A card that fits plain but not cursed is set aside with "While Exact count is active, no roll fits your deck…", and comes back when the curse ends.

**Saving.** Like the pile, game state stays in the browser: `pc.game`, `pc.tokens` (`[{ id, kind, name, cardId }]`) and `pc.curses` (`[{ kind, name, left, factor? }]`). Free pick counts saved in `pc.free` become tokens. `pc.inplay` adds `pid`, `curse` and `powerup`. A Phase 6 modifier card in the middle of being played comes back as a power-up card in play; a change under way finishes as before.

**Interpretations to check.**

- *At the cap,* drawing a power-up asks you to give one up, and the new one is among the choices ("Leave Flip").
- *Exact count* lasts 2 ceiling cards that it changed (`lasts=2`). Multiplier and Long odds count every kept card, including ones they didn't change.
- *Long odds* covers phoneme hands and picks on named lists with a frequency (places, manners, heights, backness, special series, airstream, vowel features except tone). It doesn't touch numbers, coins or inline lists. "dorsal" and "tone" have no frequency.
- *Multiplier* rolls 1+[d2], so ×2 or ×3, rather than [d3], which could land on ×1. It lasts [d4] kept cards; Long odds lasts [d6].
- *Ending a curse* (by its count or Cleanse) doesn't change the card in play, which stays as drawn.
- *Re-roll and Flip on kept cards* wait until nothing is in play. Re-roll can also re-roll a curse card's own dice while it's in play.
- *Game layer on by default.* You start with no tokens, so the first cards can't be discarded.
- *Turning the game layer off* drops Discard and Cleanse tokens and ends curses; turning it back on returns every game card to the pile, including ones already taken.

**Card data to look at.** Multiplier on Consonant Count Large can ask for up to 260 consonants. Exact count keeps the original plural ("Include exactly 1 near-close vowels"), as "at most 1" did.

## Build phases

Each phase ships on its own and leaves the roller usable.

1. **Card fixes and families.** Apply the fixes table to the card list. Add `family=` tags, and remove a card's siblings from the pile when it is kept. No profile is needed yet. Done: consonant-count and vowel-count families, with a "set aside" count under the pile.
2. **Syntax.** Add named lists, the tags column and phoneme-pool syntax to the parser. The Edit cards preview shows each card's tags and flags unknown ones. Done: @name list rows used as [@name], {type} marks on options, the needs, effect and counts tags (read and checked, but they don't change play yet), and a preview of every list and tag. Kept cards now also store each roll with its list and type, for the profile to read.
3. **Profile and clash checks.** Build the profile from the deck. Add the four clash kinds, pile filtering with the "set aside" list, crossed-out options and shrinking dice. Show the profile as a panel beside the deck. Done, along with the rest of Phase 4 (pool filtering and phoneme write-back).
4. **Phoneme cards.** Bundle the trimmed PHOIBLE table, add the phoneme pools, the dealt hand of candidates and the feature write-back. Done.
5. **New constraint types.** Add prerequisite, gap, template and rule-interaction cards, plus new cards for the coverage gaps. Done: 21 cards, `effect=gap`, several totals per `counts=`, and implications between features.
6. **Modifier cards.** Add cards that act on the deck, with a re-check of the profile after each change. Done: Re-roll, Flip and Free pick, `modifier=` tags, and changes saved over the kept entry.
7. **Game layer.** Done; see "Curses and power-ups" and "Phase 7 as built". Built in this order:
    1. `copies=` tag and copy ids in the pile.
    2. Re-roll, Flip and Free pick become tokens, with a token row and the cap of 3. Re-roll also works on the card in play.
    3. The game-layer setting, Discard and Cleanse cards, and paid discards.
    4. Curse cards, the counter, and the pile filter judging cards as cursed. Exact count first, then Multiplier, then Long odds.

8. **Motion and sound.** Arcade-style effects, a full sound set on by default, big curse moments, and flourishes for rare outcomes, the top face and milestones. Planned over six sessions; see "Motion and sound" for the decisions and the sessions.
9. **Phonology build phase.** Build the phoneme chart the kept cards describe, with live card status. Planned over six sessions; see "Phonology build phase (Phase 9)".

## Parked for later

Saved 2026-11-06 at the user's request, to come back to after Phase 9 or whenever they choose:

- Phase 8 session 6: play the preview, make any fixes, then replace the live page.
- The three unticked questions under "Open questions" that were asked before Phase 9: forced do/don't cards, the phoneme hand size, and a fixed challenge size.
- The undecided curses and power-ups under "More ideas": Always do, Heavy dice, Peek and Nudge.
- Rewording the Phase 5 card drafts.
- Tuning the curse copy counts (Exact count 3, Long odds 2, Multiplier 2).
- The small choices listed in the "As built" notes under "Sessions" in "Motion and sound", and the interpretations under "Phase 3, 5, 6 and 7 as built".

## Open questions

- [ ] Phase 9: what should a symmetrical set scan, and what should it leave alone? The proposals are under "Session 1 as built".
- [x] Phase 9: what should happen to decks with no possible chart? Answered: the pile crosses out numbers the table can't reach, and the player can Finish anyway.
- [x] Phase 9: are the rulings under "Session 1 as built" right? Answered: yes, except the symmetrical set, which is now a full set inside one line.
- [ ] Phase 9: are the proposed rulings right for the other 10 cards that need one (symmetry, neutralization, marginal phonemes, diphthongs)? They stand as proposed until the user says otherwise.
- [x] Phase 9: how many kept cards start the build phase? Answered: 12 for now.
- [x] Phase 9: how does a settled card look? Answered: it fades and tucks to the bottom of the hand, for now.
- [x] Phase 9: does the class table allow the right merges? Answered: yes, except that trills and taps aren't approximants. Classes stick to categories established by phonetics.
- [x] Phase 9: what counts as an open cell? Answered: as proposed, an empty cell where a row and a column in use cross, on the chart as displayed.
- [ ] A do/don't card where one side is crossed out has a forced result. Should it stay in the pile, or be set aside as a dud? For now it stays in the pile, and the coin is set without a flip with the reason shown under the card.
- [ ] For phoneme pools, is a dealt hand of 20 right, or would a two-stage roll (class first, then phoneme) feel better?
- [ ] Should a challenge set have a fixed size, for example 12 cards with a target mix per category?
- [x] Which option should replace the sixth face of Final constraint, or should it become a d5? Answered: nasals is the sixth option.
- [x] Curses and power-ups: what should they be called? Answered: keep "curse" and "power-up".
- [x] Does a kept card keep its cursed wording for good? Answered: yes, including when it's re-rolled or flipped later.
- [x] Should Phase 6 modifiers and Phase 7 power-ups merge? Answered: yes, every modifier becomes a token.
- [x] Can a curse make the language easier? Answered: no.
- [x] Can curses stack? Answered: different curses stack; a repeat resets the counter.
- [x] Should the game layer be a setting, so the plain roller (free discards, no curses) stays available? Answered: yes.
- [x] Is there a limit on how many power-up tokens you can hold? Answered: 3 in all.
- [x] How many copies of each power-up card? Answered: Discard 4, Free pick 3, Re-roll 2, Cleanse 2, Flip 1. Curses come in several copies too (starting at Exact count 3, Long odds 2, Multiplier 2).
- [x] Should the new vowel height list use all seven IPA heights, or a simpler high/mid/low split? Answered: all seven, on a d7.
- [x] How punchy should the game feel? Answered: arcade, juicy (particles, shake, big floating text), with an Effects setting to turn the extras off.
- [x] Should there be a full sound set, on by default? Answered: yes to both.
- [x] How dramatic should taking a curse be? Answered: a big moment, with the tray tinted while a curse is active.
- [x] Which rolls get a flourish? Answered: rare outcomes, the top face of a number die, and deck milestones.
