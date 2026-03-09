export const pushRedoMove = (
  redoStack: string[],
  sanMove: string,
): string[] => [sanMove, ...redoStack];

export const consumeRedoMove = (
  redoStack: string[],
): {
  move: string | null;
  remaining: string[];
} => ({
  move: redoStack[0] ?? null,
  remaining: redoStack.slice(1),
});

export const clearRedoStack = (_redoStack: string[]): string[] => [];

export const shouldContinueHistoryTraversal = ({
  mode,
  analysisMode,
  humanColor,
  currentTurn,
  remainingCount,
}: {
  mode: "human-vs-ai" | "ai-vs-ai" | "human-vs-human";
  analysisMode: boolean;
  humanColor: "white" | "black";
  currentTurn: "w" | "b";
  remainingCount: number;
}): boolean =>
  mode === "human-vs-ai" &&
  !analysisMode &&
  remainingCount > 0 &&
  currentTurn !== humanColor[0];
