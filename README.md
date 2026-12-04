# Education

This is a front-end-only learning hub prototype. It currently contains
one playable system: **Math Them Together**.

## Run it

Open `index.html` directly, or serve this folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Design system

### Point of view

The interface makes learning feel like finding something. It is warm,
editorial, and low-pressure: cream paper for the canvas, ink navy for
confidence, coral for invitation/action, and mint for progress.

### Tokens

- **Ink:** `#182331` — primary text, dark surfaces, strong contrast
- **Paper:** `#f6f1e8` — page background
- **Card:** `#fffdf8` — raised surfaces
- **Coral:** `#f4775c` — primary action and emphasis
- **Mint:** `#b8dfc4` — featured learning surface
- **Blue / yellow / lavender:** supporting system accents
- **Radius:** 22px cards, 999px pills, 12–16px controls
- **Spacing:** 8px base rhythm, with 24/48/80px section steps

### Typography

`Fraunces` is the expressive display face for learning prompts, numbers, and
headlines. `DM Sans` handles navigation, labels, controls, and supporting text.
The fallback stack keeps the layout usable if fonts are unavailable.

### Components

- **Button:** rounded, concise label, arrow only when it signals movement.
- **Card:** bordered, soft paper surface, generous internal space.
- **Eyebrow:** uppercase micro-label with coral dot.
- **Number tile:** large, high-contrast, tactile selection target.
- **Status pill:** short state label; never the only way state is communicated.
- **Overlay:** focused activity with a close button and visible round context.

### Interaction rules

Every action has a visible state. Focus rings are dark and 3px. Game progress
is announced through a live status region. Reduced-motion preferences disable
transitions. The game deliberately leaves the working to the learner: cards are
presented clearly, but calculations happen with pen and paper.

### Mobile behavior

At phone widths, the dashboard becomes a compact discovery feed: the featured
system leads, upcoming systems become a horizontal card shelf, and a persistent
bottom navigation keeps Home, Explore, and Profile within thumb reach. The game
becomes a full-height activity with a 3-column number grid, a paper prompt, and
a short score summary below the board.

## Game rules

Each round creates six cards from Countdown-style small numbers (1–10) and
large numbers (25, 50, 75, 100), plus a target from 100–999. Use each card at
most once and working through addition, subtraction, multiplication, and
division on paper. Division by zero and divisions that leave a remainder are
useful constraints to notice. The round is scored by absolute distance from the
target; an exact result is celebrated, but closeness is the goal.

## Strategy concepts

- **Scale:** compare the target with the cards before choosing a route. Large
  targets usually need multiplication; smaller gaps can be adjusted with + or −.
- **Backbone:** build a strong approximate result first, then use the remaining
  cards to fine-tune it.
- **Flexibility:** do not spend every useful card at the beginning. Keep a card
  that can correct the final gap.
- **Divisibility:** look for pairs that divide cleanly. A whole-number result
  gives you a stable number to build on.
