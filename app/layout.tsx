import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/CartContext";

export const metadata: Metadata = {
  title: "DIESEL — UAE Official Store",
  description: "Diesel UAE homepage clone built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
