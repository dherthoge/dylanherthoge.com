// Which option this server renders: A, B, or C. Set with PUBLIC_VARIANT when starting the dev server.
export type Variant = 'A' | 'B' | 'C';
const v = String(import.meta.env.PUBLIC_VARIANT ?? 'A').toUpperCase();
export const VARIANT: Variant = v === 'B' || v === 'C' ? v : 'A';
