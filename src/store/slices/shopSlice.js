import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  slots: [],
  refreshCost: 10,
  refreshCount: 0,
};

const shopSlice = createSlice({
  name: 'shop',
  initialState,
  reducers: {
    setSlots(state, { payload }) {
      state.slots = payload;
    },
    removeSlot(state, { payload: shopId }) {
      state.slots = state.slots.filter(s => s.shopId !== shopId);
    },
    incrementRefresh(state) {
      state.refreshCount += 1;
      state.refreshCost = Math.round(10 * Math.pow(1.5, state.refreshCount));
    },
    resetShop(state) {
      state.slots = [];
      state.refreshCost = 10;
      state.refreshCount = 0;
    },
  },
});

export const { setSlots, removeSlot, incrementRefresh, resetShop } = shopSlice.actions;
export default shopSlice.reducer;
