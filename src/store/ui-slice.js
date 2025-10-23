import { createSlice } from "@reduxjs/toolkit";

const initialUiState = { cartIsVisible: false, notification: null };
const uiSlice = createSlice({
  name: "ui",
  initialState: initialUiState,
  reducers: {
    toggle(state) {
      state.cartIsVisible = !state.cartIsVisible;
    },
    showNotification(state, action) {
      state.notification = {
        title: action.payload.title,
        message: action.payload.message,
        status: action.payload.status,//pending, success, error
      };
    },
    hideNotification(state) {
      state.notification = null;
    },

  },
});
export const uiActions = uiSlice.actions;

export default uiSlice.reducer;
