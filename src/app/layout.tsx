import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "What We Can Build | Position Xero",
  robots: { index: false, follow: false },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body data-menu-open="false" data-section="kv">
        {children}
      </body>
    </html>
  );
}
