import "./globals.css";
import Navbar from "../../components/Navbar";
import SessionProviderWrapper from "../../components/SessionProviderWrapper";

export const metadata = {
  title: "Next.js Dashboard",
  description: "Secure & Optimized Next.js App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <SessionProviderWrapper>
          <Navbar />
          <main>{children}</main>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
