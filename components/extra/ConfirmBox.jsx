'use client';

import { useEffect, useId } from 'react';
import { btnOutline, btnSolid } from 'app/profile/ProfileUI';

export default function ConfirmBox({ title, description, successBtn, cancelBtn, onCancel, onConfirm, loading = false }) {
  const titleId = useId();

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onCancel?.();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onCancel]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div onClick={onCancel} className="absolute inset-0 bg-ink/50" aria-hidden="true" />

      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-[400px] rounded-[30px] bg-cream p-6 text-center shadow-[0_20px_60px_rgb(var(--color-ink)/.25)]"
      >
        <h2 id={titleId} className={`${description ? 'mb-1.5' : 'mb-6'} text-lg font-normal text-chocolate`}>
          {title}
        </h2>
        {description && <p className="mb-6 text-xs leading-[2] text-muted">{description}</p>}

        <div className="grid grid-cols-2 gap-3">
          <button type="button" autoFocus onClick={onCancel} className={btnOutline}>
            {cancelBtn}
          </button>
          <button type="button" onClick={onConfirm} disabled={loading} className={btnSolid}>
            {successBtn}
          </button>
        </div>
      </div>
    </div>
  );
}