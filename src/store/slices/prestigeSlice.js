import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  prestigeCount: 0,
  soulPoints: 0,
  totalSoulPoints: 0,
  soulTree: {
    expBonus: 0,
    dropRate: 0,
    damageBonus: 0,
    merchantLuck: 0,
    hpBonus: 0,
    goldBonus: 0,
  },
};

const SOUL_TREE_COSTS = {
  expBonus: [5, 10, 20, 40],
  dropRate: [5, 10, 20, 40],
  damageBonus: [5, 10, 20, 40],
  merchantLuck: [5, 10, 20, 40],
  hpBonus: [5, 10, 20, 40],
  goldBonus: [5, 10, 20, 40],
};

const MAX_NODE_LEVEL = 4;

const prestigeSlice = createSlice({
  name: 'prestige',
  initialState,
  reducers: {
    doPrestige(state, { payload: soulPointsEarned }) {
      state.prestigeCount += 1;
      state.soulPoints += soulPointsEarned;
      state.totalSoulPoints += soulPointsEarned;
    },
    unlockNode(state, { payload: nodeId }) {
      const level = state.soulTree[nodeId];
      if (level >= MAX_NODE_LEVEL) return;
      const cost = SOUL_TREE_COSTS[nodeId]?.[level];
      if (cost === undefined || state.soulPoints < cost) return;
      state.soulPoints -= cost;
      state.soulTree[nodeId] = level + 1;
    },
  },
});

export const { doPrestige, unlockNode } = prestigeSlice.actions;
export const SOUL_COSTS = SOUL_TREE_COSTS;
export default prestigeSlice.reducer;
