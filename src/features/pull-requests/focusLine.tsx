'use client';

import { createContext, useContext } from 'react';
import type { DiffRow } from './splitDiff';

export interface FocusLine {
  path: string;
  line: number;
}

export const FOCUS_LINE_ATTR = 'data-focus-line';

export const FocusLineContext = createContext<FocusLine | null>(null);

export function useFocusLine(): FocusLine | null {
  return useContext(FocusLineContext);
}

export function useFocusRow(filename: string, rows: DiffRow[]): number {
  const focus = useFocusLine();
  if (focus?.path !== filename) return -1;
  return rows.findIndex((row) => row.right?.line === focus.line);
}

export function lineFromHash(hash: string): number | null {
  const match = hash.match(/^#L(\d+)(?:-L?\d+)?$/);
  return match?.[1] ? Number(match[1]) : null;
}
