/**
 * The cut-out photo in the intro. The layout is sized from the head, so a waist-up photo
 * works too: point url at the new file and measure the three numbers from it.
 */
export const PORTRAIT_PHOTO = {
  url: "/profile/chit-naing-cutout.webp",
  /** Image width divided by its height. */
  aspect: 1,
  /** Space above the hair, as a fraction of the image height. */
  hairTop: 0.05,
  /** Hair to chin, as a fraction of the image height. */
  headHeight: 0.575,
};
