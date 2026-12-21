'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '@/app/redux/features/auth/authSlice';
import { fa } from '@/lib/format';
import { Shield } from 'lucide-react';

const codeLength = 5;
const timer = 60;

const toEn = (s) =>
  s
    .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

const formatTime = (sec) => {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
};

export default function VerifyPage() {
  return (
    <Suspense fallback={<main className="min-h-[60vh]" />}>
      <VerifyForm />
    </Suspense>
  );
}

function VerifyForm() {
  const router  = useRouter();
  const phone   = useSearchParams().get('phone') || '';
  const [digits, setDigits] = useState(Array(codeLength).fill(''));
  const [error, setError]   = useState('');
  const [loading, setLoading]   = useState(false);
  const [endAt, setEndAt] = useState(null);
  const [left, setLeft]   = useState(timer);
  const inputs    = useRef([]);
  const dispatch  = useDispatch();

  // بدون شماره، به صفحه ورود برگرد
  useEffect(() => {
    if (!/^09\d{9}$/.test(phone)) router.replace('/login');
  }, [phone, router]);

  // تایمر ۲ دقیقه‌ای (بر پایه زمان پایان، تا با بسته‌شدن تب یا کندی مرورگر اشتباه نشود)
  useEffect(() => setEndAt(Date.now() + timer * 1000), []);
  useEffect(() => {
    if (!endAt) return;
    const tick = () => setLeft(Math.max(0, Math.ceil((endAt - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [endAt]);

  const code = digits.join('');
  const expired = left === 0;

  const setAt = (i, value) =>
    setDigits((prev) => {
      const next = [...prev];
      next[i] = value;
      return next;
    });

  const onChange = (i, e) => {
    const v = toEn(e.target.value).replace(/\D/g, '').slice(-1);
    setError('');
    setAt(i, v);
    if (v && i < codeLength - 1) inputs.current[i + 1]?.focus();
  };

  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) inputs.current[i - 1]?.focus();
  };

  const onPaste = (e) => {
    const text = toEn(e.clipboardData.getData('text')).replace(/\D/g, '').slice(0, codeLength);
    if (!text) return;
    e.preventDefault();
    setError('');
    setDigits(Array.from({ length: codeLength }, (_, i) => text[i] || ''));
    inputs.current[Math.min(text.length, codeLength - 1)]?.focus();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (expired) return setError('زمان کد تمام شده است. کد جدید دریافت کنید.');
    if (code.length < codeLength) return setError('کد تأیید را کامل وارد کنید.');
    setLoading(true);
    try {
      const authData = {
        token: "eyJhbGciOieyJhbGciOieyJhbGciOieyJhbGciOi",
        expiresAt: Date.now() + 24 * 60 * 60 * 1000,
        user: {
          id: "u-123",
          firstName: "سارا",
          lastName: "احمدی"
        }
      };
      
      localStorage.setItem(
        "authentication",
        JSON.stringify(authData)
      );
      dispatch(login(authData));
      router.push('/profile');
    } catch {
      setError('کد وارد شده صحیح نیست.');
      setLoading(false);
    }
  };

  const resend = async () => {
    // TODO: اینجا دوباره درخواست ارسال کد را به بک‌اند بزنید
    setDigits(Array(codeLength).fill(''));
    setError('');
    setEndAt(Date.now() + timer * 1000);
    inputs.current[0]?.focus();
  };

  return (
    <main className="px-[5%] pb-14 pt-6 sm:px-[6%] sm:pt-10">
      <div className="mx-auto w-full max-w-[440px] rounded-[30px] bg-surface px-6 py-9 sm:px-10 sm:py-12 sm:[border-radius:30px_30px_30px_70px]">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full border border-chocolate/[.22] text-milk">
            <Shield size={28} />
          </span>
          <h1 className="mb-2 text-[26px] font-normal leading-[1.5] text-chocolate">کد تأیید را وارد کنید</h1>
          <p className="text-xs leading-loose text-muted">
            کد {fa(codeLength)} رقمی به شماره{' '}
            <bdi dir="ltr" className="text-ink">{phone}</bdi>{' '}
            ارسال شد.{' '}
            <Link href="/login" className="text-chocolate underline">ویرایش شماره</Link>
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate>
          {/* ترتیب رقم‌ها چپ‌به‌راست */}
          <div dir="ltr" className="flex justify-center gap-2.5 sm:gap-3" onPaste={onPaste}>
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => (inputs.current[i] = el)}
                value={d}
                onChange={(e) => onChange(i, e)}
                onKeyDown={(e) => onKeyDown(i, e)}
                onFocus={(e) => e.target.select()}
                type="text"
                inputMode="numeric"
                autoComplete={i === 0 ? 'one-time-code' : 'off'}
                autoFocus={i === 0}
                maxLength={1}
                aria-label={`رقم ${fa(i + 1)} کد تأیید`}
                aria-invalid={!!error}
                className={`size-12 rounded-2xl border bg-cream text-center text-xl text-ink outline-none transition-colors focus:border-chocolate sm:size-14 ${
                  error ? 'border-red-700/60' : d ? 'border-chocolate/60' : 'border-chocolate/[.22]'
                }`}
              />
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-3 text-center text-[11px] text-red-800">{error}</p>
          )}

          {/* تایمر / ارسال مجدد */}
          <div className="mt-5 text-center text-xs text-muted" aria-live="polite">
            {expired ? (
              <button type="button" onClick={resend} className="min-h-11 text-[13px] text-chocolate underline">
                ارسال مجدد کد
              </button>
            ) : (
              <>
                ارسال مجدد کد تا{' '}
                <b dir="ltr" className="inline-block min-w-[44px] font-normal text-chocolate">{formatTime(left)}</b>{' '}
                دیگر
              </>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || expired || code.length < codeLength}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-[40px] bg-chocolate px-7 text-[13px] text-cream transition hover:bg-ink active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'در حال بررسی…' : 'تأیید و ورود'}
          </button>
        </form>
      </div>
    </main>
  );
}
