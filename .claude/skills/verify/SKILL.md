---
name: verify
description: Verify the Brightside Education static site and Math Them Together game.
---

# Verify Brightside Education

From the repository root:

```bash
node --check app.js
python3 -m http.server 8000
```

Open `http://localhost:8000` in a browser and check:

1. The dashboard loads without console errors.
2. Any “Play” action opens the game overlay.
3. The overlay shows six numbers and a target.
4. Selecting a number, operator, and another number updates the expression and
   current result.
5. Continue until all six numbers are used; distance from target and completion
   status appear.
6. Reset clears the expression, Undo restores one step, and New round changes
   the puzzle.
7. Escape closes the overlay and focus remains visible on controls.
