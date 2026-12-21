import { createSlice } from '@reduxjs/toolkit';

const MAX_QTY = 9;

const initialState = {
  items: [],
  ready: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    hydrateCart: (state, action) => {
      state.items = action.payload;
      state.ready = true;
    },

    add: (state, action) => {
      const { id, size, q = 1 } = action.payload;

      const found = state.items.find(
        (item) => item.id === id && item.s === size
      );

      if (found) {
        found.q = Math.min(MAX_QTY, found.q + q);
      } else {
        state.items.push({
          id,
          s: size,
          q: Math.min(MAX_QTY, Math.max(1, q)),
        });
      }
    },

    setQty: (state, action) => {
      const { id, size, q } = action.payload;

      const found = state.items.find(
        (item) => item.id === id && item.s === size
      );

      if (found) {
        found.q = Math.max(1, Math.min(MAX_QTY, q));
      }
    },

    remove: (state, action) => {
      const { id, size } = action.payload;

      state.items = state.items.filter(
        (item) => !(item.id === id && item.s === size)
      );
    },

    clear: (state) => {
      state.items = [];
    }
  },
});

export const {
  hydrateCart,
  add,
  setQty,
  remove,
  clear,
} = cartSlice.actions;

export default cartSlice.reducer;