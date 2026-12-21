import ProductCard from '../product/ProductCard';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

/**
 * بخش لیست محصولات صفحه اصلی («جدیدترین‌ها» و «پرفروش‌ها»)
 * variant 'slide': ورود از کنار — 'up': ورود از پایین
 */
export default function ProductSection({ id, kicker, title, href, linkLabel, products, variant = 'up', className = '' }) {
  return (
    <section aria-labelledby={id} className={`px-[5%] pb-[30px] pt-[30px] sm:px-[6%] sm:pb-12 ${className}`}>
      <SectionHeading id={id} kicker={kicker} title={title} href={href} linkLabel={linkLabel} />
      <Reveal as="p" className="-mt-3 mb-5 text-[9px] text-muted sm:text-[10px]">
        محصولات و قیمت‌ها برای نمایش طرح، نمونه هستند.
      </Reveal>
      <div className="grid grid-cols-2 gap-x-3 gap-y-[25px] xs:grid-cols-3 min-[800px]:grid-cols-5 min-[800px]:gap-[clamp(10px,1.25vw,18px)] 3xl:gap-[clamp(18px,1.25vw,36px)]">
        {products.map((p, i) => (
          <Reveal key={p.id} variant={variant} delay={Math.min(i, 5) * 120} className="min-w-0">
            <ProductCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
