import { afterEach, describe, expect, test } from "bun:test";
import { ChessApiEngine } from "./chessApiEngine";

const originalFetch = globalThis.fetch;
const originalConsoleError = console.error;

describe("ChessApiEngine", () => {
  afterEach(() => {
    globalThis.fetch = originalFetch;
    console.error = originalConsoleError;
  });

  test("aborts stalled analysis requests so fallback can continue", async () => {
    console.error = () => {};
    globalThis.fetch = (_input, init) =>
      new Promise((_, reject) => {
        init?.signal?.addEventListener("abort", () => {
          reject(new DOMException("Request timed out", "AbortError"));
        });
      });

    const engine = new ChessApiEngine(10);
    const outcome = await Promise.race([
      engine
        .getAnalysis("8/8/8/8/8/8/8/8 w - - 0 1", 12)
        .then(() => "resolved")
        .catch((error) => (error instanceof Error ? error.name : "error")),
      new Promise((resolve) => setTimeout(() => resolve("pending"), 80)),
    ]);

    expect(outcome).not.toBe("pending");
    expect(outcome).toBe("AbortError");
  });
});
