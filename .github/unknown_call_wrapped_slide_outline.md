# 2026 Unknown Call Wrapped

_A Spotify Wrapped parody for your unsolicited call logs._

---

## Slide 1: Intro Card

- **Headline:** Your 2026 Unknown Call Wrapped
- **Subtext:** You didn't ask for these calls. They called anyway.
- **Visual / Animation:** Staggered kinetic text with a ringing phone icon or subtle pulse effect.

---

## Slide 2: Most Persistent Caller

- **Category Label:** Top Fan
- **Headline:** Somebody really wanted to talk to you.
- **Main Reveal:** `+852 [First 4 Digits] XXXX` _(grouped by the 4-digit prefix for country code `852`)_
- **Subtext:** `[X]` attempts—they practically have a VIP pass to your voicemail.
- **Data Logic:** Filter records where `country_code === '852'`, group by the first 4 digits of the local number, and pick the prefix with the highest call count.

---

## Slide 3: Busiest Month

- **Category Label:** Peak Season
- **Headline:** `[Month]` was relentless.
- **Main Reveal:** `[X]` unknown calls in `[Month]` alone.
- **Subtext:** Your phone barely got a break that month.
- **Data Logic:** Group all calls by month and select the month with the maximum count (optionally show a mini bar chart of all 12 months underneath).

---

## Slide 4: Morning vs. Afternoon Person

- **Category Label:** Caller Chronotype
- **Headline:** Looks like your callers are `[Morning People / Afternoon People]`.
- **Main Reveal:**
  - **Before 12:00 PM:** `[X]` calls (`[X]%`)
  - **12:00 PM & After:** `[Y]` calls (`[Y]%`)
- **Subtext:**
  - _If Morning:_ Nothing says "good morning" like an unsolicited ring before noon.
  - _If Afternoon:_ They waited until after lunch to interrupt your day.
- **Data Logic:** Split call timestamps at `12:00` local time and compare counts.

---

## Slide 5: Weekend Hustle

- **Category Label:** Work Ethic
- **Headline:** No days off for them.
- **Main Reveal:** `[X]` calls on Saturdays and Sundays.
- **Subtext:** Looks like your callers are hardworking people—even on the weekend.
- **Data Logic:** Count calls where day-of-week is Saturday or Sunday.

---

## Slide 6: Cross-Border Milestone (`+86`)

- **Category Label:** International Reach
- **Headline:** You received your first `+86` call on `[Date]`.
- **Main Reveal:** `[XXXX]` total calls from `+86` since then.
- **Subtext:** Looks like you're getting popular.
- **Data Logic:** Filter records where `country_code === '86'`, sort ascending by timestamp for the earliest date, and display the total count.

---

## Slide 7: Summary / Share Card

- **Headline:** 2026 Unknown Call Wrapped
- **Summary Grid:**
  - **Top `+852` Prefix:** `[XXXX]`
  - **Busiest Month:** `[Month]`
  - **Peak Time:** `[Morning / Afternoon]`
  - **Weekend Calls:** `[X]`
  - **Total `+86` Calls:** `[XXXX]`
- **Footer Tagline:** Same time next year? (Please, no.)

---

## Suggested Data Schema

```ts
export interface WrappedSlide {
  id: string;
  category: string;
  headline: string;
  stat: string;
  subtext: string;
  accentColor: string;
}
```
