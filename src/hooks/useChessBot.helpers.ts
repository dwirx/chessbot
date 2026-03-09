export interface PendingAnalyzeOptions {
  force?: boolean;
  fen?: string;
  silent?: boolean;
  forceArrows?: boolean;
}

export const createNextRequestId = (currentRequestId: number): number =>
  currentRequestId + 1;

export const isLatestRequest = (
  requestId: number,
  latestRequestId: number,
): boolean => requestId === latestRequestId;

export const isFenBoundRequestFresh = ({
  requestId,
  latestRequestId,
  requestedFen,
  currentFen,
}: {
  requestId: number;
  latestRequestId: number;
  requestedFen: string;
  currentFen: string;
}): boolean =>
  isLatestRequest(requestId, latestRequestId) && requestedFen === currentFen;

export const createResetAnalysisTrackingState = (): {
  lastAnalyzedFen: null;
  pendingForcedAnalyze: PendingAnalyzeOptions | null;
} => ({
  lastAnalyzedFen: null,
  pendingForcedAnalyze: null,
});
