import { describe, it, expect } from 'vitest';
import { getWrappedOffset, getCardTransform } from './carouselMath';

describe('GSAP Vertical Carousel Math', () => {
  it('wraps circular offsets symmetrically across loop boundaries', () => {
    expect(getWrappedOffset(0, 0, 20)).toBe(0);
    expect(getWrappedOffset(1, 0, 20)).toBe(1);
    expect(getWrappedOffset(19, 0, 20)).toBe(-1);
    expect(getWrappedOffset(18, 0, 20)).toBe(-2);
    expect(getWrappedOffset(0, 19, 20)).toBe(1);
  });

  it('handles small filtered lists cleanly without negative wrap artifacts', () => {
    expect(getWrappedOffset(0, 0, 3)).toBe(0);
    expect(getWrappedOffset(1, 0, 3)).toBe(1);
    expect(getWrappedOffset(2, 0, 3)).toBe(-1);
  });

  it('places the active centered card at full scale, full opacity, yPercent 0, zIndex 100', () => {
    const center = getCardTransform(0);
    expect(center).toEqual({
      yPercent: 0,
      scale: 1,
      opacity: 1,
      zIndex: 100,
      visible: true,
    });
  });

  it('scales and positions adjacent cards symmetrically above and below center', () => {
    const below = getCardTransform(1);
    const above = getCardTransform(-1);

    expect(below.yPercent).toBe(52);
    expect(above.yPercent).toBe(-52);
    expect(below.scale).toBeCloseTo(above.scale, 5);
    expect(below.scale).toBeLessThan(1);
    expect(below.scale).toBeGreaterThan(0.5);
    expect(below.opacity).toBeCloseTo(above.opacity, 5);
    expect(below.zIndex).toBeLessThan(100);
    expect(below.visible).toBe(true);
  });

  it('hides distant off-stage cards cleanly', () => {
    const far = getCardTransform(5);
    expect(far.visible).toBe(false);
    expect(far.opacity).toBe(0);
  });
});
