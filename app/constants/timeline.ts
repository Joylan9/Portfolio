/**
 * One source of truth for the homepage scroll.
 *
 * Units are "screens" of scrolling (1 = one viewport height). drei's
 * ScrollControls scrolls `pages` screens, so the original site (pages=4)
 * scrolled 4 screens. Its hero + window part keeps its exact
 * pacing (`pre`), the story is inserted after it, and Experience + footer
 * keep their original pacing after the story (`post`). The hire form is the
 * last screen.
 */

const OLD_SCREENS = 4;
/** Old scroll fraction where the window scene ends and the story starts. */
const CUT = 0.8;

export const STORY_START = CUT * OLD_SCREENS; // 3.2
export const STORY_SCREENS = 7;
export const FORM_SCREENS = 1;
export const TOTAL_SCREENS = OLD_SCREENS + STORY_SCREENS + FORM_SCREENS; // 12
/** drei ScrollControls pages (scroll length = pages screens). */
export const PAGES = TOTAL_SCREENS;

/** Extra world depth the camera descends through during the story. */
export const STORY_DEPTH = -110;

/** Range in screens -> [from, length] as fractions for `data.range`. */
const frac = (from: number, len: number): [number, number] => [from / TOTAL_SCREENS, len / TOTAL_SCREENS];

/** Range written in the old 0..1 scroll fractions, before the story. */
export const pre = (from: number, len: number) => frac(from * OLD_SCREENS, len * OLD_SCREENS);
/** Range written in the old 0..1 scroll fractions, after the story. */
export const post = (from: number, len: number) => frac(from * OLD_SCREENS + STORY_SCREENS, len * OLD_SCREENS);

/** Story chapters 1..6: center screen and the world y of their plane. */
const CHAPTER_COUNT = 6;
const FIRST_CENTER = STORY_START + 0.6;
const CHAPTER_STEP = 1.1;
/** Camera height above a chapter plane while it is being read. */
export const VIEW_DISTANCE = 8;
/** Half the scroll length (screens) a chapter stays readable. */
export const DWELL = 0.35;
const FIRST_Y = -51;
const LAST_Y = -143;

export const CHAPTERS = Array.from({ length: CHAPTER_COUNT }, (_, i) => {
  const center = FIRST_CENTER + i * CHAPTER_STEP;
  const y = FIRST_Y + ((LAST_Y - FIRST_Y) * i) / (CHAPTER_COUNT - 1);
  return {
    y,
    center,
    /** Visible window: fades in before the dwell, out after it. */
    range: frac(center - DWELL - 0.4, (DWELL + 0.4) * 2),
    /** Fade-in and fade-out sub ranges. */
    fadeIn: frac(center - DWELL - 0.4, 0.4),
    fadeOut: frac(center + DWELL, 0.3),
  };
});

/** Camera keyframes [screen, y]; linear between them, held at the ends. */
const KEYS: [number, number][] = [
  [0, 0],
  [OLD_SCREENS * 0.3, 0],
  [STORY_START, -37],
  ...CHAPTERS.flatMap((c): [number, number][] => [
    [c.center - DWELL, c.y + VIEW_DISTANCE + 1],
    [c.center + DWELL, c.y + VIEW_DISTANCE - 1],
  ]),
  // Same final stretch (old 0.7 -> 0.8) as the original dive into EXPERIENCE.
  [STORY_START + STORY_SCREENS - OLD_SCREENS * 0.1, -29.6 + STORY_DEPTH],
  [STORY_START + STORY_SCREENS, -37 + STORY_DEPTH],
];

/** Camera y for a scroll offset (0..1 of the whole page). */
export const cameraY = (offset: number) => {
  const s = offset * TOTAL_SCREENS;
  if (s <= KEYS[0][0]) return KEYS[0][1];
  for (let i = 1; i < KEYS.length; i++) {
    const [s1, y1] = KEYS[i];
    if (s <= s1) {
      const [s0, y0] = KEYS[i - 1];
      return y0 + ((y1 - y0) * (s - s0)) / (s1 - s0);
    }
  }
  return KEYS[KEYS.length - 1][1];
};

/** Screen where the hire form section starts (top of the last screen). */
export const FORM_SCREEN = TOTAL_SCREENS;
