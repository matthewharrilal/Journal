/**
 * Temple OS-inspired "divine randomness" utilities
 * Implements Terry Davis's philosophy of unpredictable, lively computing
 */

/**
 * Get random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Get random float between min and max
 */
export function randomFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

/**
 * Get random element from array
 */
export function randomChoice<T>(array: T[]): T {
  return array[randomInt(0, array.length - 1)];
}

/**
 * Get random CGA color from palette
 */
export function randomCGAColor(): string {
  const colors = [
    'var(--cga-black)',
    'var(--cga-blue)',
    'var(--cga-green)',
    'var(--cga-cyan)',
    'var(--cga-red)',
    'var(--cga-magenta)',
    'var(--cga-brown)',
    'var(--cga-light-gray)',
    'var(--cga-dark-gray)',
    'var(--cga-light-blue)',
    'var(--cga-light-green)',
    'var(--cga-light-cyan)',
    'var(--cga-light-red)',
    'var(--cga-light-magenta)',
    'var(--cga-yellow)',
    'var(--cga-white)',
  ];
  return randomChoice(colors);
}

/**
 * Get random bright CGA color (excludes dark colors)
 */
export function randomBrightCGAColor(): string {
  const brightColors = [
    'var(--cga-light-blue)',
    'var(--cga-light-green)',
    'var(--cga-light-cyan)',
    'var(--cga-light-red)',
    'var(--cga-light-magenta)',
    'var(--cga-yellow)',
    'var(--cga-white)',
  ];
  return randomChoice(brightColors);
}

/**
 * Get random interval with jitter
 */
export function randomInterval(baseMs: number, jitterPercent: number = 0.3): number {
  const jitter = baseMs * jitterPercent;
  return randomInt(baseMs - jitter, baseMs + jitter);
}

/**
 * Weighted random choice (for spawn probabilities)
 */
export function weightedChoice<T>(items: T[], weights: number[]): T {
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let random = Math.random() * totalWeight;
  
  for (let i = 0; i < items.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return items[i];
    }
  }
  
  return items[items.length - 1];
}

/**
 * Generate unique ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Probability check (returns true X% of the time)
 */
export function probability(percent: number): boolean {
  return Math.random() * 100 < percent;
}
