'use client';

import { Minus, Plus, Search, X } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { GROUPS } from '@/lib/faq';
import { fa } from '@/lib/format';

const norm = (s) => s.replace(/ي/g, 'ی').replace(/ك/g, 'ک');
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export default function FaqExplorer() {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('all');
  const [open, setOpen] = useState(null);

  const all = useMemo(
    () => GROUPS.flatMap((g) => g.items.map((it, i) => ({ ...it, id: `${g.id}-${i}`, cat: g.id, catTitle: g.title }))),
    []
  );

  const term = norm(query.trim());
  const list = all.filter((i) => (cat === 'all' || i.cat === cat) && (!term || norm(`${i.q} ${i.a}`).includes(term)));

  const Hl = ({ text }) => {
    if (!term) return text;
    return text.split(new RegExp(`(${escapeRe(query.trim())})`, 'gi')).map((part, i) =>
      part.toLowerCase() === query.trim().toLowerCase() ? (
        <mark key={i} className="rounded bg-gold/45 px-0.5 text-inherit">{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <>
      {list.length > 0 ? (
        <ul className="mx-auto grid max-w-[1100px] items-start gap-3 lg:grid-cols-2">
          {list.map((it, idx) => {
            const on = open === it.id;
            return (
              <li key={it.id} className={`rounded-[26px] border transition-colors ${on ? 'border-chocolate/30 bg-surface' : 'border-chocolate/[.14] bg-card'}`}>
                <h2>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`a-${it.id}`}
                    onClick={() => setOpen(on ? null : it.id)}
                    className="flex min-h-[72px] w-full items-center gap-4 px-5 py-4 text-start"
                  >
                    <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-pale text-[12px] text-chocolate">
                      {fa(idx + 1)}
                    </span>
                    <span className="min-w-0 flex-1">
                      {cat === 'all' && <span className="mb-0.5 block text-[11px] text-accent">{it.catTitle}</span>}
                      <span className="block text-[15px] font-normal leading-[1.9] text-chocolate"><Hl text={it.q} /></span>
                    </span>
                    <span aria-hidden="true" className="text-milk">{on ? <Minus size={20} /> : <Plus size={20} />}</span>
                  </button>
                </h2>
                <div id={`a-${it.id}`} role="region" className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 pe-5 ps-[72px] text-[14px] leading-[2.2] text-muted"><Hl text={it.a} /></p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mx-auto max-w-[520px] py-14 text-center">
          <p className="mb-2 text-[18px] text-chocolate">پاسخی برای «{query}» پیدا نشد</p>
          <p className="mb-6 text-[13px] leading-[2] text-muted">عبارت دیگری را امتحان کنید یا مستقیم از ما بپرسید.</p>
          <button type="button" onClick={() => { setQuery(''); setCat('all'); }} className="min-h-11 rounded-[30px] border border-chocolate/[.22] px-6 text-[12px] text-chocolate hover:bg-pale">
            نمایش همه‌ی پرسش‌ها
          </button>
        </div>
      )}
    </>
  );
}
