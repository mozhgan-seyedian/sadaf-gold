
import { configureStore } from '@reduxjs/toolkit';

import cartReducer from './features/cart/cartSlice';
import authReducer from './features/auth/authSlice';
import messageReducer from './features/message/messageSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      cart: cartReducer,
      auth: authReducer,
      message: messageReducer,
    },
  });
};
