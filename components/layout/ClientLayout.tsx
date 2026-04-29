'use client';

import { usePathname } from 'next/navigation';
import { Box } from '@mui/material';
import SideBarProvider from './SideBar/SideBarProvider';
import Header from './Header';
import Footer from './Footer';

const AUTH_ROUTES = ['/login', '/register', '/forgot-password'];

export default function ClientLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname?.startsWith(route));

  if (isAuthRoute) {
    return <>{children}</>;
  }

  return (
    <SideBarProvider>
      <Header />
      <Box sx={{ px: 1.5, height: '100%', backgroundColor: 'surface.overlay' }}>{children}</Box>
      <Footer />
    </SideBarProvider>
  );
}
