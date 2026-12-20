const E24 = [100, 110, 120, 130, 150, 160, 180, 200, 220, 240, 270, 300, 330, 360, 390, 430, 470, 510, 560, 620, 680, 750, 820, 910];
// E192 contains every E96 value. The standard lists 920 where the formula gives 919.
const E192 = Array.from({ length: 192 }, (_, i) => Math.round(100 * 10 ** (i / 192))).map((value) => (value === 919 ? 920 : value));
const STANDARD = new Set([...E24, ...E192]);

/** True when a three-digit value is in the E24, E96 or E192 series. */
export const isStandardValue = (value: number) => STANDARD.has(value);
