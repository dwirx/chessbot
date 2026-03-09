# Performance And Redo Hardening Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Improve responsiveness on mobile and desktop, add reliable redo support, and reduce lag from heavy analysis UI updates.

**Architecture:** Keep the current hook-driven game state, but add explicit redo state management in `useChessBot`, defer non-critical heavy UI data in `ChessBot`, and memoize/render-gate expensive presentation components. Use helper-level regression tests for redo stack logic before wiring UI.

**Tech Stack:** React 19, TypeScript, Bun test, chess.js, react-chessboard

---

### Task 1: Add failing tests for redo stack helpers

**Files:**

- Create: `src/hooks/useChessBot.history.test.js`
- Create: `src/hooks/useChessBot.history.ts`

**Step 1: Write the failing test**

Cover:

- undo pushes the reverted SAN move onto redo stack
- a fresh move clears redo stack
- redo consumes the latest redo move in order
- reset helpers clear redo stack

**Step 2: Run test to verify it fails**

Run: `bun test src/hooks/useChessBot.history.test.js`
Expected: FAIL because helper module does not exist yet.

**Step 3: Write minimal implementation**

Create small pure helpers for redo stack transitions.

**Step 4: Run test to verify it passes**

Run: `bun test src/hooks/useChessBot.history.test.js`
Expected: PASS

### Task 2: Wire redo and state reset into `useChessBot`

**Files:**

- Modify: `src/hooks/useChessBot.ts`
- Test: `src/hooks/useChessBot.history.test.js`

**Step 1: Write/extend failing test**

Add one more helper-level regression if integration reveals a missing case.

**Step 2: Run test to verify it fails**

Run: `bun test src/hooks/useChessBot.history.test.js`
Expected: FAIL for the uncovered behavior.

**Step 3: Write minimal implementation**

Add:

- redo stack state
- `handleRedo`
- `canUndo` and `canRedo`
- clearing redo stack on new moves, new game, load FEN/PGN, reset flows

**Step 4: Run tests**

Run: `bun test`
Expected: PASS

### Task 3: Reduce render pressure in heavy UI paths

**Files:**

- Modify: `src/components/ChessBot.tsx`
- Modify: `src/components/ChessBoard.tsx`
- Modify: `src/components/GameControls.tsx`
- Modify: `src/components/AnalysisTimelineChart.tsx`

**Step 1: Add minimal behavior/test coverage if helper extraction is needed**

Prefer pure helper tests if logic is extracted.

**Step 2: Implement**

Apply targeted optimizations:

- defer heavy arrays with `useDeferredValue`
- use `startTransition` for non-urgent analysis graph updates if needed
- use refs instead of state for touch debounce in board interactions
- memoize expensive presentational components
- collapse or gate heavy analysis timeline on mobile by default
- add redo buttons to both quick actions and control panel

**Step 3: Verify**

Run:

- `bun test`
- `bun run lint`
- `bunx oxfmt --check .`
- `bunx tsc -b`
- `bun run build`

Expected: all pass
