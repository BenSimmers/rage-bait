/**
 * Utility function to pick a random element from an array.
 */
export const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];