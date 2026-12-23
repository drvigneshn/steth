# Stethoscape: design system (v0.9.0)

Before v0.8.0 the only design documentation was the comments in the stylesheet. The rules below were
tested against the running app. Each changed rule cites the screen that triggered the change.

## Character
Medical students and residents use it, with headphones, on a phone or a teaching screen, to link a place on
the chest, a sound and the reason for it. It should feel like a well-made instrument with a good textbook open
beside it: quiet, exact, warm. **The child comes first, the sound second, and everything else gets out of the way.**

## Order
- The child is on the first screen at every width. Nothing optional sits above it.
  *Trigger: phone, Explore. The case list pushed the body to 715px down an 844px screen.*
- Below 700px (or on a short screen) the case list starts folded and folds again after a choice. "All cases" opens it.
- From 700px the child and the monitor sit side by side. *Trigger: 768px tablet, one 3,600px column.*
- In the quiz, the questions sit where the picture was. While a question is open the monitor shows only the trace.
  *Trigger: quiz at every width. A blank "Inside view hidden" panel held the best place; the answers were 3,395px down on a phone.*

## Comparing two cases
- One menu starts, changes and stops it. The title is the child you are hearing; the menu names the other.
- The switch lives on the stethoscope panel, which stays in reach while the page scrolls.
- **Nothing moves on a switch**: same spot, posture and point in the breath, and the case text keeps the height of
  the taller case. If a new element changes with the case, reserve its space.
- The table shows only what differs, from each case's `viva` answers. Don't write separate comparison text.
- A wrong quiz answer offers the pair straight away.

## Colour
- Colour means body system: crimson heart, teal lungs, amber abdomen (`--sys`). Kept from the original rules.
- The monitor is the one loud object. Kept, and now true: selected segments are outlined, not solid black.
  Only the Explore/Quiz switch and the one primary button on screen are solid.
  *Trigger: desktop Explore showed five black pills beside the crimson button.*
- Green and red mean right and wrong, always with a tick, a cross or a label.
- `--mark-2` is for lines only. Labels use `--mark`. *Trigger: "carotid" and "axilla" in #8F9CA6 on white, about 2.8:1.*

## Type
Fraunces for headings, Figtree for reading, IBM Plex Mono on the monitor only.
Sizes in rem: `12 · 14 · 16 · 18 · 22 · 24 · 28` px, plus the fluid case title. *Trigger: 13 sizes, including 12.5, 13.5 and 16.5.*
Weight 600 for controls, 700 for headings. *Trigger: every chip, label and button was 700, so nothing stood out.*
Labels on the drawing are sized in screen pixels (11px) through `--k`, set by `fitLabels()`. *Trigger: 5 to 8px labels on phones.*

## Shape and controls
- Radii: `--r-s` 8 controls, `--r-m` 12 inner blocks, `--r-l` 18 panels, `--r-pill`. *Trigger: nine radii on one screen.*
- One device per element: a tint **or** a border. Chips are tinted, answers are bordered.
- 44px to the finger. Chips draw at 36px and extend 5px above and below; keep an 8px gap between them.
- Controls name themselves. Don't add a caption above a group unless its options are unclear; always give it an `aria-label`.

## States and motion
- Idle says what to do and where to begin for this child, not that the stethoscope is off.
- A tapped case is highlighted at once; `aria-busy` dims the console while its sound is drawn.
- After an answer, focus moves to the verdict and it scrolls into view.
- `#heardLive` announces findings once the stethoscope settles; don't make `#hearing` live.
- The page below the header is held (`html.boot`) until the case and typefaces are ready, so nothing jumps.
- Motion is physiology (breath, flow, heartbeat) or feedback (level bars, press). Nothing decorative.

## Words
Button names in the teaching notes must match the buttons. *Trigger: notes said "Hold breath" and "Slow rate"; the buttons said otherwise.*
