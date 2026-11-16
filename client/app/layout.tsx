import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { StoreShell } from "../components/StoreShell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", weight: ["500","600","700","800"] });
export const metadata: Metadata = {
  title: "Forge & Form | Automotive parts, thoughtfully sourced",
  description: "A demo automotive parts storefront.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable}`}>
        <StoreShell>{children}</StoreShell>
      </body>
    </html>
  );
}
