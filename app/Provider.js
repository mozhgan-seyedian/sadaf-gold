
'use client';

import { useEffect, useRef } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';

import { makeStore } from './redux/store';

import { hydrateCart } from './redux/features/cart/cartSlice';

import { hydrateAuth} from './redux/features/auth/authSlice'

import CartMessage from '../components/extra/CartMessage';

const cartKey = 'cart';
const authKey = 'authentication'

function AppInitializer({ children }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);
  const ready = useSelector((state) => state.cart.ready);

  useEffect(() => {
    // بازیابی سبد خرید
    try {
      const savedCart = localStorage.getItem(cartKey);
      const parsedCart = savedCart ? JSON.parse(savedCart) : [];

      dispatch(
        hydrateCart(Array.isArray(parsedCart) ? parsedCart : [])
      );
    } catch {
      dispatch(hydrateCart([]));
    }

    // بازیابی اطلاعات کاربر
    try {
      const savedAuth   = localStorage.getItem(authKey);
      const parsedAuth = savedAuth ? JSON.parse(savedAuth) : null;

      dispatch(hydrateAuth(parsedAuth));
    } catch {
      dispatch(hydrateAuth({}));
    }
  }, [dispatch]);

  useEffect(() => {
    if (!ready) return;

    try {
      localStorage.setItem(cartKey, JSON.stringify(items));
    } catch {
      // Storage unavailable or full
    }
  }, [items, ready]);

  return (
    <>
      {children}
      <CartMessage />
    </>
  );
}

export default function Providers({ children }) {
  const storeRef = useRef(null);

  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  return (
    <Provider store={storeRef.current}>
      <AppInitializer>
        {children}
      </AppInitializer>
    </Provider>
  );
}
