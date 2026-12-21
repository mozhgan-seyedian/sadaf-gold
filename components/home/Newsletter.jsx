import { BookOpen, Gem, Box } from 'lucide-react';
import Reveal from './Reveal';

const Perks = [
  { id: 'gem', Icon: Gem, text: ['تازه‌ترین', 'مدل‌های طلا'] },
  { id: 'box', Icon: Box, text: ['پیشنهادهای', 'ویژه صدف'] },
  { id: 'guide', Icon: BookOpen, text: ['راهنمای خرید', 'و نگهداری'] },
];

export default function Newsletter() {
  const stop = (name) => ({ stopColor: `rgb(var(--color-${name}))` });
  return (
    <Reveal
      as="section"
      aria-labelledby="newsletter-title"
      className="relative mb-[30px] grid min-h-[158px] grid-cols-[75px_minmax(0,1fr)] items-center gap-3.5 overflow-hidden rounded-[36px]
        bg-newsletter px-[6%] py-[22px] text-cream [direction:ltr]
        sm:mb-10 sm:grid-cols-[85px_minmax(170px,1fr)_minmax(200px,1.3fr)] sm:gap-4 sm:rounded-[65px] sm:px-[4%]
        xl:grid-cols-[minmax(90px,.65fr)_minmax(200px,1.15fr)_minmax(250px,1.65fr)_minmax(240px,1.35fr)]
        xl:gap-[clamp(16px,2.2vw,42px)] xl:rounded-[100px] xl:py-[22px] xl:pl-[1%] xl:pr-[4%]"
    >
      <div aria-hidden="true" className="pointer-events-none relative min-h-[92px] self-stretch sm:row-span-2 xl:row-span-1 xl:min-h-[110px]">
        <svg viewBox="0 0 180 180" xmlns="http://www.w3.org/2000/svg" className="absolute left-0 top-0 h-full w-full overflow-visible xl:-top-[22px] xl:h-[calc(100%+44px)]">
          <defs>
            <linearGradient id="newsletter-gold" x1="0" y1="0" x2="1" y2="1">
              <stop style={stop('gold-light')} />
              <stop offset=".35" style={stop('gold-mid')} />
              <stop offset=".65" style={stop('gold-deep')} />
              <stop offset="1" style={stop('gold-end')} />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#newsletter-gold)">
            <path d="M-18 -10 C8 35 33 74 83 105 C123 74 145 32 170 -15" strokeWidth="4" strokeDasharray="3 3" />
            <path d="M-18 -10 C8 35 33 74 83 105 C123 74 145 32 170 -15" strokeWidth="1.3" />
            <ellipse cx="83" cy="109" rx="4" ry="7" strokeWidth="3" />
            <path d="M83 115 C68 127 56 140 65 153 C73 165 94 165 102 153 C111 140 98 127 83 115Z" strokeWidth="5" />
            <path d="M83 125 L96 142 L83 156 L70 142Z" strokeWidth="1.5" style={{ fill: `rgb(var(--color-gold-soft))` }} />
            <path d="M83 125V156 M70 142H96" strokeWidth="1" />
          </g>
          <g stroke="rgb(var(--color-newsletter-text))" strokeWidth="1.4">
            <path d="M125 102v16m-8-8h16 M41 121v10m-5-5h10" />
          </g>
        </svg>
      </div>

      <div className="min-w-0 [direction:rtl]">
        <p className="text-[10px] text-newsletter-text">همراه جواهری صدف باشید</p>
        <h2 id="newsletter-title" className="my-[5px] text-[19px] font-normal leading-[1.65] sm:text-[17px] xl:text-[clamp(17px,1.45vw,25px)]">
          از تازه‌های صدف باخبر شوید
        </h2>
        <p className="text-[11px] leading-[1.8] text-newsletter-text">جدیدترین مدل‌ها و پیشنهادهای گالری</p>
      </div>

      <form className="col-span-full w-full min-w-0 [direction:rtl] sm:col-auto">
        <label className="sr-only" htmlFor="newsletter-email">ایمیل شما</label>
        <div className="flex rounded-[35px] bg-cream p-1">
          <input
            id="newsletter-email"
            type="email"
            placeholder="آدرس ایمیل شما"
            className="w-full min-w-0 bg-transparent px-3 py-[9px] text-[11px] text-ink outline-none"
          />
          <button type="button" className="whitespace-nowrap rounded-[30px] bg-chocolate px-5 py-2 text-[11px] text-cream opacity-70 hover:bg-ink">
            عضویت
          </button>
        </div>
      </form>

      <ul
        aria-label="محتوای خبرنامه"
        className="col-span-full m-0 grid w-full min-w-0 list-none grid-cols-3 gap-2 p-0 text-center [direction:rtl]
          sm:col-[2/-1] sm:max-w-[440px] sm:justify-self-center sm:gap-3 xl:col-auto xl:max-w-none"
      >
        {Perks.map(({ id, Icon, text }) => (
          <li key={id} className="grid justify-items-center gap-1.5 text-[10px] leading-[1.7] text-newsletter-text">
            <Icon strokeWidth={1} className="size-6 text-gold-end" aria-hidden="true" />
            <span>{text[0]}<br />{text[1]}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
