import { createSlice } from "@reduxjs/toolkit";

// ✅ Définition du type de l'état
export interface SidebarState {
  isFilterOpen: boolean;
  isProfileNavOpen: boolean;
}

// ✅ État initial
const initialState: SidebarState = {
  isFilterOpen: false,
  isProfileNavOpen: false,
};

// ✅ Création du slice
const sidebarSlice = createSlice({
  name: "sidebar", // ⚠️ doit correspondre à la clé "sidebar" dans store.ts
  initialState,
  reducers: {
    toggleFilterOpen: (state) => {
      state.isFilterOpen = !state.isFilterOpen;
    },
    toggleProfileNav: (state) => {
      state.isProfileNavOpen = !state.isProfileNavOpen;
    },
  },
});

// ✅ Export des actions
export const { toggleFilterOpen, toggleProfileNav } = sidebarSlice.actions;

// ✅ Export du reducer
export default sidebarSlice.reducer;
