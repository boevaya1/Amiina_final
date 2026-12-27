import {
  configureStore,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Product, User } from "../api/types";

interface CartItem {
  product: Product;
  quantity: number;
}

interface AppState {
  favorites: Product[];
  cart: CartItem[];
  user: User | null;
  isAuthenticated: boolean;
}

function loadShopState(): Pick<AppState, "favorites" | "cart"> {
  try {
    const saved = localStorage.getItem("blush-shop-state");

    if (saved) {
      return JSON.parse(saved) as Pick<AppState, "favorites" | "cart">;
    }
  } catch {
    // Если сохранённые данные повреждены, начнём с пустых списков.
  }

  return { favorites: [], cart: [] };
}

const initialState: AppState = {
  ...loadShopState(),
  user: null,
  isAuthenticated: Boolean(localStorage.getItem("blush_token")),
};

const shopSlice = createSlice({
  name: "shop",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<Product>) {
      const exists = state.favorites.some(
          (product) => product.id === action.payload.id
      );

      state.favorites = exists
          ? state.favorites.filter((product) => product.id !== action.payload.id)
          : [...state.favorites, action.payload];
    },

    addToCart(state, action: PayloadAction<Product>) {
      const item = state.cart.find(
          (line) => line.product.id === action.payload.id
      );

      if (item) item.quantity += 1;
      else state.cart.push({ product: action.payload, quantity: 1 });
    },

    changeCartQuantity(
        state,
        action: PayloadAction<{ id: number; quantity: number }>
    ) {
      const item = state.cart.find(
          (line) => line.product.id === action.payload.id
      );

      if (!item) return;

      if (action.payload.quantity <= 0) {
        state.cart = state.cart.filter(
            (line) => line.product.id !== action.payload.id
        );
      } else {
        item.quantity = action.payload.quantity;
      }
    },

    removeFromCart(state, action: PayloadAction<number>) {
      state.cart = state.cart.filter(
          (line) => line.product.id !== action.payload
      );
    },

    setUser(state, action: PayloadAction<User | null>) {
      state.user = action.payload;
      state.isAuthenticated = Boolean(action.payload);
    },

    logout(state) {
      localStorage.removeItem("blush_token");
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const {
  toggleFavorite,
  addToCart,
  changeCartQuantity,
  removeFromCart,
  setUser,
  logout,
} = shopSlice.actions;

export const store = configureStore({
  reducer: { shop: shopSlice.reducer },
});

store.subscribe(() => {
  const { favorites, cart } = store.getState().shop;
  localStorage.setItem("blush-shop-state", JSON.stringify({ favorites, cart }));
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;