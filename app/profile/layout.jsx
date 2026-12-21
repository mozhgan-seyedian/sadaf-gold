import Breadcrumbs from '@/components/extra/Breadcrumbs';
import ProfileTabs from './ProfileTabs';
// import { useSelector } from 'react-redux';
// import { useRouter } from 'next/navigation';
// import { useEffect } from 'react';

export const metadata = { title: 'حساب کاربری' };

// TODO: اینجا وضعیت ورود کاربر را بررسی کنید و در صورت نبودن، به /login هدایت کنید
export default function ProfileLayout({ children }) {
  // const router  = useRouter();
  
  // const isAuthenticated = useSelector(
  //   (state) => state.auth.isAuthenticated
  // );

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     router.replace('/login');
  //   }
  // }, [isAuthenticated, router]);
  
  // if (!isAuthenticated) return null;

  return (
    <main className="px-[5%] pb-14 sm:px-[6%] sm:pt-1.5">
      <Breadcrumbs items={[{ label: 'خانه', href: '/' }, { label: 'حساب کاربری' }]} />
      <div className="grid items-start gap-5 tab:grid-cols-[270px_minmax(0,1fr)] tab:gap-8">
        <ProfileTabs />
        <section className="min-w-0">{children}</section>
      </div>
    </main>
  );
}
