import * as THREE from "three";
import { PORTRAIT_PHOTO } from "./portrait";

export const FOV = 32;
/** Space kept free at the top of a tall screen for the menu, in pixels. */
const MENU_PX = 84;

/** Where the hero stands, in world units, for the current screen shape. */
export function getLayout(widthPx: number, heightPx: number) {
  const aspect = widthPx / heightPx;
  const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  // Wide: the words part around the portrait. Tall: the words sit above it.
  const wide = aspect >= 1.15;
  const width = wide ? 8.8 : 6.6;
  const minHeight = wide ? 4.5 : 8.6;
  const distance = Math.max(minHeight / 2 / tan, width / 2 / tan / aspect);
  const viewHeight = 2 * distance * tan;
  const unitsPerPx = viewHeight / heightPx;
  const top = viewHeight / 2;
  const headUnits = wide ? 1.5 : 2.6;
  const portraitHeight = headUnits / PORTRAIT_PHOTO.headHeight;
  const above = PORTRAIT_PHOTO.hairTop * portraitHeight;
  const wordsTop = top - MENU_PX * unitsPerPx;
  // The photo is cut off at the waist, so its lower edge must never show.
  const hairY = Math.min(wide ? 1.5 : wordsTop - 1.7, -top + portraitHeight - above);
  const textY = wide ? hairY - 0.93 : wordsTop - 0.78;
  const px = (y: number) => (top - y) / unitsPerPx;
  return {
    wide,
    distance,
    /** Width of the two words together, before they part. */
    textWidth: wide ? 6.15 : 6.1,
    gap: 1.5,
    textY,
    portraitHeight,
    portraitWidth: portraitHeight * PORTRAIT_PHOTO.aspect,
    portraitY: hairY + above - portraitHeight / 2,
    /** For the text of the page, in pixels: where it starts, and how wide the words are. */
    copyTop: px(wide ? textY - 1.02 : hairY - headUnits - 0.75),
    copyWidth: wide ? 8.1 / unitsPerPx : widthPx,
  };
}

export type Layout = ReturnType<typeof getLayout>;
