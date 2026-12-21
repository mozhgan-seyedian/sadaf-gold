"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Gem } from 'lucide-react';

// تبدیل ارقام فارسی/عربی به انگلیسی
const toEn = (s) => s.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));

const correctFormat = /^09\d{9}$/;

export default function LoginPage() {
  const router = useRouter();
    
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    
    const value = toEn(phone).trim();
    if (!correctFormat.test(value)) {
      setError('شماره موبایل را به‌صورت صحیح وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹)');
      return;
    }
    setError('');
    setLoading(true);

    try {
      router.push(`/verify?phone=${value}`);
    } catch {
      setError('ارسال کد با مشکل مواجه شد. دوباره تلاش کنید.');
      setLoading(false);
    }
  };

  return (
    <main className="px-[5%] pb-14 pt-6 sm:px-[6%] sm:pt-10">
      <div className="mx-auto w-full max-w-[440px] rounded-[30px] bg-surface px-6 py-9 sm:px-10 sm:py-12 sm:[border-radius:30px_30px_30px_70px]">
        <div className="mb-6 text-center">
          <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full border border-ink/[.22] text-milk">
            <Gem size={28} strokeWidth={1} className='text-chocolate' />
          </span>
          <h1 className="mb-2 text-[26px] font-normal leading-[1.5] text-chocolate">ورود / ثبت‌نام</h1>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="phone" className="mb-2 block text-xs text-chocolate">شماره موبایل</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            autoFocus
            dir="ltr"
            maxLength={11}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setError('');
            }}
            placeholder="09123456789"
            aria-invalid={!!error}
            aria-describedby={error ? 'phone-error' : undefined}
            className={`min-h-12 w-full rounded-[30px] border bg-cream px-5 text-start text-base tracking-[2px] text-ink outline-none transition-colors placeholder:tracking-normal placeholder:text-muted/60 focus:border-chocolate ${
              error ? 'border-red-700/60' : 'border-chocolate/[.22]'
            }`}
          />
          {error && (
            <p id="phone-error" role="alert" className="mt-2 px-2 text-[11px] text-red-800">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[40px] bg-chocolate px-7 text-[13px] text-cream transition hover:bg-ink active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'در حال ارسال…' : 'ارسال کد تأیید'}
          </button>
        </form>
      </div>
    </main>
  );
}
