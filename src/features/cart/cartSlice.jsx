import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],  // each item: {id, title, price, quantity, totalPrice, image}
    cartTotal: 0
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(item => item.id === product.id);

      if (existingItem) {
        // Increase quantity & total price
        existingItem.quantity += 1;
        existingItem.totalPrice = existingItem.price * existingItem.quantity;
      } else {
        state.items.push({
          ...product,
          quantity: 1,
          totalPrice: product.price
        });
      }

      // Update cart total
      state.cartTotal = state.items.reduce((sum, item) => sum + item.totalPrice, 0);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
      state.cartTotal = state.items.reduce((sum, item) => sum + item.totalPrice, 0);
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.quantity += 1;
        item.totalPrice = item.price * item.quantity;
        state.cartTotal = state.items.reduce((sum, i) => sum + i.totalPrice, 0);
      }
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        item.totalPrice = item.price * item.quantity;
        state.cartTotal = state.items.reduce((sum, i) => sum + i.totalPrice, 0);
      }
    },

    clearCart: (state) => {
      state.items = [];
      state.cartTotal = 0;
    }
  }
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

