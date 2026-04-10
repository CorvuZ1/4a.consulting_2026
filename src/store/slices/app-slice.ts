// features/timer/timerSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  isTimerFinish: boolean;
}

const initialState: AppState = {
  isTimerFinish: false,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setIsTimerDone: (state, action: PayloadAction<boolean>) => {
      state.isTimerFinish = action.payload;
    },
  },
});

export const { setIsTimerDone } = appSlice.actions;
export const appSliceReducer = appSlice.reducer;
