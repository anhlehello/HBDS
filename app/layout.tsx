import type { Metadata } from "next";
import { Be_Vietnam_Pro, Phudu, Baloo_2 } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  weight: ["400", "500", "600", "700"],
  variable: "--font-vietnam",
});

const phudu = Phudu({
  weight: ["400", "500", "700"],
  variable: "--font-phudu",
});

const baloo = Baloo_2({
  weight: ["400", "500", "700", "800"],
  subsets: ["latin"],
  variable: "--font-baloo",
});

export const metadata: Metadata = {
  title: "Lantern Page",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body
        className={`
          ${beVietnamPro.variable}
          ${phudu.variable}
          ${baloo.variable}
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}



