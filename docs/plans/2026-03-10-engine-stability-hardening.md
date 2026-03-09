# Engine Stability Hardening Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Harden analysis, hint, and AI move flows so stale engine responses do not corrupt the current board state and engine tracking resets correctly after game resets or position loads.

**Architecture:** Keep the existing hook-driven architecture in `useChessBot`, but introduce a minimal request freshness guard plus a shared reset path for analysis trackers. Add focused Bun regression tests around the pure freshness/reset helpers rather than attempting DOM-level hook tests in the current repo setup.

**Tech Stack:** React 19, Zustand, Bun test, TypeScript, chess.js

---

### Task 1: Add regression tests for stale engine response guards

**Files:**

- Create: `src/hooks/useChessBot.helpers.test.js`
- Create: `src/hooks/useChessBot.helpers.ts`

**Step 1: Write the failing test**

Add tests for:

- analysis result is ignored when request token is stale
- AI move is ignored when board FEN changed while request was in flight
- reset helper clears last analyzed FEN and queued analysis state

**Step 2: Run test to verify it fails**

Run: `bun test src/hooks/useChessBot.helpers.test.js`
Expected: FAIL because helper module does not exist yet.

**Step 3: Write minimal implementation**

Create a small helper module that:

- creates monotonically increasing request ids
- checks whether a response still belongs to the latest request
- checks whether a move result still matches the original FEN
- returns a clean reset state for analysis tracking refs

**Step 4: Run test to verify it passes**

Run: `bun test src/hooks/useChessBot.helpers.test.js`
Expected: PASS

**Step 5: Commit**

```bash
git add src/hooks/useChessBot.helpers.ts src/hooks/useChessBot.helpers.test.js
git commit -m "test: cover engine request freshness helpers"
```

### Task 2: Apply request freshness guards in `useChessBot`

**Files:**

- Modify: `src/hooks/useChessBot.ts`
- Test: `src/hooks/useChessBot.helpers.test.js`

**Step 1: Write/extend the failing test**

Add at least one more regression around reset behavior if a helper gap appears during integration.

**Step 2: Run test to verify it fails**

Run: `bun test src/hooks/useChessBot.helpers.test.js`
Expected: FAIL for the uncovered case.

**Step 3: Write minimal implementation**

Update the hook to:

- assign request ids to analyze/hint/bot-move flows
- ignore stale async responses before mutating React state
- prevent AI from applying a move if the board FEN changed
- reset analysis refs when starting a new game, undoing, loading FEN/PGN, or clearing state

**Step 4: Run tests to verify they pass**

Run: `bun test`
Expected: PASS

**Step 5: Commit**

```bash
git add src/hooks/useChessBot.ts src/hooks/useChessBot.helpers.ts src/hooks/useChessBot.helpers.test.js
git commit -m "fix: harden engine request handling"
```

### Task 3: Verify and integrate the tab persistence fix commit

**Files:**

- Modify: `src/components/TabSystem.tsx`
- Modify: `src/stores/useTabsStore.ts`
- Create: `src/stores/useTabsStore.test.js`

**Step 1: Verify current regression coverage**

Run: `bun test src/stores/useTabsStore.test.js`
Expected: PASS

**Step 2: Verify project gates**

Run:

- `bun test`
- `bun run lint`
- `bunx oxfmt --check .`
- `bunx tsc -b`
- `bun run build`

Expected: all commands pass

**Step 3: Commit verified tab persistence fix**

```bash
git add src/components/TabSystem.tsx src/stores/useTabsStore.ts src/stores/useTabsStore.test.js docs/plans/2026-03-10-engine-stability-hardening.md
git commit -m "fix: persist active tab across refresh"
```
