"use client"

import Image from 'next/image';
import Link from 'next/link';
import { MoveLeft } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { fetchBanners } from '@/app/api/homeApi';
import 'swiper/css';
import 'swiper/css/navigation';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  const group = "home-slider";

  useEffect(() => {
    async function getBanners() {
      try {
        const data = await fetchBanners({ group });
        setBanners(data || []);
      } catch (error) {
        console.error("Fetch banners error:", error);
      } finally {
        setLoading(false);
      }
    }

    getBanners();
  }, []);

  if (loading) {
    return (
      <section className="relative isolate flex flex-col overflow-hidden bg-pale md:min-h-[clamp(440px,36vw,550px)] md:flex-row 3xl:min-h-[clamp(540px,37vw,1100px)]">
        <div className="relative order-first h-[clamp(245px,72vw,430px)] w-full shrink-0 animate-pulse bg-[#e8dfd5] md:absolute md:inset-y-0 md:left-0 md:right-[40%] md:h-auto" />
        <div className="relative z-10 flex flex-col items-center px-[6%] pb-6 pt-3.5 text-center md:ml-auto md:w-[48%] md:items-start md:justify-center md:ps-[5%] md:pe-[1%] md:pb-[70px] md:pt-[57px] md:text-start">
          <div className="mb-2.5 h-3 w-24 animate-pulse rounded bg-[#d8c9ba] md:mb-[19px]" />
          <div className="mb-[9px] h-9 w-3/4 animate-pulse rounded-md bg-[#d8c9ba] md:mb-4 md:h-12 md:w-[85%]" />
          <div className="mb-[17px] flex w-full max-w-[34em] flex-col items-center gap-3 md:mb-[25px] md:items-start">
            <div className="h-3 w-full animate-pulse rounded bg-[#d8c9ba]" />
            <div className="h-3 w-[80%] animate-pulse rounded bg-[#d8c9ba]" />
          </div>
          <div className="h-11 w-36 animate-pulse rounded-full bg-[#d8c9ba]" />
        </div>
      </section>
    );
  }

  return (
    <>
      { banners.length > 0 && (
        <Swiper className="w-full transition-opacity duration-300">
          {
            banners.map((item, index) => (
              <SwiperSlide key={item.id}>
                <section aria-labelledby="hero-title" className="relative isolate flex flex-col md:min-h-[clamp(440px,36vw,550px)] md:flex-row md:overflow-hidden md:bg-pale md:[clip-path:url(#hero-outer-curve)] 3xl:min-h-[clamp(540px,37vw,1100px)]">
                  {/* پنل گرادیانی پشت متن (فقط دسکتاپ) */}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 hidden bg-hero-panel [clip-path:url(#hero-panel-curve)] md:block"/>

                  <div className="relative order-first h-[clamp(245px,72vw,430px)] shrink-0 overflow-hidden [clip-path:url(#mobile-hero-edge)] md:absolute md:inset-y-0 md:left-0 md:right-[40%] md:-z-[2] md:h-auto md:[clip-path:url(#hero-image-curve)]">
                    <Image
                      src={item.desktopImage.url}
                      alt={item.title}
                      fill
                      priority={index === 0}
                      sizes="(min-width:768px) 60vw, 100vw"
                      className="object-cover object-[50%_63%] md:object-[50%_69%]"
                    />
                  </div>

                  <div className="relative z-10 flex flex-col items-center px-[6%] pb-6 pt-3.5 text-center md:w-[48%] md:items-start md:justify-center md:ps-[5%] md:pe-[1%] md:pb-[70px] md:pt-[57px] md:text-start">
                    <p className="mb-2.5 text-[11px] text-chocolate md:mb-[19px] md:text-xs 3xl:text-[clamp(12px,.85vw,20px)]">
                      {item.subtitle}
                    </p>

                    <h1 id="hero-title" className="mb-[9px] text-[clamp(25px,6.7vw,40px)] font-normal leading-[1.55] tracking-normal text-chocolate md:mb-4 md:whitespace-nowrap md:text-[38px] md:leading-[1.5] lg:text-[clamp(36px,4vw,48px)] 2xl:text-[clamp(38px,3.2vw,56px)] 3xl:text-[clamp(52px,3.2vw,96px)]">
                      {item.title}
                    </h1>

                    <p className="mb-[17px] max-w-[34em] text-xs leading-10 md:mb-[25px] md:text-lg">
                      {item.description}
                    </p>

                    <Link href="/products" className="inline-flex min-h-11 items-center justify-center gap-5 rounded-[40px] bg-chocolate px-6 py-2.5 text-[13px] text-cream transition duration-200 hover:-translate-y-0.5 hover:bg-ink md:gap-3 md:px-4 md:py-3">
                      مشاهده محصولات <MoveLeft size={18} strokeWidth={2}></MoveLeft>
                    </Link>
                  </div>
                </section>
              </SwiperSlide>
            ))
          }
        </Swiper>
      )}
    </>
  );
}
