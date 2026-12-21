import { Suspense } from 'react';
import ProductsClient from '@/components/product/ProductsClient';

export const metadata = { title: 'محصولات' };

export default function ProductsPage() {
  return (
    <Suspense fallback={<main className="min-h-[60vh]" />}>
      <ProductsClient />
    </Suspense>
  );
}
