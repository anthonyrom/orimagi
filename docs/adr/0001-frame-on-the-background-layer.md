---
status: accepted
---

# Draw the frame on the card's background layer

Every card needs a 2px frame without changing the sizes that Origami's layout depends on. Base draws it as a border on `ha-card .bubble-background::after`, a layer above the card's background that takes no space. This ties the frame to a class inside Bubble Card, so the bench has to catch a Bubble Card update that changes it.

## Considered options

- **A real border on the card.** It moves row ends and covers from 16 to 18px from the edge, and the backgrounds of joined cards no longer meet.
- **An inset shadow on the card's container.** The sizes stay, but Bubble Card's background covers the shadow, so nothing shows.
- **A pseudo-element of the background layer.** Chosen. In a trial every size stayed the same, joined cards can leave out their inner edges, and `::before` stays free for cover art.

A media card with `cover_background` is the exception. Bubble Card blurs and fades that background, so its frame is on the card's container instead.
