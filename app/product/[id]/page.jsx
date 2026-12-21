import { notFound } from 'next/navigation';
import ProductDetail from '@/components/product/ProductDetail';
import { getProduct, PRODUCTS } from '@/lib/data';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = getProduct(id);
  return { title: p ? p.n : 'محصول' };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  // محصولات مشابه: اول هم‌دسته‌ها
  const related = PRODUCTS.filter((x) => x.id !== product.id)
    .sort((a, b) => (b.c === product.c) - (a.c === product.c))
    .slice(0, 5);

  return <ProductDetail product={product} related={related} />;
}
