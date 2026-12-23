/** Every moment of the intro, in seconds. The scene and the sound both read from here. */

export const WORDS = ["SOFTWARE", "ENGINEER"] as const;

const FIRST_IMPACT = 0.6;
const LETTER_STEP = 0.18;
const WORD_PAUSE = 0.14;

export interface LetterCue {
  char: string;
  row: number;
  col: number;
  /** When the letter slams into place. */
  impact: number;
}

export const LETTERS: LetterCue[] = WORDS.flatMap((word, row) =>
  [...word].map((char, col) => ({
    char,
    row,
    col,
    impact:
      FIRST_IMPACT +
      (row * WORDS[0].length + col) * LETTER_STEP +
      row * WORD_PAUSE,
  })),
);

const LAST_IMPACT = LETTERS[LETTERS.length - 1].impact;

/** How long a letter flies before it lands. */
export const FLIGHT = 0.5;

/** The words part to make room for the portrait. */
export const SPLIT = { start: LAST_IMPACT + 0.4, duration: 0.8 };
export const PORTRAIT = { start: LAST_IMPACT + 0.45, duration: 1.3 };
export const NAME_AT = PORTRAIT.start + 1.0;
export const EXIT_AT = NAME_AT + 2.2;
/** Length of the cross-fade into the site. */
export const EXIT_FADE = 0.9;

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const progress = (t: number, start: number, duration: number) =>
  clamp01((t - start) / duration);
export const easeOutCubic = (x: number) => 1 - (1 - x) ** 3;
export const easeInOutCubic = (x: number) =>
  x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
