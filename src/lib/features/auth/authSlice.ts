import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Type User compatible avec Cognito/Google
export type User = {
  id: string;  // ⚠️ string pour correspondre à sub de Cognito/Google
  name: string;
  email: string;
  picture?: string;
  [key: string]: any;
};

export interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
}

// Initial state avec persistance locale
const initialState: AuthState = {
  isAuthenticated: false,
  currentUser:
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("currentUser") as string) || null
      : null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    removeCurrentUser: (state) => {
      state.currentUser = null;
      localStorage.removeItem("currentUser");
    },
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
      if (action.payload) {
        localStorage.setItem("currentUser", JSON.stringify(action.payload));
      } else {
        localStorage.removeItem("currentUser");
      }
    },
  },
});

export const { setAuthenticated, removeCurrentUser, setCurrentUser } =
  authSlice.actions;

export default authSlice.reducer;
