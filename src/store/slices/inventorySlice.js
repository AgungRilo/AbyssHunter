import { createSlice } from '@reduxjs/toolkit';
import { EQUIPMENT_SLOTS } from '../../utils/gameCalculations';

const emptyEquipped = Object.fromEntries(EQUIPMENT_SLOTS.map(s => [s, null]));

const initialState = {
  items: [],
  equipped: { ...emptyEquipped },
  capacity: 80,
  sortMode: 'recent',
};

const RARITY_ORDER = { mythic: 0, legendary: 1, epic: 2, rare: 3, common: 4 };

const inventorySlice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {
    addItem(state, { payload: item }) {
      if (state.items.length >= state.capacity) {
        // Remove oldest common item to make room
        const oldIdx = [...state.items]
          .map((it, i) => ({ it, i }))
          .filter(({ it }) => it.rarity === 'common' && !Object.values(state.equipped).includes(it.id))
          .sort((a, b) => a.it.acquiredAt - b.it.acquiredAt)[0]?.i;
        if (oldIdx !== undefined) state.items.splice(oldIdx, 1);
        else return;
      }
      state.items.push(item);
    },
    addItems(state, { payload: items }) {
      for (const item of items) {
        if (state.items.length >= state.capacity) break;
        state.items.push(item);
      }
    },
    removeItem(state, { payload: id }) {
      for (const slot of EQUIPMENT_SLOTS) {
        if (state.equipped[slot] === id) state.equipped[slot] = null;
      }
      state.items = state.items.filter(i => i.id !== id);
    },
    equipItem(state, { payload: id }) {
      const item = state.items.find(i => i.id === id);
      if (!item || !item.slot) return;
      const slot = item.slot;
      // Unequip current
      const prev = state.equipped[slot];
      if (prev === id) {
        state.equipped[slot] = null;
        return;
      }
      state.equipped[slot] = id;
    },
    unequipSlot(state, { payload: slot }) {
      state.equipped[slot] = null;
    },
    setSortMode(state, { payload }) {
      state.sortMode = payload;
    },
    updateItemRefine(state, { payload: { id, newLevel } }) {
      const item = state.items.find(i => i.id === id);
      if (item) item.refineLevel = newLevel;
    },
    clearInventory(state) {
      state.items = [];
      state.equipped = { ...emptyEquipped };
    },
  },
});

export const {
  addItem, addItems, removeItem, equipItem, unequipSlot,
  setSortMode, updateItemRefine, clearInventory,
} = inventorySlice.actions;

export function selectSortedItems(state) {
  const { items, sortMode } = state.inventory;
  const arr = [...items];
  if (sortMode === 'rarity') {
    arr.sort((a, b) => (RARITY_ORDER[a.rarity] ?? 5) - (RARITY_ORDER[b.rarity] ?? 5));
  } else if (sortMode === 'name') {
    arr.sort((a, b) => a.name.localeCompare(b.name));
  } else {
    arr.sort((a, b) => (b.acquiredAt || 0) - (a.acquiredAt || 0));
  }
  return arr;
}

export default inventorySlice.reducer;
