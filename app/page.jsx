import DiscoverStrip from '@/components/home/DiscoverStrip';
import EditorialPromo from '@/components/home/EditorialPromo';
import Hero from '@/components/home/Hero';
import Journal from '@/components/home/Journal';
import Newsletter from '@/components/home/Newsletter';
import ProductSection from '@/components/product/ProductSection';
import { PRODUCTS } from '@/lib/data';

export default function HomePage() {
  const newest = PRODUCTS.slice(0, 5).reverse();
  const bestsellers = PRODUCTS.slice(0, 5);

  return (
    <main>
      <Hero />
      <DiscoverStrip />
      <ProductSection
        id="category-title"
        kicker="تازه‌ترین درخشش‌ها، برای سلیقه خاص شما"
        title="جدیدترین‌های صدف"
        href="/products?sort=newest"
        linkLabel="مشاهده همه جدیدترین‌ها"
        products={newest}
        variant="up"
      />
      <EditorialPromo />
      <ProductSection
        id="bestsellers-title"
        title="پرفروش‌های صدف"
        href="/products?sort=popular"
        linkLabel="مشاهده همه"
        products={bestsellers}
        variant="slide"
        className="!pt-4"
      />
      <Journal />
      <Newsletter />
    </main>
  );
}
