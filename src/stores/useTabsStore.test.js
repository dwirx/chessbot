import { beforeEach, describe, expect, test } from "bun:test";
import { useTabsStore } from "./useTabsStore";

const createGameState = () => ({
  fen: "startpos",
  pgn: "",
  moveHistory: [],
  settings: {
    mode: "human-vs-ai",
    boardOrientation: "white",
    humanColor: "white",
    aiColor: "black",
    aiDepth: 10,
    aiEngine: "stockfish-online",
    analysisEngineMode: "safe",
    battleEnabled: false,
    battleOpponentEngine: "chess-api",
    showAnalysisArrows: true,
    wdlPolicyArrows: true,
    wdlShowAllArrowsDefault: true,
    autoAnalysis: false,
    analysisMode: false,
  },
  lastMove: null,
});

const createTab = (id, name) => ({
  id,
  name,
  gameState: createGameState(),
  timestamp: Date.now(),
});

describe("useTabsStore hydrateTabs", () => {
  beforeEach(() => {
    useTabsStore.setState({ tabs: [], activeTabId: "" });
  });

  test("restores the persisted active tab when it still exists", () => {
    const tabs = [createTab("tab-1", "Game 1"), createTab("tab-2", "Game 2")];

    useTabsStore.getState().hydrateTabs({
      tabs,
      activeTabId: "tab-2",
    });

    const state = useTabsStore.getState();
    expect(state.tabs).toEqual(tabs);
    expect(state.activeTabId).toBe("tab-2");
  });

  test("falls back to the first tab when persisted active tab is missing", () => {
    const tabs = [createTab("tab-1", "Game 1"), createTab("tab-2", "Game 2")];

    useTabsStore.getState().hydrateTabs({
      tabs,
      activeTabId: "tab-9",
    });

    expect(useTabsStore.getState().activeTabId).toBe("tab-1");
  });

  test("keeps supporting the legacy array-only storage format", () => {
    const tabs = [createTab("tab-1", "Game 1"), createTab("tab-2", "Game 2")];

    useTabsStore.getState().hydrateTabs(tabs);

    expect(useTabsStore.getState().activeTabId).toBe("tab-1");
  });
});
