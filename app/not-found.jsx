
import Link from 'next/link';
import { Gem } from 'lucide-react';

export const metadata = {
  title: 'صفحه پیدا نشد | صدف',
  description: 'صفحه مورد نظر شما پیدا نشد.',
};

export default function NotFound() {
  return (
    <main dir="rtl" className="flex min-h-[75vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-surface">
          <Gem
            size={46}
            strokeWidth={1}
            className="text-chocolate"
          />
        </div>

        <h1 className="mb-4 text-3xl font-normal text-chocolate sm:text-4xl">
         صفحه مورد نظر پیدا نشد!
        </h1>

        <p className="mx-auto mb-8 max-w-sm text-sm leading-8 text-muted">
          متأسفانه صفحه‌ای که به دنبال آن هستید وجود ندارد
          یا ممکن است آدرس آن تغییر کرده باشد.
        </p>

        <div className="flex flex-wrap justify-center gap-3">

          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-chocolate px-8 text-sm text-cream transition hover:opacity-90"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>

      </div>
    </main>
  );
}