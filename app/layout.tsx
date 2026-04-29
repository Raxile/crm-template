import ThemeRegistry from '../components/layout/theme/ThemeRegistry';
import ClientLayout from '../components/layout/ClientLayout';
import ToastProvider from '../providers/ToastProvider';

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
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
            <ClientLayout>{children}</ClientLayout>
          </ToastProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
