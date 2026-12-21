
'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { hideMessage } from '../../app/redux/features/message/messageSlice';

export default function CartMessage() {
  const dispatch = useDispatch();

  const { message, visible } = useSelector(
    (state) => state.message
  );

  useEffect(() => {
    if (!visible) return;

    const timer = setTimeout(() => {
      dispatch(hideMessage());
    }, 2200);

    return () => clearTimeout(timer);
  }, [visible, message, dispatch]);

  return (
    <div
      role="status"
      className={`pointer-events-none fixed left-1/2 z-[80] -translate-x-1/2 rounded-[30px] bg-ink px-5 py-3 text-xs text-cream transition duration-[250ms] bottom-[calc(96px+env(safe-area-inset-bottom))] sm:bottom-7 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'translate-y-5 opacity-0'
      }`}
    >
      {message}
    </div>
  );
}
