import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// ✅ Type User cohérent avec ton modèle Mongoose
export interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: string; // ✅ ajout pour l’image de profil
}

export interface AuthState {
  isAuthenticated: boolean;
  currentUser: User | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  currentUser: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.currentUser = null;
    },
  },
});

// ✅ Export des actions
export const { setAuthenticated, setCurrentUser, logout } = authSlice.actions;

// ✅ Export du reducer
export default authSlice.reducer;
