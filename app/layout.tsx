import Footer from '../components/layout/Footer';
import Header from '../components/layout/Header';
import SideBarProvider from '../components/layout/SideBar/SideBarProvider';
import ThemeRegistry from '../components/layout/theme/ThemeRegistry';
import ToastProvider from '../providers/ToastProvider';
import { Box } from '@mui/material';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css"
        />
      </head>
      <body>
        <ThemeRegistry>
          <ToastProvider>
            <SideBarProvider>
              <Header />
              <Box sx={{ px: 1.5, height: '100%', backgroundColor: 'surface.overlay' }}>
                {children}
              </Box>
              <Footer />
            </SideBarProvider>
          </ToastProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
