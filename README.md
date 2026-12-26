# Scroll Spanish
Minimal, mobile-first illustrated Spanish flashcard PWA. Choose Easy, Medium or Hard and a topic, swipe left or right and tap each phrase to switch between Spanish and English. A small speaker plays Spanish audio using available system voices. The app contains 576 phrases and 64 illustrated scenes.
 
Visit https://navjot-nangia.github.io/spanish_learn_app/ — on iPhone, Safari → Share → Add to Home Screen. Works offline after the first successful cache installation; pronunciation depends on system voice availability. No account or backend required. Swipe right (I knew it) or left (Still learning), or tap the equivalent buttons. Ratings are saved on the device. Each unlearned phrase appears at most once per round. Right-swiped phrases are permanently marked learned in local device storage and omitted from all future topics and levels. Left-swiped phrases remain for a later review round, not immediate repetition. A completion screen shows learned counts and offers the next topic or difficulty. Existing local progress from older releases is preserved.

Hosted with GitHub Pages, main / root. No build step.

Version 9: 250 ms nonblocking card fade; up to 50 distinct cards per round, more bilingual practice phrases across every topic and difficulty, and persistent learned ratings. Short final rounds use only remaining cards.

Version 10: slower 450 ms card transition, still nonblocking.
