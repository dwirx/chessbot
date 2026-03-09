export const getResponsiveBoardSize = ({
  screenWidth,
  screenHeight,
  containerWidth,
}: {
  screenWidth: number;
  screenHeight: number;
  containerWidth: number;
}): number => {
  const isLandscape = screenWidth > screenHeight;
  const availableWidth = Math.max(220, containerWidth - 12);

  let idealSize = 400;

  if (screenWidth < 480) {
    if (isLandscape) {
      idealSize = Math.min(screenHeight * 0.82, screenWidth * 0.45, 360);
    } else {
      idealSize = Math.min(screenWidth * 0.88, 340);
    }
  } else if (screenWidth < 768) {
    if (isLandscape) {
      idealSize = Math.min(screenHeight * 0.78, screenWidth * 0.5, 430);
    } else {
      idealSize = Math.min(screenWidth * 0.82, 410);
    }
  } else if (screenWidth < 1024) {
    idealSize = Math.min(screenWidth * 0.5, screenHeight * 0.65, 520);
  } else {
    idealSize = Math.min(screenWidth * 0.4, 600);
  }

  return Math.floor(Math.min(idealSize, availableWidth));
};

export const shouldAllowPieceDrag = ({
  arePiecesDraggable,
  allowAnyPieceDrag,
  pieceType,
  currentTurn,
}: {
  arePiecesDraggable: boolean;
  allowAnyPieceDrag: boolean;
  pieceType: string;
  currentTurn: "w" | "b";
}): boolean => {
  if (!arePiecesDraggable) return false;
  if (allowAnyPieceDrag) return true;
  return pieceType[0] === currentTurn;
};

export const shouldIgnoreRapidTouchTap = ({
  lastSquare,
  nextSquare,
  lastTouchTime,
  now,
  thresholdMs = 150,
}: {
  lastSquare: string | null;
  nextSquare: string;
  lastTouchTime: number;
  now: number;
  thresholdMs?: number;
}): boolean => lastSquare === nextSquare && now - lastTouchTime < thresholdMs;
