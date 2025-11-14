import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

// Type RootState pour useSelector
export type RootState = ReturnType<typeof store.getState>;

// Type pour useDispatch
export type AppDispatch = typeof store.dispatch;
