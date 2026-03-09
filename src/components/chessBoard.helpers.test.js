import { describe, expect, test } from "bun:test";
import {
  getResponsiveBoardSize,
  shouldIgnoreRapidTouchTap,
  shouldAllowPieceDrag,
} from "./chessBoard.helpers";

describe("chessBoard helpers", () => {
  test("scales the board for narrow portrait mobile screens", () => {
    expect(
      getResponsiveBoardSize({
        screenWidth: 360,
        screenHeight: 740,
        containerWidth: 360,
      }),
    ).toBe(316);
  });

  test("caps the board size to the available container width", () => {
    expect(
      getResponsiveBoardSize({
        screenWidth: 1280,
        screenHeight: 800,
        containerWidth: 300,
      }),
    ).toBe(288);
  });

  test("allows all piece drags on touch devices when dragging is enabled", () => {
    expect(
      shouldAllowPieceDrag({
        arePiecesDraggable: true,
        allowAnyPieceDrag: true,
        pieceType: "bP",
        currentTurn: "w",
      }),
    ).toBe(true);
  });

  test("limits desktop drags to the side to move", () => {
    expect(
      shouldAllowPieceDrag({
        arePiecesDraggable: true,
        allowAnyPieceDrag: false,
        pieceType: "wK",
        currentTurn: "w",
      }),
    ).toBe(true);

    expect(
      shouldAllowPieceDrag({
        arePiecesDraggable: true,
        allowAnyPieceDrag: false,
        pieceType: "bK",
        currentTurn: "w",
      }),
    ).toBe(false);
  });

  test("blocks dragging completely when dragging is disabled", () => {
    expect(
      shouldAllowPieceDrag({
        arePiecesDraggable: false,
        allowAnyPieceDrag: true,
        pieceType: "wQ",
        currentTurn: "w",
      }),
    ).toBe(false);
  });

  test("ignores only rapid duplicate taps on the same square", () => {
    expect(
      shouldIgnoreRapidTouchTap({
        lastSquare: "e2",
        nextSquare: "e2",
        lastTouchTime: 100,
        now: 180,
      }),
    ).toBe(true);

    expect(
      shouldIgnoreRapidTouchTap({
        lastSquare: "e2",
        nextSquare: "e4",
        lastTouchTime: 100,
        now: 180,
      }),
    ).toBe(false);
  });
});
