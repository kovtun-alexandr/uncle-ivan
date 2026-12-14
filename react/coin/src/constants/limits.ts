export const LIMIT_OPTIONS = [10, 25, 50, 100] as const;
export type Limit = (typeof LIMIT_OPTIONS)[number];
export const DEFAULT_LIMIT: Limit = 10;

export const isLimit = (n: number): n is Limit =>
    LIMIT_OPTIONS.some((option) => option === n);