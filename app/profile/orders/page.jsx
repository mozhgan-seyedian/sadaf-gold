'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { btnSolid, EmptyState, PageTitle } from '../ProfileUI';
import { getProduct } from '@/lib/data';
import { fa } from '@/lib/format';

const STATUS = {
  processing: { label: 'در حال پردازش', cls: 'bg-gold/35 text-chocolate' },
  shipped: { label: 'ارسال‌شده', cls: 'bg-pale text-chocolate' },
  delivered: { label: 'تحویل‌شده', cls: 'bg-success/40 text-chocolate' },
  canceled: { label: 'لغوشده', cls: 'bg-red-100 text-red-800' },
};

// سفارش‌های نمونه — از API بخوانید
const ORDERS = [
  { id: 'SD-10245', date: '۱۴۰۵/۰۹/۲۴', status: 'processing', items: [['demo-1', 1], ['demo-4', 1]] },
  { id: 'SD-10198', date: '۱۴۰۵/۰۹/۱۱', status: 'shipped', items: [['demo-3', 1]] },
  { id: 'SD-10077', date: '۱۴۰۵/۰۸/۰۲', status: 'delivered', items: [['demo-6', 1], ['demo-8', 2]] },
  { id: 'SD-09980', date: '۱۴۰۵/۰۷/۱۵', status: 'canceled', items: [['demo-9', 1]] },
];

const withTotals = ORDERS.map((o) => {
  const items = o.items.map(([id, q]) => ({ p: getProduct(id), q })).filter((i) => i.p);
  return { ...o, items, total: items.reduce((s, i) => s + i.p.p * i.q, 0) };
});

export default function OrdersPage() {
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const list = filter === 'all' ? withTotals : withTotals.filter((o) => o.status === filter);

  return (
    <>
      <PageTitle title="سفارش‌ها"/>

      <div className="no-scrollbar -mx-[5%] mb-5 flex gap-2 overflow-x-auto px-[5%] sm:mx-0 sm:flex-wrap sm:px-0">
        {[['all', 'همه'], ...Object.entries(STATUS).map(([k, v]) => [k, v.label])].map(([k, label]) => (
          <button
            key={k}
            type="button"
            aria-pressed={filter === k}
            onClick={() => setFilter(k)}
            className={`inline-flex min-h-10 shrink-0 items-center rounded-[30px] border px-4 text-xs transition-colors ${
              filter === k ? 'border-chocolate bg-chocolate text-cream' : 'border-chocolate/[.22] text-chocolate hover:bg-pale'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState icon="box" title="سفارشی پیدا نشد" text="در این وضعیت سفارشی ندارید.">
          <Link href="/products" className={btnSolid}>مشاهده محصولات</Link>
        </EmptyState>
      ) : (
        <ul className="grid gap-4">
          {list.map((o) => {
            const st = STATUS[o.status];
            const expanded = open === o.id;
            return (
              <li key={o.id} className="rounded-[26px] border border-chocolate/[.12] bg-card p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <strong className="block text-sm font-normal text-chocolate">سفارش {o.id}</strong>
                    <span className="text-[11px] text-muted">ثبت‌شده در {o.date}</span>
                  </div>
                  <span className={`rounded-[20px] px-3 py-1 text-[11px] ${st.cls}`}>{st.label}</span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex gap-2">
                    {o.items.slice(0, 4).map(({ p }) => (
                      <span key={p.id} className="relative size-14 overflow-hidden rounded-xl bg-pale">
                        <Image src={`/images/${p.img}.jpg`} alt={p.n} fill sizes="56px" className="object-cover" />
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-chocolate">
                    {fa(o.total)} <small className="text-[10px]">تومان</small>
                  </p>
                </div>

                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : o.id)}
                  className="mt-4 flex min-h-10 w-full items-center justify-between border-t border-chocolate/[.13] pt-3 text-xs text-chocolate"
                >
                  {expanded ? 'بستن جزئیات' : 'مشاهده جزئیات سفارش'}
                  <span aria-hidden="true" className={`transition-transform ${expanded ? 'rotate-180' : ''}`}>⌄</span>
                </button>

                {expanded && (
                  <ul className="mt-2 grid gap-2">
                    {o.items.map(({ p, q }) => (
                      <li key={p.id} className="flex items-center justify-between gap-3 rounded-2xl bg-surface p-3 text-xs">
                        <Link href={`/product/${p.id}`} className="min-w-0 truncate hover:underline">{p.n}</Link>
                        <span className="shrink-0 text-muted">
                          {fa(q)} × {fa(p.p)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
