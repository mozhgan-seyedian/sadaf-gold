'use client';

import { useState } from 'react';

const toEn = (s) => s.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const SUBJECTS = ['پیگیری سفارش', 'مشاوره‌ی خرید', 'تعویض یا بازگشت', 'همکاری', 'سایر'];

const input =
  'min-h-12 w-full rounded-[30px] border bg-cream px-5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-chocolate';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', subject: SUBJECTS[0], message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: '' }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().length < 2) er.name = 'نام خود را وارد کنید.';
    if (!/^09\d{9}$/.test(toEn(form.phone.trim()))) er.phone = 'شماره موبایل معتبر نیست.';
    if (form.message.trim().length < 10) er.message = 'پیام باید حداقل ۱۰ حرف باشد.';
    setErrors(er);
    if (Object.keys(er).length) return;

    setStatus('sending');
    // TODO: پیام را به بک‌اند یا سرویس ایمیل بفرستید
    // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) });
    await new Promise((r) => setTimeout(r, 600));
    setStatus('sent');
  };

  if (status === 'sent') {
    return (
      <div className="grid min-h-[380px] place-content-center text-center">
        <span className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-success/50 text-[22px] text-chocolate">✓</span>
        <h2 className="mb-2 text-[22px] font-normal text-chocolate">پیام شما ثبت شد</h2>
        <p className="mb-6 text-[13px] leading-[2] text-muted">به‌زودی با شما تماس می‌گیریم.</p>
        <button
          type="button"
          onClick={() => {
            setForm({ name: '', phone: '', subject: SUBJECTS[0], message: '' });
            setStatus('idle');
          }}
          className="mx-auto min-h-11 rounded-[30px] border border-chocolate/[.22] px-6 text-[12px] text-chocolate transition-colors hover:bg-pale"
        >
          ارسال پیام جدید
        </button>
      </div>
    );
  }

  const field = (id, label, error, control) => (
    <div>
      <label htmlFor={id} className="mb-2 block text-[12px] text-chocolate">{label}</label>
      {control}
      {error && <p role="alert" className="mt-1.5 px-3 text-[11px] text-red-800">{error}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field('c-name', 'نام و نام خانوادگی', errors.name,
          <input id="c-name" value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} className={`${input} ${errors.name ? 'border-red-700/60' : 'border-chocolate/[.22]'}`} />)}
        {field('c-phone', 'شماره موبایل', errors.phone,
          <input id="c-phone" dir="ltr" inputMode="numeric" maxLength={11} value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="09123456789" aria-invalid={!!errors.phone} className={`${input} text-start ${errors.phone ? 'border-red-700/60' : 'border-chocolate/[.22]'}`} />)}
      </div>
      {field('c-subject', 'موضوع', '',
        <select id="c-subject" value={form.subject} onChange={set('subject')} className={`${input} select-field cursor-pointer border-chocolate/[.22] ps-4`}>
          {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
        </select>)}
      {field('c-message', 'پیام شما', errors.message,
        <textarea id="c-message" rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} className={`${input} !rounded-[24px] py-3.5 leading-[2] ${errors.message ? 'border-red-700/60' : 'border-chocolate/[.22]'} resize-none`} />)}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex min-h-14 items-center justify-center rounded-[40px] bg-chocolate px-8 text-[14px] text-cream transition hover:bg-ink active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'sending' ? 'در حال ارسال…' : 'ارسال پیام'}
      </button>
    </form>
  );
}
