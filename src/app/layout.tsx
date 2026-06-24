import type { Metadata } from "next";
import "./globals.css";
import LayoutWrapper from "./layoutWrapper";

export const metadata: Metadata = {
  title: "Meal App - Temukan Resep Terbaik dari Seluruh Dunia",
  description:
    "Jelajahi ribuan resep lezat dari berbagai penjuru dunia. Masak lebih mudah, lebih menyenangkan dengan Meal App.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}
