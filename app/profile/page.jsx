'use client';

import { useState } from 'react';
import { showMessage } from '../redux/features/message/messageSlice';
import { btnSolid, Field, inputCls, PageTitle } from './ProfileUI';
import { useDispatch } from 'react-redux';

const toEn = (s) => s.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));

// اطلاعات نمونه — از API بخوانید
const INITIAL = { first: 'سارا', last: 'احمدی', phone: '۰۹۱۲۳۴۵۶۷۸۹', email: '', nid: '' };

export default function ProfileInfoPage() {
  const dispatch  = useDispatch();

  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: '' }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.first.trim()) er.first = 'نام را وارد کنید.';
    if (!form.last.trim()) er.last = 'نام خانوادگی را وارد کنید.';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'ایمیل معتبر نیست.';
    if (form.nid && !/^\d{10}$/.test(toEn(form.nid))) er.nid = 'کد ملی باید ۱۰ رقم باشد.';
    setErrors(er);
    
    if (Object.keys(er).length) return;

    setSaving(true);
    await new Promise((r) => setTimeout(r, 500));
    setSaving(false);
    dispatch(showMessage('اطلاعات ذخیره شد'));
  };

  return (
    <>
      <PageTitle title="اطلاعات کاربری" desc="اطلاعات حساب خود را ویرایش کنید." />
      <form onSubmit={onSubmit} noValidate className="rounded-[30px] bg-surface p-5 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="نام" id="first" error={errors.first}>
            <input id="first" value={form.first} onChange={set('first')} autoComplete="given-name" className={inputCls} />
          </Field>
          <Field label="نام خانوادگی" id="last" error={errors.last}>
            <input id="last" value={form.last} onChange={set('last')} autoComplete="family-name" className={inputCls} />
          </Field>
          <Field label="شماره موبایل" id="phone" hint="شماره‌ی ورود قابل تغییر نیست.">
            <input id="phone" dir="ltr" value={form.phone} readOnly className={`${inputCls} text-start`} />
          </Field>
          <Field label="ایمیل (اختیاری)" id="email" error={errors.email}>
            <input id="email" type="email" dir="ltr" value={form.email} onChange={set('email')} autoComplete="email" placeholder="name@example.com" className={`${inputCls} text-start`} />
          </Field>
          <Field label="کد ملی (اختیاری)" id="nid" error={errors.nid} hint="برای صدور فاکتور رسمی لازم است.">
            <input id="nid" inputMode="numeric" dir="ltr" maxLength={10} value={form.nid} onChange={set('nid')} className={`${inputCls} text-start`} />
          </Field>
        </div>
        <button type="submit" disabled={saving} className={`${btnSolid} mt-6 w-full sm:w-auto sm:min-w-[200px]`}>
          {saving ? 'در حال ذخیره…' : 'ذخیره تغییرات'}
        </button>
      </form>
    </>
  );
}
