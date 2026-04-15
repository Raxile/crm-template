import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import SideBarProvider from "../components/layout/SideBar/SideBarProvider";
import ThemeRegistry from "../components/layout/theme/ThemeRegistry";



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <SideBarProvider>
          <Header /> 
          {children}
          <Footer />
          </SideBarProvider>
          </ThemeRegistry>
      </body>
    </html>
  );
}