import { fa } from '@/lib/format';
import { GOLD_TICKER as G } from '@/lib/site';

/** نوار قیمت لحظه‌ای طلا (نرخ‌ها نمونه‌اند — در lib/site.js تغییر دهید) */
export default function AnnouncementBar() {
  return (
    <div
      className="bg-chocolate px-[4%] pb-8 pt-2 text-[11px] text-cream sm:px-[15px] sm:pb-9 md:pt-[11px]"
      aria-label="قیمت لحظه‌ای طلا؛ نرخ‌ها و زمان فعلاً نمونه نمایشی هستند"
    >
      <div className="no-scrollbar flex items-center justify-between gap-3 overflow-x-auto sm:gap-[18px] sm:overflow-visible">
        <div className="flex items-center gap-[18px] sm:flex-wrap md:gap-[26px]">
          <strong className="inline-flex items-center gap-[9px] whitespace-nowrap font-normal">
            <i aria-hidden="true" className="inline-block size-2 rounded-full bg-milk" />
            قیمت لحظه‌ای طلا
          </strong>
          <span className="whitespace-nowrap">
            ۱۸ عیار <b className="mx-[5px] font-normal text-gold">{fa(G.k18)}</b> تومان/گرم
          </span>
          <span dir="ltr" className="whitespace-nowrap text-success">{G.change}</span>
          <span className="whitespace-nowrap">
            ۲۴ عیار <b className="mx-[5px] font-normal text-gold">{fa(G.k24)}</b> تومان/گرم
          </span>
        </div>
        <span className="whitespace-nowrap text-[9px] text-pale md:text-[10px]">{G.updated}</span>
      </div>
    </div>
  );
}
