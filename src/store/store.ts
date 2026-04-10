import { configureStore } from "@reduxjs/toolkit";
import { appSliceReducer } from "./slices/app-slice";

export const makeStore = () => {
  return configureStore({
    reducer: appSliceReducer,
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
