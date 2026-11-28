import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: { notice: null },
  reducers: {
    showNotice: {
      reducer(state, action) {
        state.notice = action.payload;
      },
      prepare({ message, type = "info", action = null }) {
        return { payload: { id: Date.now(), message, type, action } };
      },
    },
    clearNotice(state) {
      state.notice = null;
    },
  },
});

export const { showNotice, clearNotice } = uiSlice.actions;
export default uiSlice.reducer;