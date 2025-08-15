import { configureStore } from "@reduxjs/toolkit";
import { pingReducer } from "./slices/pingSlice";

export const store = configureStore({
  reducer: { ping: pingReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
