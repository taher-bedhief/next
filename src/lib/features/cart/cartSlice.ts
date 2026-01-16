import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartItem {
  _id: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
  selectedColor?: string;
  selectedSize?: string;
}

export interface CartState {
  cartItems: CartItem[];
  wishlistItems: CartItem[];
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  selectedColor?: string;
  selectedSize?: string;
  total: number;
}

const initialState: CartState = {
  cartItems: [],
  wishlistItems: [],
  isCartOpen: false,
  isWishlistOpen: false,
  selectedColor: "",
  selectedSize: "",
  total: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // ✅ Ajouter au panier (ajout ou incrémentation)
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const item = action.payload;
      const existingItem = state.cartItems.find((i) => i._id === item._id);

      if (existingItem) {
        existingItem.quantity += item.quantity;
        if (item.selectedColor) existingItem.selectedColor = item.selectedColor;
        if (item.selectedSize) existingItem.selectedSize = item.selectedSize;
      } else {
        state.cartItems.push(item);
      }

      state.total = state.cartItems.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    // ✅ Supprimer du panier
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.cartItems = state.cartItems.filter((i) => i._id !== action.payload);
      state.total = state.cartItems.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    // ✅ Ouvrir/fermer le panier
    toggleCart: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },

    // ✅ Ajouter à la wishlist
    addToWishlist: (state, action: PayloadAction<CartItem>) => {
      const item = action.payload;
      const exists = state.wishlistItems.find((i) => i._id === item._id);
      if (!exists) {
        state.wishlistItems.push(item);
      }
    },

    // ✅ Supprimer de la wishlist
    removeFromWishlist: (state, action: PayloadAction<string>) => {
      state.wishlistItems = state.wishlistItems.filter(
        (i) => i._id !== action.payload
      );
    },

    // ✅ Ouvrir/fermer la wishlist
    toggleToWishlists: (state) => {
      state.isWishlistOpen = !state.isWishlistOpen;
    },

    // ✅ Changer la couleur sélectionnée
    handleColorChange: (state, action: PayloadAction<string>) => {
      state.selectedColor = action.payload;
    },

    // ✅ Changer la taille sélectionnée
    handleSizeChange: (state, action: PayloadAction<string>) => {
      state.selectedSize = action.payload;
    },

    // ✅ Incrémenter la quantité
    incrementQuantity: (state, action: PayloadAction<string>) => {
      const item = state.cartItems.find((i) => i._id === action.payload);
      if (item) {
        item.quantity += 1;
      }
      state.total = state.cartItems.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    // ✅ Décrémenter la quantité
    decrementQuantity: (state, action: PayloadAction<string>) => {
      const item = state.cartItems.find((i) => i._id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
      state.total = state.cartItems.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    // ✅ Vider le panier
    clearCart: (state) => {
      state.cartItems = [];
      state.total = 0;
    },

    // ✅ Nouvelle action : vider uniquement la wishlist
    clearWishlist: (state) => {
      state.wishlistItems = [];
    },

    // ✅ Nouvelle action : recalculer le total manuellement
    recalcTotal: (state) => {
      state.total = state.cartItems.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    // ✅ Nouvelle action : définir directement la quantité d’un produit
    setQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) => {
      const item = state.cartItems.find((i) => i._id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
      }
      state.total = state.cartItems.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    // ✅ Nouvelle action : déplacer un produit de la wishlist vers le panier
    moveWishlistToCart: (state, action: PayloadAction<string>) => {
      const item = state.wishlistItems.find((i) => i._id === action.payload);
      if (item) {
        const existingItem = state.cartItems.find((i) => i._id === item._id);
        if (existingItem) {
          existingItem.quantity += item.quantity;
        } else {
          state.cartItems.push(item);
        }
        state.wishlistItems = state.wishlistItems.filter(
          (i) => i._id !== action.payload
        );
        state.total = state.cartItems.reduce(
          (sum, i) => sum + i.price * i.quantity,
          0
        );
      }
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  toggleCart,
  addToWishlist,
  removeFromWishlist,
  toggleToWishlists,
  handleColorChange,
  handleSizeChange,
  incrementQuantity,
  decrementQuantity,
  clearCart,
  clearWishlist,       
  recalcTotal,         
  setQuantity,         
  moveWishlistToCart,  
} = cartSlice.actions;

export default cartSlice.reducer;
