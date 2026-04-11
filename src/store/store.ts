import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { appSliceReducer } from "./slices/app-slice";
import { tariffApi } from "./api/tariff-api";

const rootReducer = combineReducers({
  app: appSliceReducer,
  [tariffApi.reducerPath]: tariffApi.reducer,
});

export const makeStore = () => {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(tariffApi.middleware),
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
