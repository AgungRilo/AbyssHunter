import { createSlice } from '@reduxjs/toolkit';
import { CLASS_DATA, calcExpToNext, calcPlayerHp } from '../../utils/gameCalculations';

const initialState = {
  selectedClass: null,
  name: 'Hunter',
  level: 1,
  exp: 0,
  expToNext: 100,
  hp: 100,
  maxHp: 100,
  gold: 200,
  fragments: 0,
  refineStones: 3,
  stats: { str: 5, agi: 5, int: 5, vit: 5, luck: 5 },
  baseClassHp: 100,
  totalKills: 0,
  totalFloors: 0,
  highestFloor: { forest: 0, caverns: 0, abyss: 0 },
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    selectClass(state, { payload: classId }) {
      const data = CLASS_DATA[classId];
      if (!data) return;
      state.selectedClass = classId;
      state.stats = { ...data.baseStats };
      state.baseClassHp = data.baseHp;
      state.maxHp = data.baseHp + data.baseStats.vit * 10 + 5;
      state.hp = state.maxHp;
      state.level = 1;
      state.exp = 0;
      state.expToNext = 100;
      state.gold = 200;
      state.fragments = 0;
      state.refineStones = 3;
      state.totalKills = 0;
      state.totalFloors = 0;
      state.highestFloor = { forest: 0, caverns: 0, abyss: 0 };
    },
    gainExp(state, { payload: { amount, equippedStats = {} } }) {
      state.exp += amount;
      while (state.exp >= state.expToNext) {
        state.exp -= state.expToNext;
        state.level += 1;
        state.expToNext = calcExpToNext(state.level);
        state.stats.str += 1 + Math.round(Math.random());
        state.stats.agi += 1 + Math.round(Math.random());
        state.stats.int += 1 + Math.round(Math.random());
        state.stats.vit += 1 + Math.round(Math.random());
        state.stats.luck += Math.round(Math.random());
        const newMaxHp = calcPlayerHp(state.stats.vit, state.level, equippedStats, state.baseClassHp);
        const hpGain = newMaxHp - state.maxHp;
        state.maxHp = newMaxHp;
        state.hp = Math.min(state.hp + hpGain, state.maxHp);
      }
    },
    gainGold(state, { payload }) {
      state.gold += payload;
    },
    spendGold(state, { payload }) {
      state.gold = Math.max(0, state.gold - payload);
    },
    gainFragments(state, { payload }) {
      state.fragments += payload;
    },
    spendFragments(state, { payload }) {
      state.fragments = Math.max(0, state.fragments - payload);
    },
    gainRefineStones(state, { payload }) {
      state.refineStones += payload;
    },
    spendRefineStones(state, { payload }) {
      state.refineStones = Math.max(0, state.refineStones - payload);
    },
    setHp(state, { payload }) {
      state.hp = Math.max(0, Math.min(payload, state.maxHp));
    },
    healFull(state) {
      state.hp = state.maxHp;
    },
    recalcMaxHp(state, { payload: equippedStats = {} }) {
      const newMax = calcPlayerHp(state.stats.vit, state.level, equippedStats, state.baseClassHp);
      state.maxHp = newMax;
      state.hp = Math.min(state.hp, newMax);
    },
    addKill(state) {
      state.totalKills += 1;
    },
    addFloor(state, { payload: dungeonId }) {
      state.totalFloors += 1;
      if (dungeonId && state.highestFloor[dungeonId] !== undefined) {
        // will be updated from dungeonSlice via thunk or directly
      }
    },
    updateHighestFloor(state, { payload: { dungeonId, floor } }) {
      if (state.highestFloor[dungeonId] < floor) {
        state.highestFloor[dungeonId] = floor;
      }
    },
    resetGame(state) {
      return { ...initialState };
    },
  },
});

export const {
  selectClass, gainExp, gainGold, spendGold, gainFragments, spendFragments,
  gainRefineStones, spendRefineStones, setHp, healFull, recalcMaxHp,
  addKill, addFloor, updateHighestFloor, resetGame,
} = playerSlice.actions;

export default playerSlice.reducer;
