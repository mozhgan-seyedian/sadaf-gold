"use client"

import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import { OutlineLink } from './SectionHeading';
import { MoveLeft } from 'lucide-react';
import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

const Items = [
  { label: 'انگشتر', category: 'ring', img: 'ring' },
  { label: 'گردنبند', category: 'necklace', img: 'necklace' },
  { label: 'دستبند', category: 'bracelet', img: 'bracelet' },
  { label: 'گوشواره', category: 'earring', img: 'jewelry' },
  { label: 'نیم‌ست', category: 'half-set', img: 'necklace' },
  { label: 'النگو', category: 'bangle', img: 'bracelet' },
  { label: 'انگشتر', category: 'ring', img: 'ring' },
  { label: 'گردنبند', category: 'necklace', img: 'necklace' },
  { label: 'دستبند', category: 'bracelet', img: 'bracelet' },
  { label: 'گوشواره', category: 'earring', img: 'jewelry' },
  { label: 'نیم‌ست', category: 'half-set', img: 'necklace' },
  { label: 'النگو', category: 'bangle', img: 'bracelet' },
];

const Radii = [
  '43% 57% 49% 51% / 54% 40% 60% 46%',
  '56% 44% 59% 41% / 43% 56% 44% 57%',
  '46% 54% 40% 60% / 59% 44% 56% 41%',
  '59% 41% 47% 53% / 46% 61% 39% 54%',
  '48% 52% 56% 44% / 42% 57% 43% 58%',
  '58% 42% 45% 55% / 55% 46% 54% 45%',
  '43% 57% 49% 51% / 54% 40% 60% 46%',
  '56% 44% 59% 41% / 43% 56% 44% 57%',
  '46% 54% 40% 60% / 59% 44% 56% 41%',
  '59% 41% 47% 53% / 46% 61% 39% 54%',
  '48% 52% 56% 44% / 42% 57% 43% 58%',
  '58% 42% 45% 55% / 55% 46% 54% 45%',
];

export default function DiscoverStrip() {
  const [ready, setReady] = useState(false);

  return (
    <section
      aria-labelledby="discover-title"
      className="mask-wavy relative isolate mb-6 mt-3 flex flex-col gap-6 overflow-hidden bg-chocolate px-[6%] pb-[56px] pt-[56px] text-cream
        md:mb-[35px] md:mt-[80px] md:rounded-[100px] md:px-[5%] md:py-10
        lg:flex-row lg:items-center lg:gap-[clamp(20px,3vw,58px)]"
    >
      {/* خطوط دایره‌ای تزئینی */}
      <span aria-hidden="true" className="pointer-events-none absolute -z-10 -left-[30%] -top-[34%] h-[55%] w-[120%] -rotate-[18deg] rounded-full border border-[#dab797]/[.13] md:hidden" />
      <span aria-hidden="true" className="pointer-events-none absolute -z-10 -bottom-[27%] -right-[42%] h-[48%] w-[95%] -rotate-[22deg] rounded-full border border-[#dab797]/[.13] md:hidden" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-[200px] -top-[400px] -z-10 hidden size-[600px] rounded-full border border-milk/[.16] md:block" />

      <Reveal className="text-center lg:w-auto lg:shrink-0 lg:text-start">
        <h2
          id="discover-title"
          className="mb-[17px] mt-1 text-[clamp(20px,5vw,26px)] font-normal leading-[1.65] md:text-[25px]"
        >
          طلای دلخواهت را<br className="hidden md:inline" />
          آسان‌تر پیدا کن
        </h2>
        {/* دسکتاپ و تبلت: کنار متن */}
        <OutlineLink
          href="/products"
          className="hidden !border-0 bg-cream text-chocolate hover:bg-cream/90 md:inline-flex"
        >
          همه طلاهای صدف <MoveLeft size={13} strokeWidth={2} />
        </OutlineLink>
      </Reveal>

      <div className="min-w-0 w-full flex-1">
        <Swiper
          dir="rtl"
          onSwiper={() => setReady(true)}
          watchOverflow
          grabCursor
          slidesPerView={2}
          spaceBetween={8}
          breakpoints={{
            380:  { slidesPerView: 3,   spaceBetween: 12 },
            768: { slidesPerView: 4, spaceBetween: 14 },
            1280: { slidesPerView: 5, spaceBetween: 16 },
            1536: { slidesPerView: 7,   spaceBetween: 15 },
          }}
          className={`w-full transition-opacity duration-300 ${ready ? 'opacity-100' : 'opacity-0'}`}
        >
          {Items.map((it, i) => (
            <SwiperSlide key={`${it.category}-${i}`} className="!h-auto px-1 py-2">
              <Reveal variant="zoom" delay={Math.min(i, 5) * 120} className="text-center">
                <Link
                  href={`/products?category=${it.category}`}
                  className="block min-w-0 text-center focus-visible:rounded-xl focus-visible:outline-cream"
                >
                  <div
                    className="relative mx-auto aspect-square w-[calc(100%-10px)] max-w-[120px] overflow-hidden bg-pale
                      shadow-[0_0_0_5px_rgb(var(--color-chocolate)),0_0_0_6px_rgb(var(--color-milk)/.25)]"
                    style={{ borderRadius: Radii[i % Radii.length] }}
                  >
                    <Image
                      src={`/images/${it.img}.jpg`}
                      alt=""
                      fill
                      sizes="120px"
                      className={`object-cover transition-transform duration-300 hover:scale-110 ${
                        i === 5 ? 'object-[50%_70%]' : ''
                      }`}
                    />
                  </div>
                  <h3 className="mb-[3px] mt-3.5 text-xs font-normal md:text-[13px]">{it.label}</h3>
                </Link>
              </Reveal>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* موبایل: زیر اسلایدر */}
        <div className="mt-5 flex justify-center md:hidden">
          <OutlineLink href="/products" className="!border-0 bg-cream text-chocolate hover:bg-cream/90 inline-flex">
            همه طلاهای صدف <MoveLeft size={13} strokeWidth={2} />
          </OutlineLink>
        </div>
      </div>
    </section>
  );
}