import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import SideBarProvider from "../components/layout/SideBar/SideBarProvider";
import ThemeRegistry from "../components/layout/theme/ThemeRegistry";
import ToastProvider from "../providers/ToastProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <ToastProvider>
            <SideBarProvider>
              <Header />
              {children}
              <Footer />
            </SideBarProvider>
          </ToastProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}