import * as THREE from "three";
import { PORTRAIT_PHOTO } from "./portrait";

export const FOV = 32;
/** Space kept free at the top of a tall screen for the menu, in pixels. */
const MENU_PX = 92;

/** Where the home scene sits, in world units, for the current screen shape. */
export function getLayout(widthPx: number, heightPx: number) {
  const aspect = widthPx / heightPx;
  const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  // Wide: the words part around the portrait. Tall: the words sit above it.
  // The `wide` variant in index.css and the column width in Home.tsx use the same numbers.
  const wide = aspect >= 1.15;
  const width = wide ? 8.6 : 6.5;
  const minHeight = wide ? 4.5 : 8.6;
  const distance = Math.max(minHeight / 2 / tan, width / 2 / tan / aspect);
  const viewHeight = 2 * distance * tan;
  const unitsPerPx = viewHeight / heightPx;
  const wordsTop = viewHeight / 2 - MENU_PX * unitsPerPx;
  const hairY = wide ? 1.5 : wordsTop - 1.86;
  const portraitHeight = (wide ? 1.5 : 2.6) / PORTRAIT_PHOTO.headHeight;
  return {
    wide,
    distance,
    unitsPerPx,
    portraitHeight,
    portraitWidth: portraitHeight * PORTRAIT_PHOTO.aspect,
    portraitY: hairY + PORTRAIT_PHOTO.hairTop * portraitHeight - portraitHeight / 2,
    haloY: hairY - (wide ? 0.8 : 1.6),
    haloSize: wide ? 6 : 9,
    gap: 1.6,
    textY: wide ? hairY - 0.93 : wordsTop - 0.81,
    titleScale: wide ? 1.15 : 1,
  };
}

export type Layout = ReturnType<typeof getLayout>;
