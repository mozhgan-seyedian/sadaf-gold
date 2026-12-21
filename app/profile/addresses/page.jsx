'use client';

import { useEffect, useState } from 'react';
import { showMessage } from '../../redux/features/message/messageSlice';
import { btnOutline, btnSolid, EmptyState, Field, inputCls, PageTitle } from '../ProfileUI';
import { Edit, Plus, Trash, MapPinHouse, X } from 'lucide-react';
import { useDispatch } from 'react-redux';
import ConfirmBox from '@/components/extra/ConfirmBox';

const toEn = (s) => s.replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const EMPTY = { title: '', name: '', phone: '', city: '', postal: '', text: '' };

// آدرس‌های نمونه — از API بخوانید
const INITIAL = [
  { id: 1, title: 'خانه', name: 'سارا احمدی', phone: '09123456789', city: 'تهران', postal: '1234567890', text: 'خیابان ولیعصر، کوچه گل‌ها، پلاک ۱۲، واحد ۳', main: true },
  { id: 2, title: 'محل کار', name: 'سارا احمدی', phone: '09123456789', city: 'کرج', postal: '3141234567', text: 'بلوار موذن، ساختمان آسمان، طبقه ۲', main: false },
];

export default function AddressesPage() {
  const dispatch = useDispatch();
  const [deleteId, setDeleteId] = useState(null);
  const [list, setList] = useState(INITIAL);
  const [editing, setEditing] = useState(null); // null | 'new' | آدرس
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const openForm = (addr) => {
    setEditing(addr || 'new');
    setForm(addr ? { ...addr } : EMPTY);
    setErrors({});
  };
  const close = () => setEditing(null);

  useEffect(() => {
    if (!editing) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setEditing(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [editing]);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: '' }));
  };

  const save = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.title.trim()) er.title = 'عنوان آدرس را وارد کنید.';
    if (!form.name.trim()) er.name = 'نام گیرنده را وارد کنید.';
    if (!/^09\d{9}$/.test(toEn(form.phone))) er.phone = 'شماره موبایل معتبر نیست.';
    if (!form.city.trim()) er.city = 'شهر را وارد کنید.';
    if (!/^\d{10}$/.test(toEn(form.postal))) er.postal = 'کد پستی باید ۱۰ رقم باشد.';
    if (form.text.trim().length < 10) er.text = 'آدرس کامل را وارد کنید.';
    setErrors(er);
    if (Object.keys(er).length) return;

    // TODO: ذخیره آدرس در بک‌اند
    const clean = { ...form, phone: toEn(form.phone), postal: toEn(form.postal) };
    setList((prev) =>
      editing === 'new'
        ? [...prev, { ...clean, id: Date.now(), main: prev.length === 0 }]
        : prev.map((a) => (a.id === editing.id ? clean : a))
    );
    dispatch(showMessage(editing === 'new' ? 'آدرس اضافه شد' : 'آدرس ویرایش شد'));
    close();
  };

  const remove = (id) => {
    setList((prev) => {
      const next = prev.filter((item) => item.id !== id);

      if (prev.find((item) => item.id === id)?.main && next[0]) {
        next[0] = { ...next[0], main: true };
      }
      return next;
    });

    setDeleteId(null)
    dispatch(showMessage('آدرس مورد نظر حذف شد'));
  };

  const makeMain = (id) => {
    setList((prev) => prev.map((a) => ({ ...a, main: a.id === id })));
    dispatch(showMessage('آدرس پیش‌فرض تغییر کرد'));
  };

  return (
    <>
      <PageTitle title="آدرس‌ها" desc={list.length ? 'آدرس‌های تحویل سفارش شما' : undefined}>
        <button type="button" onClick={() => openForm()} className={`${btnSolid} !min-h-11 !px-5`}>
          <Plus size={18} />آدرس جدید
        </button>
      </PageTitle>

      {list.length === 0 ? (
        <EmptyState icon="pin" title="هنوز آدرسی ثبت نکرده‌اید" text="برای ثبت سریع‌تر سفارش، یک آدرس اضافه کنید.">
          <button type="button" onClick={() => openForm()} className={btnSolid}>افزودن آدرس</button>
        </EmptyState>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {list.map((a) => (
            <li key={a.id} className="flex flex-col rounded-[26px] border border-chocolate/[.12] bg-card p-4 sm:p-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <strong className="flex items-center gap-2 text-sm font-normal text-chocolate">
                  <MapPinHouse size={18} className="text-milk" /> {a.title}
                </strong>
                {a.main && <span className="rounded-[20px] bg-pale px-3 py-1 text-[10px] text-chocolate">پیش‌فرض</span>}
              </div>
              <p className="mb-1 text-xs leading-loose text-ink">{a.text}</p>
              <p className="text-[11px] leading-loose text-muted">
                {a.city} · کد پستی <bdi dir="ltr">{a.postal}</bdi>
                <br />
                گیرنده: {a.name} · <bdi dir="ltr">{a.phone}</bdi>
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-1 border-t border-chocolate/[.13] pt-3 text-xs">
                <button type="button" onClick={() => openForm(a)} className="flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-chocolate hover:bg-pale">
                  <Edit size={14} strokeWidth={1.5} /> ویرایش
                </button>
                <button type="button" onClick={() => setDeleteId(a.id)} className="flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-red-800 hover:bg-red-50">
                  <Trash size={14} strokeWidth={1.5} /> حذف
                </button>

                {!a.main && (
                  <button type="button" onClick={() => makeMain(a.id)} className="ms-auto min-h-10 px-2 text-xs text-muted underline">
                    انتخاب به‌عنوان پیش‌فرض
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {deleteId !== null && (
        <ConfirmBox
          title="از حذف این آدرس اطمینان دارید؟"
          successBtn="بله"
          cancelBtn="انصراف"
          onCancel={() => setDeleteId(null)}
          onConfirm={() => remove(deleteId)}
        />
      )}

      {/* فرم افزودن / ویرایش: موبایل = شیت پایین، دسکتاپ = مودال وسط */}
      {editing && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          <div onClick={close} className="absolute inset-0 bg-ink/50" />
          <form
            onSubmit={save}
            noValidate
            role="dialog"
            aria-modal="true"
            aria-labelledby="addr-title"
            className="relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto overscroll-contain rounded-t-[30px] bg-cream p-5 pb-[calc(20px+env(safe-area-inset-bottom))] sm:rounded-[30px] sm:p-8"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 id="addr-title" className="text-lg font-normal text-chocolate">
                {editing === 'new' ? 'افزودن آدرس جدید' : 'ویرایش آدرس'}
              </h2>
              <button type="button" onClick={close} aria-label="بستن" className="grid size-10 place-items-center rounded-xl text-chocolate">
                <X size={18} />
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="عنوان آدرس" id="a-title" error={errors.title}>
                <input id="a-title" value={form.title} onChange={set('title')} placeholder="مثلاً خانه" className={inputCls} />
              </Field>
              <Field label="نام گیرنده" id="a-name" error={errors.name}>
                <input id="a-name" value={form.name} onChange={set('name')} className={inputCls} />
              </Field>
              <Field label="موبایل گیرنده" id="a-phone" error={errors.phone}>
                <input id="a-phone" dir="ltr" inputMode="numeric" maxLength={11} value={form.phone} onChange={set('phone')} className={`${inputCls} text-start`} />
              </Field>
              <Field label="شهر" id="a-city" error={errors.city}>
                <input id="a-city" value={form.city} onChange={set('city')} className={inputCls} />
              </Field>
              <div className="sm:col-span-2">
                <Field label="کد پستی" id="a-postal" error={errors.postal}>
                  <input id="a-postal" dir="ltr" inputMode="numeric" maxLength={10} value={form.postal} onChange={set('postal')} className={`${inputCls} text-start`} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="آدرس کامل" id="a-text" error={errors.text}>
                  <textarea id="a-text" rows={3} value={form.text} onChange={set('text')} className={`${inputCls} !rounded-[22px] py-3 leading-loose`} />
                </Field>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button type="submit" className={btnSolid}>ذخیره آدرس</button>
              <button type="button" onClick={close} className={btnOutline}>انصراف</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
