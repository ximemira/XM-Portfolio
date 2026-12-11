/** WCAG 2.x contrast helpers. Pure functions plus one browser helper to resolve CSS tokens to rgb. */

export type Rgb = readonly [number, number, number];

/** Parses the `rgb(r, g, b)` / `rgba(...)` strings browsers return from getComputedStyle. */
export function parseRgb(css: string): Rgb {
  const match = css.match(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/);
  if (!match) throw new Error(`Cannot parse colour: ${css}`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function channel(value: number): number {
  const s = value / 255;
  return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance([r, g, b]: Rgb): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const [light, dark] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

export function toHex([r, g, b]: Rgb): string {
  return '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('');
}

/** Browser only: resolves a CSS value such as `var(--mint)` to an rgb color. */
export function resolveColor(cssValue: string): Rgb {
  const probe = document.createElement('span');
  probe.style.color = cssValue;
  document.body.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return parseRgb(resolved);
}
