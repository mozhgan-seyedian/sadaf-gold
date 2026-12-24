
"use client"

import Image from 'next/image';
import Link from 'next/link';
import Reveal from './Reveal';
import { MoveLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { fetchBanners } from '@/app/api/homeApi';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';

export default function EditorialPromo() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  const group = "main-banner";

  useEffect(() => {
    async function getBanners() {
      try {
        const data = await fetchBanners({ group });
        setBanners(data);
      } catch (error) {
        console.error("Fetch banners error:", error);
      } finally {
        setLoading(false);
      }
    }

    getBanners();
  }, []);

  // Skeleton Component
  if (loading) {
    return (
      <section
        aria-label="در حال بارگذاری بنرها"
        className="relative isolate mb-[30px] mt-1 flex animate-pulse flex-col overflow-hidden bg-[#e8dfd5]
          md:mb-[42px] md:mt-2 md:grid md:min-h-[clamp(245px,22vw,370px)]
          md:grid-cols-[1fr_1.08fr] md:items-stretch md:[border-radius:0_90px_0_70px]"
      >
        {/* Image Skeleton */}
        <div className="relative h-[clamp(155px,47vw,290px)] bg-[#d8c9ba]
          [clip-path:ellipse(110%_100%_at_48%_0%)]
          md:col-start-2 md:row-start-1 md:h-auto
          md:[clip-path:ellipse(100%_125%_at_0%_50%)]"
        />
        {/* Content Skeleton */}
        <div className="flex w-full flex-col items-center px-[6%] pb-[34px] pt-[18px]
          md:col-start-1 md:row-start-1 md:items-start md:self-center
          md:py-[clamp(28px,4vw,65px)] md:pe-[4%] md:ps-[12%]"
        >
          {/* Subtitle */}
          <div className="mb-4 h-3 w-24 rounded bg-[#d8c9ba] md:mb-5" />

          {/* Title */}
          <div className="mb-3 h-7 w-3/4 rounded bg-[#d8c9ba] md:h-10 md:w-4/5" />
          {/* Description */}
          <div className="mb-2 h-3 w-full max-w-[280px] rounded bg-[#d8c9ba] md:h-4 md:max-w-[350px]" />
          <div className="mb-5 h-3 w-4/5 max-w-[240px] rounded bg-[#d8c9ba] md:h-4 md:max-w-[300px]" />
          {/* Button */}
          <div className="h-11 w-36 rounded-full bg-[#d8c9ba]" />
        </div>
      </section>
    );
  }

  if (!banners.length) return null;

  return (
    <Swiper className="w-full transition-opacity duration-300">
      {banners.map((item) => (
        <SwiperSlide key={item.id}>
          <Reveal
            as="section"
            className="relative isolate mb-[30px] mt-1 flex flex-col overflow-hidden bg-promo-mobile text-chocolate
              md:mb-[42px] md:mt-2 md:grid md:min-h-[clamp(245px,22vw,370px)] md:grid-cols-[1fr_1.08fr] md:items-stretch
              md:bg-promo-desktop md:[border-radius:0_90px_0_70px]"
            aria-labelledby={`promo-title-${item.id}`}
          >
            <div className="relative h-[clamp(155px,47vw,290px)] overflow-hidden [clip-path:ellipse(110%_100%_at_48%_0%)] md:col-start-2 md:row-start-1 md:h-auto md:[clip-path:ellipse(100%_125%_at_0%_50%)]">
              <Image
                src={item.desktopImage.url}
                alt={item.title}
                fill
                sizes="(min-width:768px) 52vw, 100vw"
                className="object-cover object-center"
              />
            </div>

            <div className="w-full px-[6%] pb-[34px] pt-[18px] text-center md:col-start-1 md:row-start-1 md:self-center md:py-[clamp(28px,4vw,65px)] md:pe-[4%] md:ps-[12%] md:text-start">
              <p className="mb-2 text-[11px] tracking-[.2px] md:mb-[13px] md:text-xs">
                <span aria-hidden="true" className="me-1.5 text-accent">✦</span>
                {item.subtitle}
              </p>

              <h2 id={`promo-title-${item.id}`} className="mb-2 text-[clamp(22px,5.7vw,32px)] font-normal leading-[1.55] md:mb-3 md:text-[clamp(26px,2.5vw,48px)]">
                {item.title}
              </h2>

              <p className="mb-4 text-xs leading-[1.9] md:mb-5 md:text-sm">
                {item.description}
              </p>

              <Link href="/products" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[40px] border border-chocolate px-6 py-2.5 text-[13px] transition-colors hover:bg-chocolate hover:text-cream">
                مشاهده محصولات
                <span aria-hidden="true">
                  <MoveLeft size={14} strokeWidth={2} />
                </span>
              </Link>
            </div>
          </Reveal>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
