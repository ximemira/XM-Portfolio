import { describe, expect, it } from 'vitest';
import { contrastRatio, parseRgb, toHex } from './contrast';

describe('contrast helpers', () => {
  it('parses browser rgb strings', () => {
    expect(parseRgb('rgb(64, 255, 192)')).toEqual([64, 255, 192]);
    expect(parseRgb('rgba(16, 16, 16, 1)')).toEqual([16, 16, 16]);
  });

  it('matches the WCAG reference values', () => {
    expect(contrastRatio([0, 0, 0], [255, 255, 255])).toBeCloseTo(21, 5);
    expect(contrastRatio([255, 255, 255], [255, 255, 255])).toBeCloseTo(1, 5);
  });

  it('confirms the brand rules: ink passes on mint and yellow, white does not', () => {
    const ink = [16, 16, 16] as const;
    const mint = [64, 255, 192] as const;
    const yellow = [255, 222, 3] as const;
    const white = [255, 255, 255] as const;
    expect(contrastRatio(ink, mint)).toBeGreaterThan(4.5);
    expect(contrastRatio(ink, yellow)).toBeGreaterThan(4.5);
    expect(contrastRatio(white, mint)).toBeLessThan(3);
    expect(contrastRatio(white, yellow)).toBeLessThan(3);
  });

  it('formats hex', () => {
    expect(toHex([64, 255, 192])).toBe('#40ffc0');
  });
});
