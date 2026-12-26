import './globals.css';

import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Provider from "./Provider";
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import SvgDefs from '@/components/layout/SvgDefs';
import TabBar from '@/components/layout/TabBar';
import { persianFont } from "../public/fonts/fonts";
import { fetchSiteInfo } from './api/siteApi';

export async function generateMetadata() {
    const siteInfo = await fetchSiteInfo();
    const seo   = siteInfo?.seo ?? siteInfo ?? {};
    const title = seo.metaTitle || siteInfo?.shopName || 'جواهری صدف';
    const description =
        seo.metaDescription ||
        'ظرافتی برای هر روز، درخششی برای همیشه. طلای دلخواهتان را با صدف پیدا کنید.';

    const ogTitle = seo.ogTitle || title;
    const ogDescription = seo.ogDescription || description;
    const ogImage = seo.ogImage || null;

    return {
        title: {
          default: title,
          template: '%s | جواهری صدف',
        },
        description,
        alternates: {
          ...(seo.canonicalUrl
            ? { canonical: seo.canonicalUrl }
            : {}),
        },
        openGraph: {
          title: ogTitle,
          description: ogDescription,
          type: 'website',
          locale: 'fa_IR',
          siteName: siteInfo?.shopName || 'جواهری صدف',
          ...(seo.canonicalUrl
            ? { url: seo.canonicalUrl }
            : {}),
          ...(ogImage
            ? {
                images: [
                  {
                    url: ogImage,
                    alt: ogTitle,
                  },
                ],
            }
            : {}),
        },
        twitter: {
          card: ogImage ? 'summary_large_image' : 'summary',
          title: ogTitle,
          description: ogDescription,

          ...(ogImage
            ? { images: [ogImage] }
            : {}),
        },
        robots: {
          index: seo.robotsIndex ?? true,
          follow: seo.robotsFollow ?? true,

          googleBot: {
            index: seo.robotsIndex ?? true,
            follow: seo.robotsFollow ?? true,
          },
        },
    };
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default async function RootLayout({ children }) {

    const siteInfo = await fetchSiteInfo();

    return (
        <html
          lang="fa"
          dir="rtl"
          className={`${persianFont.variable} bg-cream h-full antialiased motion-safe:scroll-smooth`}
        >
          <body className="sm:pb-0">
            <Provider>
              <SvgDefs />
              <AnnouncementBar />
              <div className="relative -mt-5 w-full overflow-clip rounded-t-3xl bg-cream sm:-mt-[25px] sm:rounded-t-[32px]">
                <Header siteInfo={siteInfo} />
                {children}
                <Footer siteInfo={siteInfo} />
              </div>
              <TabBar />
            </Provider>
          </body>
        </html>
    );
}