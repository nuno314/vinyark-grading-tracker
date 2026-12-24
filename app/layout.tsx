import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { SampleBanner } from "@/components/SampleBanner";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vineyark",
  description:
    "Prototype Vineyark: sản phẩm, thẻ, dịch vụ grading và tra cứu mã gửi.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className={beVietnam.className}>
        <SampleBanner />
        <SiteHeader />
        <main className="page">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
