"use client"

import ProductCard from './ProductCard';
import Reveal from '../home/Reveal';
import SectionHeading from '../home/SectionHeading';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';

export default function ProductSection({ id, title, href, linkLabel, products, variant = 'up', className = '' }) {
  return (
    <section aria-labelledby={id} className={`px-[5%] pb-[30px] pt-[30px] sm:px-[6%] sm:pb-12 ${className}`}>
      <SectionHeading id={id} title={title} href={href} linkLabel={linkLabel} />

      <div className="min-w-0 w-full flex-1">
        <Swiper
          slidesPerView={1}
          spaceBetween={10}
          breakpoints={{
            500:  { slidesPerView: 2,   spaceBetween: 12 },
            768: { slidesPerView: 3, spaceBetween: 14 },
            1000: { slidesPerView: 4, spaceBetween: 10 }
          }}
          className="w-full transition-opacity duration-300 opacity-100"
        >
          {products.map((p, i) => (
            <SwiperSlide key={p.id} className="!h-auto px-1 py-2">
              <Reveal variant={variant} delay={Math.min(i, 5) * 120} className="min-w-0">
                <ProductCard p={p} />
              </Reveal>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
