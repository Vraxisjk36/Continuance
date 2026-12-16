# Continuance — Closed-Test Localization Update

## Release intent

Prepare the existing Continuance build for a multilingual closed test without changing the established story, trial order, puzzle rules, save progression, endings, or access model.

Working branch: `feature/multilingual-closed-test`  
Base: `feature/puzzle-trial-rebuild`

## Languages in this release

- English (`en`) — canonical source language and fallback.
- French (`fr`) — target language; currently incomplete and disabled.
- Spanish (`es`) — target language; currently incomplete and disabled.

Do not expose a language as selectable until its complete in-scope content has been translated and QA-approved. A partially translated language must not be presented as complete.

## Implementation status

The first localization foundation is now in place on the working branch:

- Added a shared locale runtime with stable locale identifiers and English fallback.
- Added first-launch device-language detection, restricted to release-ready locales.
- Added a language preference control to Settings and persisted it inside the existing settings object.
- Kept French and Spanish visible as in-preparation but disabled; neither is falsely presented as fully translated.
- Added the runtime to both the repository root and the Capacitor `www` build directory.
- Added a Node-based smoke test for locale detection, fallback behavior and release availability.
- Added `npm run localization:inventory` to scan the root and Capacitor `www` HTML sources for candidate JavaScript strings, recording source file, line and nearest detected function.
- Added `npm run localization:inventory:write` to write a reviewable candidate report to `locales/inventory.candidates.json`.
- The inventory is intentionally a candidate list, not proof of complete coverage: dynamic templates, DOM-generated copy, puzzle datasets and narrative variants still require manual classification and QA.
- Added focused scanner tests for comment exclusion, URL/asset filtering, template classification, source ownership, line offsets and duplicate aggregation.
- Combined the runtime, inventory and narrative-resource smoke tests under `npm run test:localization`.
- Added a distribution guard to `npm run test:localization`: it verifies that root and Capacitor locale resources stay byte-identical, compiles every inline game script in both HTML distributions, and asserts French and Spanish remain disabled until their release gates pass.
- Expanded narrative tests to cover Spanish interlude branches for the retained service record, hidden voice, missing witness name and default paths.
- Expanded the narrative coverage report to expose interlude and Trial II resource counts, and added assertions for the expected French/Spanish counts.
- Extracted the all twelve between-trial interval scenes and their five-page chapter sequences into `story-locales.js`, mirrored to `www/story-locales.js`.
- Added French and Spanish translations for all twelve narrative intervals, including scene titles, Architect/Self labels, dialogue choices, responses and chapter pages.
- Wired the interval renderer to request locale-specific content with canonical English fallback. Existing progression flags, choice IDs, scene order and puzzle logic remain unchanged.
- Added automated tests for French/Spanish lookup, English fallback, expected content lengths, and ensuring returned data does not mutate the English source arrays.

**Current release reality:** English remains the only selectable game language. Trial III's six investigation rooms (titles, scene introductions, clue labels and clue descriptions) now have French and Spanish data in the root build, while all evidence IDs and clue order remain canonical. The separate Capacitor build uses a different Trial III case engine and is not yet covered by this scene pack. Trial II now has French and Spanish translations for both source variants found in the repository: the root build's hydraulic-flow sequence and the Capacitor `www` build's three-stage numeric lock sequence. Their number-generation, validation and answer rules remain unchanged. This is still partial trial coverage, not a completed multilingual trial. All twelve JANUS between-trial intervals and their five-page transitions now have French and Spanish translations, but this is only one narrative layer; the language release gates remain closed. French and Spanish translation outside the interval scenes, remaining narrative extraction, remaining interludes, Trials I and III–XII, locale-specific puzzle content and full trial QA are still outstanding. This is infrastructure work, not a completed multilingual release.

## Localization scope

Every player-facing string must be covered, including:

- Splash, onboarding, menus, settings, navigation, prompts, buttons, dialogs, errors and accessibility labels.
- Architect dialogue, narration, interludes, story evidence, character records and endings.
- Trial titles, instructions, puzzle content, clues, hints, feedback, success/failure states and replay flows.
- Achievements, archive entries, notifications and system messages.

## Puzzle integrity

Localization is not a text substitution exercise. Each language must have its own validated puzzle data where language affects the solution:

- Crosswords and word grids need locale-specific entries, clues, lengths, accents and answer validation.
- Wordplay, anagrams, ciphers and language-dependent clues must be redesigned and tested per locale.
- Numeric, logic, memory, maze and circuit puzzles should retain their underlying mechanics unless language changes their instructions or labels.
- Randomized story/puzzle variants must remain fair and solvable in every supported locale.

Never translate an answer while leaving its English clue, answer validator, letter count or hint unchanged.

## Technical requirements

- Persist the selected locale in the existing save without resetting or migrating away player progress.
- Detect the device locale on first launch, then allow manual override in Settings.
- Keep English as a safe fallback for missing keys during development; missing keys must fail localization QA.
- Use stable translation keys, not translated strings as identifiers.
- Keep story and puzzle data separate from rendering so locale-specific puzzle variants can be tested independently.
- Support French accents and Spanish diacritics correctly in fonts, input, normalization and answer checking.
- Do not overwrite a player's saved language choice on later launches.
- Keep all existing settings, trial progress, evidence, flags and endings backward-compatible.

## Release gates

1. Inventory every player-visible string and classify it by screen/trial.
2. Implement locale persistence, device detection and manual language selection.
3. Extract English source strings into keyed locale resources.
4. Complete French and Spanish translations with consistent terminology and narrative voice.
5. Build and validate locale-specific word puzzles and answer normalization.
6. Run all 12 trials in each selectable language, including fresh runs, resumed saves, randomized variants and every ending.
7. Check mobile overflow, keyboard entry, punctuation, accents, subtitles, text speed and accessibility labels.
8. Confirm English saves load unchanged and switching languages never alters game state.
9. Only then expose French and Spanish as supported release languages.

## Non-goals

- No rewrite or simplification of the existing game engine.
- No removal, replacement or reordering of Trials 1–12.
- No story, character, ending or difficulty rebalance as part of localization.
- No new monetization or entitlement changes in this update.
- No claim of full multilingual support while any player-facing content remains English-only.

## Definition of done

A tester can choose English, French or Spanish, complete the entire available game in that language, close and reopen the app, resume the same save, and finish without untranslated player-facing text, broken puzzle answers, clipped UI or changed progression.
