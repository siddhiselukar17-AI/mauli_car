import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreShell } from "../components/StoreShell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
export const metadata: Metadata = {
  title: "Mauli Car World | Car accessories & parts",
  description: "Shop car accessories and parts from Mauli Car World.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}`}>
        <StoreShell>{children}</StoreShell>
      </body>
    </html>
  );
}
