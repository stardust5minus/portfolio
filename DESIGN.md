# Jane Lou Portfolio — DESIGN.md

Design rules for this site, distilled from references Jane picked
(GradientDeck UI DESIGN.md files for Maxime Heckel and Unseen Studio,
plus Supahero / SEESAW / Search System for structure and restraint).
Borrow the rules, never the identity.

## Canvas & color
- Near-black blue canvas `#07070d`; the work is the color, chrome stays quiet.
- Text is a cool ramp, never pure white: headings `#f6f6ff`,
  body `#c9cbe0`, muted labels `#8b8fb3`.
- One accent per section: cyan `#91eeff` for labels/links on dark,
  peach for Tempo, deep blue for Speech Review, pastel finishes inside Luma.
- Hairline borders `1px #ffffff24` for structure without visible weight.
- Cards radius 18px; pills 999px; tiny flat chrome (nav, controls).

## Type
- Two voices: big tight sans for headlines (letter-spacing -0.05em,
  weight 400, size clamp), monospace 12px uppercase tracked +0.14em
  for labels, eyebrows, and metadata — the lab-notebook voice.
- Body 16px / 1.65. Case-note columns max ~65ch.
- Headlines are sentences with a point of view
  ("Buying a phone you can't hold."), not category names.

## Layout
- Generous margins (6vw), sections separated by hairlines, not boxes.
- Selected work: full-width covers stacked; case notes sit directly
  under the project they explain, three columns
  (problem / key decisions / what I'd test next).
- Above-the-fold economy: eyebrow, headline, one positioning line,
  one CTA. Nothing else competes with the Orbit.

## Motion vocabulary
Name the motion before building it. Current set:
- **Typewriter stagger** — hero title letters rise/fade in sequence.
- **Scroll-linked contraction** — Orbit shrinks and fades as you scroll.
- **Drag to rotate / tap to pulse** — Orbit is a toy, with Pause control.
- **Hover 3D flip** — Luma device turns front/back; finish changes in place.
- **Fade-rise reveal** — cards and case notes enter on scroll:
  opacity 0→1, translateY 36px→0, 0.9s cubic-bezier(.22,1,.36,1),
  staggered by element order.
- **Arrow nudge** — project titles' ↗ shifts on hover; cover scales 1.015.
Rules: motion explains or invites, never decorates twice;
respect prefers-reduced-motion; every looping motion gets a pause.

## Honesty rules
- Concepts are labeled Concept; real projects are labeled Real project.
- No invented user-testing results — "what I'd test next" stays a plan.
- Demo boundaries stay visible ("Concept store / No real payments").

## About Luma
Standalone brand narrative at ?project=luma-about: restrained scroll reveals, layered device hero, interactive material notes, connected product lineup, and clearly labeled concept direction. Keep a reduced-motion path and avoid presenting sustainability or repairability as verified company claims.

Orbital hero interaction: product models travel at a slow, restrained pace around the Luma One centerpiece. Hover or keyboard focus pauses motion; click pins a product and reveals a short description plus a direct store link. The motion toggle pauses the entire orbit, and reduced-motion disables orbital animation.

Case Study interactions: scroll-linked sticky phone scene, tappable camera-stack explainer, and a finish/storage selector whose current state is passed into the concept store. The active configuration updates price and summary together.

## Interactive product tools
The Luma concept now includes a configurable ecosystem bundle that opens in the demo bag, shareable model/finish/storage query parameters, a visual focal-length comparison, an illustrative battery-day timeline, hand-reach and card calibration in Scale, and a visual-only ANC noise simulation. Case Study principles point to the implemented interactions. These are concept demonstrations; camera framing, battery drain, bundle pricing, and physical sizing are not measured product claims.
