import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "OpsPilot Client Onboarding | A better first experience. From day one.",
  description:
    "Complete B2B SaaS client onboarding platform for agencies, consultants, and service providers.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
