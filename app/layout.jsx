import './globals.css';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Provider from "./Provider";
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import SvgDefs from '@/components/layout/SvgDefs';
import TabBar from '@/components/layout/TabBar';
import { persianFont } from "../public/fonts/fonts";

export const metadata = {
  title: { default: 'جواهری صدف', template: '%s | جواهری صدف' },
  description: 'ظرافتی برای هر روز، درخششی برای همیشه. طلای دلخواهتان را با صدف پیدا کنید.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

//pb-[calc(88px+env(safe-area-inset-bottom))]

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={`${persianFont.variable} bg-cream h-full antialiased motion-safe:scroll-smooth`}>
      <body className="sm:pb-0">
         <Provider>
          <SvgDefs />
          <AnnouncementBar />
          <div className="relative -mt-5 w-full overflow-clip rounded-t-3xl bg-cream sm:-mt-[25px] sm:rounded-t-[32px]">
            <Header />
            {children}
            <Footer />
          </div>
          <TabBar />
         </Provider>
      </body>
    </html>
  );
}
