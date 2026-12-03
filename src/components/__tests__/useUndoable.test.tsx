import { StrictMode } from "react";
import { renderHook, act } from "@testing-library/react";
import { useUndoable, COALESCE_MS } from "@/lib/useUndoable";

describe("useUndoable", () => {
  afterEach(() => vi.useRealTimers());

  test("set, undo and redo walk the history; a new set drops the redo branch", () => {
    const { result } = renderHook(() => useUndoable(0));
    expect(result.current.canUndo).toBe(false);
    act(() => result.current.set(1));
    act(() => result.current.set(2));
    expect(result.current.value).toBe(2);
    act(() => result.current.undo());
    expect(result.current.value).toBe(1);
    expect(result.current.canRedo).toBe(true);
    act(() => result.current.redo());
    expect(result.current.value).toBe(2);
    act(() => result.current.undo());
    act(() => result.current.set(9));
    expect(result.current.canRedo).toBe(false);
    act(() => result.current.undo());
    expect(result.current.value).toBe(1);
  });

  test("reset replaces the value and forgets the history", () => {
    const { result } = renderHook(() => useUndoable(0));
    act(() => result.current.set(1));
    act(() => result.current.reset(5));
    expect(result.current.value).toBe(5);
    expect(result.current.canUndo).toBe(false);
  });

  test("sets with the same key in quick succession are one undo step; a pause or another key starts a new one", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useUndoable(0));
    act(() => result.current.set(1, "drag"));
    act(() => result.current.set(2, "drag"));
    act(() => result.current.set(3, "drag"));
    act(() => result.current.undo());
    expect(result.current.value).toBe(0);
    act(() => result.current.redo());
    vi.advanceTimersByTime(COALESCE_MS + 1);
    act(() => result.current.set(4, "drag"));
    act(() => result.current.set(5, "other"));
    act(() => result.current.undo());
    expect(result.current.value).toBe(4);
    act(() => result.current.undo());
    expect(result.current.value).toBe(3);
  });

  test("values keep their identity through undo (a pristine preset stays recognisable)", () => {
    const a = { n: 1 };
    const { result } = renderHook(() => useUndoable(a));
    act(() => result.current.set({ n: 2 }));
    act(() => result.current.undo());
    expect(result.current.value).toBe(a);
  });

  test("setting the same value is not a step", () => {
    const { result } = renderHook(() => useUndoable(1));
    act(() => result.current.set(1));
    expect(result.current.canUndo).toBe(false);
  });

  test("a long pause inside a gesture (windowMs Infinity) stays one step; a new key is a new step", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useUndoable(0));
    act(() => result.current.set(1, "drag:1", Infinity));
    vi.advanceTimersByTime(10_000);
    act(() => result.current.set(2, "drag:1", Infinity));
    act(() => result.current.set(3, "drag:2", Infinity));
    act(() => result.current.undo());
    expect(result.current.value).toBe(2);
    act(() => result.current.undo());
    expect(result.current.value).toBe(0);
  });

  test("under Strict Mode (updaters run twice) the first keyed edit still has its undo entry", () => {
    const { result } = renderHook(() => useUndoable(0), { wrapper: StrictMode });
    act(() => result.current.set(1, "k"));
    expect(result.current.canUndo).toBe(true);
    act(() => result.current.undo());
    expect(result.current.value).toBe(0);
  });
});
