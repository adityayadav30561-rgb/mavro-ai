import type { CSSProperties } from 'react';

/** CSS custom properties as a style object (the stagger index `--i`, a count `--n`). */
export const vars = (values: Record<string, string | number>) => values as CSSProperties;
