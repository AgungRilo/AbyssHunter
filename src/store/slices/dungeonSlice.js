import { createSlice } from '@reduxjs/toolkit';
import { DUNGEON_DATA } from '../../utils/gameCalculations';

const buildDungeons = () =>
  Object.fromEntries(
    Object.entries(DUNGEON_DATA).map(([id, d]) => [
      id,
      { id, currentFloor: 1, maxReachedFloor: 0, unlocked: id === 'forest' },
    ])
  );

const initialState = {
  dungeons: buildDungeons(),
  activeDungeon: null,
};

const dungeonSlice = createSlice({
  name: 'dungeon',
  initialState,
  reducers: {
    enterDungeon(state, { payload: id }) {
      if (!state.dungeons[id]) return;
      state.activeDungeon = id;
      state.dungeons[id].currentFloor = 1;
    },
    nextFloor(state) {
      const id = state.activeDungeon;
      if (!id) return;
      const d = state.dungeons[id];
      const maxFloors = DUNGEON_DATA[id].maxFloors;
      if (d.currentFloor < maxFloors) {
        d.currentFloor += 1;
        if (d.currentFloor > d.maxReachedFloor) d.maxReachedFloor = d.currentFloor;
      }
    },
    exitDungeon(state) {
      const id = state.activeDungeon;
      if (id) {
        const floor = state.dungeons[id].currentFloor;
        if (floor > state.dungeons[id].maxReachedFloor) {
          state.dungeons[id].maxReachedFloor = floor;
        }
      }
      state.activeDungeon = null;
    },
    unlockDungeon(state, { payload: id }) {
      if (state.dungeons[id]) state.dungeons[id].unlocked = true;
    },
    checkUnlocks(state, { payload: playerLevel }) {
      if (playerLevel >= 10 && state.dungeons.caverns) state.dungeons.caverns.unlocked = true;
      if (playerLevel >= 25 && state.dungeons.abyss) state.dungeons.abyss.unlocked = true;
    },
  },
});

export const { enterDungeon, nextFloor, exitDungeon, unlockDungeon, checkUnlocks } = dungeonSlice.actions;
export default dungeonSlice.reducer;
