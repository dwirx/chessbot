import type { Chess, Square } from "chess.js";

export const getLegalMoveToSquare = (
  chess: Chess,
  from: Square,
  to: Square,
) => {
  if (from === to) return null;
  const legalMoves = chess.moves({ square: from, verbose: true });
  return legalMoves.find((move) => move.to === to) ?? null;
};

export const canMoveToSquare = (chess: Chess, from: Square, to: Square) => {
  return getLegalMoveToSquare(chess, from, to) !== null;
};

export const getPromotionForMove = (
  chess: Chess,
  from: Square,
  to: Square,
): "q" | undefined => {
  const matchingMove = getLegalMoveToSquare(chess, from, to);
  return matchingMove?.promotion ? "q" : undefined;
};
