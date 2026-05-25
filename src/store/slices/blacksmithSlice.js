import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedItemId: null,
  lastResult: null, // 'success' | 'fail' | 'downgrade'
};

const blacksmithSlice = createSlice({
  name: 'blacksmith',
  initialState,
  reducers: {
    selectItemForRefine(state, { payload: id }) {
      state.selectedItemId = id;
      state.lastResult = null;
    },
    setRefineResult(state, { payload }) {
      state.lastResult = payload;
    },
    clearSelected(state) {
      state.selectedItemId = null;
      state.lastResult = null;
    },
  },
});

export const { selectItemForRefine, setRefineResult, clearSelected } = blacksmithSlice.actions;
export default blacksmithSlice.reducer;
