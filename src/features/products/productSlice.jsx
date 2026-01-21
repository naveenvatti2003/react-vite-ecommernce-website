import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    return await res.json();
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],           // all products
    filteredItems: [],   // searched products
    loading: false,
    error: null,
    searchTerm: ""
  },
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload.toLowerCase();

      if (state.searchTerm === "") {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(product =>
          product.title.toLowerCase().includes(state.searchTerm)
        );
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload; // initialize
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setSearchTerm } = productSlice.actions;
export default productSlice.reducer;
