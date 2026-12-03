import localFont from "next/font/local";
import "./globals.css";
import DebugNavigationSidebar from "./components/DebugNavigationSidebar";
import PhoneFrame from "./components/PhoneFrame";
import { ToastProvider } from "./components/Toast";

const lufga = localFont({
  src: [
    {
      path: "../public/fonts/LufgaRegular/font.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/LufgaItalic/font.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/LufgaMedium/font.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/LufgaSemiBold/font.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/LufgaBold/font.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/LufgaExtraBold/font.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../public/fonts/LufgaBlack/font.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-lufga",
});

// viewport-fit=cover lets screens pad for the iOS home indicator with
// env(safe-area-inset-bottom).
export const viewport = {
  viewportFit: "cover",
};

export const metadata = {
  title: "Prototype",
  description: "A new prototype",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${lufga.variable} h-full antialiased`}>
      <body className="min-h-full">
        <PhoneFrame>
          <ToastProvider>{children}</ToastProvider>
        </PhoneFrame>
        <DebugNavigationSidebar />
      </body>
    </html>
  );
}
