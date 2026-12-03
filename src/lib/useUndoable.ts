"use client";
// State with undo / redo. `set` pushes the previous value on the history; `reset` replaces the
// value and forgets the history (use it for loading: a restored model is not an edit to undo).
// Values are kept by reference, so a pristine preset stays recognisable by identity after an undo.
// `set(v, key)`: consecutive sets with the same key within COALESCE_MS count as one step (a node
// drag fires a set per mouse move, and one undo should bring the node back, not one pixel).
import { useCallback, useMemo, useRef, useState } from "react";

export const COALESCE_MS = 600;
const LIMIT = 100;

interface History<T> {
  past: T[];
  present: T;
  future: T[];
}

export interface Undoable<T> {
  value: T;
  set: (next: T | ((prev: T) => T), key?: string) => void;
  reset: (next: T) => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export function useUndoable<T>(initial: T): Undoable<T> {
  const [h, setH] = useState<History<T>>({
    past: [],
    present: initial,
    future: [],
  });
  const last = useRef<{ key: string; at: number } | null>(null);

  const set = useCallback((next: T | ((prev: T) => T), key?: string) => {
    const now = Date.now();
    setH((cur) => {
      const value =
        typeof next === "function" ? (next as (p: T) => T)(cur.present) : next;
      if (Object.is(value, cur.present)) return cur;
      const merge =
        key !== undefined &&
        last.current?.key === key &&
        now - last.current.at < COALESCE_MS;
      last.current = key !== undefined ? { key, at: now } : null;
      if (merge) return { past: cur.past, present: value, future: [] };
      return {
        past: [...cur.past, cur.present].slice(-LIMIT),
        present: value,
        future: [],
      };
    });
  }, []);

  const reset = useCallback((next: T) => {
    last.current = null;
    setH({ past: [], present: next, future: [] });
  }, []);

  const undo = useCallback(() => {
    last.current = null;
    setH((cur) =>
      cur.past.length
        ? {
            past: cur.past.slice(0, -1),
            present: cur.past[cur.past.length - 1],
            future: [cur.present, ...cur.future],
          }
        : cur,
    );
  }, []);

  const redo = useCallback(() => {
    last.current = null;
    setH((cur) =>
      cur.future.length
        ? {
            past: [...cur.past, cur.present],
            present: cur.future[0],
            future: cur.future.slice(1),
          }
        : cur,
    );
  }, []);

  return useMemo(
    () => ({
      value: h.present,
      set,
      reset,
      undo,
      redo,
      canUndo: h.past.length > 0,
      canRedo: h.future.length > 0,
    }),
    [h, set, reset, undo, redo],
  );
}
