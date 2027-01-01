# Scroll Spanish
Minimal, mobile-first illustrated Spanish flashcard PWA. Choose Easy, Medium or Hard and a topic, swipe left or right and tap each phrase to switch between Spanish and English. A small speaker plays Spanish audio using available system voices. The app contains 2,966 phrase entries with reviewed visual scenes or pictorial cues for every phrase.
 
Visit https://navjot-nangia.github.io/spanish_learn_app/ — on iPhone, Safari → Share → Add to Home Screen. Works offline after the first successful cache installation; pronunciation depends on system voice availability. No account or backend required. Swipe right (I knew it) or left (Still learning), (the information icon shows instructions). Ratings are saved on the device. Each unlearned phrase appears at most once per round. Right-swiped phrases are permanently marked learned in local device storage and omitted from all future topics and levels. Left-swiped phrases remain for a later review round, not immediate repetition. A completion screen shows learned counts and offers the next topic or difficulty. Existing local progress from older releases is preserved.

Hosted with GitHub Pages, main / root. No build step.

Version 9: 250 ms nonblocking card fade; up to 50 distinct cards per round, more bilingual practice phrases across every topic and difficulty, and persistent learned ratings. Short final rounds use only remaining cards.

Version 10: slower 450 ms card transition, still nonblocking.


Version 12: Unslop polish for an illustrated pocket phrasebook. Direction: calm, warm and direct; picture-book scenes are the visual richness, with a simple practice progress line and plain rating actions. The interface uses the user's neutral #FAFAFA / white / #E5E7EB / #111827 palette, one muted green accent, Inter and consistent spacing. No illustrations, phrase data, local progress keys or swipe/round behavior were changed. The 1.2-second incoming card fade remains nonblocking.
Design method: Unslop by Damir Sokolovsky [@heydamir](https://x.com/heydamir), licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), [original playbook](https://github.com/heydamir/unslop/blob/main/skills/unslop/SKILL.md). Inter font is bundled locally under the [SIL Open Font License](fonts/Inter-LICENSE.txt).

Developer responsive test: open tests/responsive-preview.html to frame the live app at phone widths. Its explicit ?qa=responsive URL isolates practice progress in a dedicated QA storage namespace on the same device, leaving regular learner progress untouched.

Version 13: audited every phrase against all 64 artwork tiles. A card now carries a reviewed, fixed scene index or a deliberate text-only layout when available art does not match. No random or topic-level fallback is used. See [the coverage audit](ILLUSTRATION-AUDIT.md) and [the visual phrase browser](tests/illustration-review.html).

Version 14: all phrases have visual cards; revised full-pocket layout has a fixed picture track, auto-fit phrase text and a small eye-shaped practice guide. Removed persistent rating buttons and the visible English hint; swipe and tap still work. Original 64 illustrations retained; newly generated scenarios supplement them, and specific pictorial cues cover concepts not depicted by a matching scene.

V14 artwork coverage: original reviewed visual assignments (1,196), newly generated illustrated scenes (1,277 additional phrases) and semantic pictorial cue cards (493 additional phrases). Cues use large pictograms derived from Noto Color Emoji with original layout; see [license](fonts/NotoEmoji-LICENSE.txt). All assets precached for offline use.

Version 15: premium editorial phrasebook refresh. Featured mixed-practice entry, consistent forest-green branding, local Inter typography, refined fixed-position illustration card, accessible progress and eye-help controls, and a polished completion sheet. The original 2,966 phrase data, matching scenes, learned-progress keys, swipe behavior and 1.2-second transition remain unchanged.

Version 16: the practice guide opens from a circled information (i) icon instead of an eye. Same help dialog and gestures.

Version 17: full semantic review of all 2,966 phrase cards by their core meaning. Action groups, noun groups and independently written phrases were reviewed; 16 new editorial illustrations, explicit companion images for compound meanings and highlighted weekday cues improve the visual match without changing the text, card position, learning progress or swipe behavior.

Version 18: replaced 153 emoji-style visual cues with sharp hand-drawn editorial illustrations (706 primary or companion card assignments), including a full-resolution Aquí estoy graphic and four higher-resolution contextual illustrations. Existing 2,966 phrase texts, semantic tile indices, layout, swipes, audio and local learning progress are unchanged. All new illustrations are bundled for offline use. No photorealistic photos were added.
