export const MAX_VISIBLE_DISTANCE = 3.2;

/**
 * Computes shortest circular signed offset of card `index` relative to continuous `progress`.
 */
export function getWrappedOffset(index, progress, count) {
  if (count <= 0) return 0;
  let delta = (((index - progress) % count) + count) % count;
  if (delta > count / 2) {
    delta -= count;
  }
  return delta;
}

/**
 * Maps a continuous circular offset to the GSAP vertical carousel depth curve
 * (centered full-scale card with symmetrical scaled cards above/below).
 */
export function getCardTransform(delta) {
  const absDelta = Math.abs(delta);
  if (absDelta >= MAX_VISIBLE_DISTANCE) {
    return {
      yPercent: delta > 0 ? 160 : -160,
      scale: 0.25,
      opacity: 0,
      zIndex: 1,
      visible: false,
    };
  }

  const normalized = 1 - absDelta / MAX_VISIBLE_DISTANCE;
  const eased = normalized * normalized;

  return {
    yPercent: delta * 52,
    scale: 0.28 + 0.72 * eased,
    opacity: eased,
    zIndex: Math.round(10 + 90 * eased),
    visible: true,
  };
}
