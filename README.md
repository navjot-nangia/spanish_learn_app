# Scroll Spanish
Minimal, mobile-first illustrated Spanish flashcard PWA. Choose Easy, Medium or Hard and a topic, swipe left or right and tap each phrase to switch between Spanish and English. A small speaker plays Spanish audio using available system voices. The app contains 2,966 phrase entries and 64 illustrated scenes.
 
Visit https://navjot-nangia.github.io/spanish_learn_app/ — on iPhone, Safari → Share → Add to Home Screen. Works offline after the first successful cache installation; pronunciation depends on system voice availability. No account or backend required. Swipe right (I knew it) or left (Still learning), or tap the equivalent buttons. Ratings are saved on the device. Each unlearned phrase appears at most once per round. Right-swiped phrases are permanently marked learned in local device storage and omitted from all future topics and levels. Left-swiped phrases remain for a later review round, not immediate repetition. A completion screen shows learned counts and offers the next topic or difficulty. Existing local progress from older releases is preserved.

Hosted with GitHub Pages, main / root. No build step.

Version 9: 250 ms nonblocking card fade; up to 50 distinct cards per round, more bilingual practice phrases across every topic and difficulty, and persistent learned ratings. Short final rounds use only remaining cards.

Version 10: slower 450 ms card transition, still nonblocking.


Version 12: Unslop polish for an illustrated pocket phrasebook. Direction: calm, warm and direct; picture-book scenes are the visual richness, with a simple practice progress line and plain rating actions. The interface uses the user's neutral #FAFAFA / white / #E5E7EB / #111827 palette, one muted green accent, Inter and consistent spacing. No illustrations, phrase data, local progress keys or swipe/round behavior were changed. The 1.2-second incoming card fade remains nonblocking.
Design method: Unslop by Damir Sokolovsky [@heydamir](https://x.com/heydamir), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [original playbook](https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md). Inter font is bundled locally under the [SIL Open Font License](fonts/Inter-LICENSE.txt).

Developer responsive test: open tests/responsive-preview.html to frame the live app at phone widths. Its explicit ?qa=responsive URL isolates practice progress in a dedicated QA storage namespace on the same device, leaving regular learner progress untouched.

Version 13: audited every phrase against all 64 artwork tiles. A card now carries a reviewed, fixed scene index or a deliberate text-only layout when available art does not match. No random or topic-level fallback is used. See [the coverage audit](ILLUSTRATION-AUDIT.md) and [the visual phrase browser](tests/illustration-review.html).
