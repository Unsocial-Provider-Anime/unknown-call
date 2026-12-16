Build an interactive **Unknown Call Wrapped** web application (a playful parody of Spotify Wrapped) in this Vite + React 19 + TypeScript + Tailwind CSS v4 project.

### Tech Stack & Installed Packages

- **Framework:** React 19 + TypeScript (`src/`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations & Gestures:** `motion` (import from `motion/react`)
- **Icons:** `lucide-react`
- **Utilities:** `clsx`, `tailwind-merge` (optional: `html-to-image` for PNG export, `canvas-confetti` for milestone bursts)

### Core UX & Story Mechanics

Implement a mobile-first, centered vertical story viewport (`aspect-[9/16]` on desktop, full viewport on mobile) with authentic Spotify Wrapped interaction mechanics:

1. **Top Segmented Progress Bars:** One bar per slide that fills smoothly over ~5–6 seconds on the active slide, shows completed bars as solid white, and upcoming bars as translucent.
2. **Tap & Keyboard Navigation:**
   - Tap/click left 30% of the card -> previous slide.
   - Tap/click right 70% of the card -> next slide.
   - Left/Right arrow keys -> navigate slides; Spacebar -> pause/resume.
3. **Hold-to-Pause & Swipe:**
   - Press-and-hold (pointer down) pauses the progress timer cleanly.
   - Horizontal swipe/drag gestures advance or rewind slides using `motion`.
4. **Kinetic Reveals:** Use `AnimatePresence` and staggered `motion` variants for bold typography, animated number counters (`useMotionValue` + `animate`), and distinct vibrant gradient themes per slide.

### Data Model (`.github\wrapped-2026.json`)

Create a clean TypeScript interface representing aggregated call logs so the app runs immediately

```json
{
  "year": 2026,
  "top_prefix": {
    "prefix": "2240",
    "count": 30
  },
  "busiest_month": {
    "month": 8,
    "count": 32,
    "monthly_counts": {
      "1": 10,
      "2": 10,
      "3": 10,
      "4": 14,
      "5": 21,
      "6": 21,
      "7": 29,
      "8": 32,
      "9": 29,
      "10": 27,
      "11": 26,
      "12": 6
    }
  },
  "chronotype": {
    "morning_count": 63,
    "afternoon_count": 172,
    "morning_percent": 26.80851063829787,
    "afternoon_percent": 73.19148936170212,
    "peak_time": "Afternoon"
  },
  "weekend_calls": 37,
  "cross_border": {
    "first_date": "2026-07-27",
    "count": 17
  }
}
```

### Slide Deck Structure (7 Slides)

Build modular slide components inside `src/components/slides/` matching this sequence:

1. **Intro Card:** _"Your 2026 Unknown Call Wrapped"_ — Subtext: _"You didn't ask for these calls. They called anyway."_
2. **Most Persistent Caller (`Top Fan`):** Reveal the top `+852` 4-digit prefix and total attempt count.
3. **Busiest Month (`Peak Season`):** Reveal the busiest month, call count, and an animated 12-month mini bar chart highlighting the peak month.
4. **Morning vs. Afternoon (`Caller Chronotype`):** Dynamically label callers as _"Morning People"_ or _"Afternoon People"_ with percentage split (`Before 12:00 PM` vs. `12:00 PM & After`).
5. **Weekend Hustle (`Work Ethic`):** Reveal total Saturday & Sunday calls (_"No days off for them"_).
6. **Cross-Border Milestone (`International Reach`):** Reveal the first recorded `+86` call date and total `+86` calls since then (_"Looks like you're getting popular"_).
7. **Summary / Share Card:** A clean, high-contrast recap grid showing all 5 stats with a **"Save Image"** button (using `html-to-image`) and **"Replay"** button.

### Deliverables

Start by creating:

1. `src/types/wrapped.ts` and `src/data/wrappedData.ts`
2. `src/components/StoryPlayer.tsx` (handling timer, progress bars, tap zones, hold-to-pause, and `AnimatePresence` transitions)
3. `src/components/AnimatedCounter.tsx` (smooth count-up component using `motion/react`)
4. Individual slide components in `src/components/slides/`
5. Wire everything together in `src/App.tsx` with clean, responsive styling.
