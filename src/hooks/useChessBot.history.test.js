import { describe, expect, test } from "bun:test";
import {
  clearRedoStack,
  consumeRedoMove,
  pushRedoMove,
  shouldContinueHistoryTraversal,
} from "./useChessBot.history";

describe("useChessBot redo history", () => {
  test("pushes each undone move to the front of the redo stack", () => {
    const redoStack = pushRedoMove(["Nf3"], "e5");
    expect(redoStack).toEqual(["e5", "Nf3"]);
  });

  test("consumes redo moves in last-undone-first-redone order", () => {
    const outcome = consumeRedoMove(["e5", "Nf3"]);
    expect(outcome).toEqual({
      move: "e5",
      remaining: ["Nf3"],
    });
  });

  test("returns null when redo stack is empty", () => {
    expect(consumeRedoMove([])).toEqual({
      move: null,
      remaining: [],
    });
  });

  test("clears redo stack after a fresh move", () => {
    expect(clearRedoStack(["e5", "Nf3"])).toEqual([]);
  });

  test("continues undo or redo until the turn returns to the human player in human-vs-ai", () => {
    expect(
      shouldContinueHistoryTraversal({
        mode: "human-vs-ai",
        analysisMode: false,
        humanColor: "white",
        currentTurn: "b",
        remainingCount: 1,
      }),
    ).toBe(true);
  });

  test("does not auto-traverse history outside human-vs-ai play mode", () => {
    expect(
      shouldContinueHistoryTraversal({
        mode: "human-vs-human",
        analysisMode: false,
        humanColor: "white",
        currentTurn: "b",
        remainingCount: 1,
      }),
    ).toBe(false);
    expect(
      shouldContinueHistoryTraversal({
        mode: "human-vs-ai",
        analysisMode: true,
        humanColor: "white",
        currentTurn: "b",
        remainingCount: 1,
      }),
    ).toBe(false);
  });
});
