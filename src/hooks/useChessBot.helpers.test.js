import { describe, expect, test } from "bun:test";
import {
  createNextRequestId,
  createResetAnalysisTrackingState,
  isFenBoundRequestFresh,
  isLatestRequest,
} from "./useChessBot.helpers";

describe("useChessBot helpers", () => {
  test("increments request ids monotonically", () => {
    expect(createNextRequestId(0)).toBe(1);
    expect(createNextRequestId(4)).toBe(5);
  });

  test("marks only the latest request as fresh", () => {
    expect(isLatestRequest(5, 5)).toBe(true);
    expect(isLatestRequest(4, 5)).toBe(false);
  });

  test("requires both the latest request id and matching fen", () => {
    expect(
      isFenBoundRequestFresh({
        requestId: 7,
        latestRequestId: 7,
        requestedFen: "fen-a",
        currentFen: "fen-a",
      }),
    ).toBe(true);

    expect(
      isFenBoundRequestFresh({
        requestId: 6,
        latestRequestId: 7,
        requestedFen: "fen-a",
        currentFen: "fen-a",
      }),
    ).toBe(false);

    expect(
      isFenBoundRequestFresh({
        requestId: 7,
        latestRequestId: 7,
        requestedFen: "fen-a",
        currentFen: "fen-b",
      }),
    ).toBe(false);
  });

  test("returns cleared tracking state for analysis resets", () => {
    expect(createResetAnalysisTrackingState()).toEqual({
      lastAnalyzedFen: null,
      pendingForcedAnalyze: null,
    });
  });
});
