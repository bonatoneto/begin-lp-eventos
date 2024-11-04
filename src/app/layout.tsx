import type { Metadata } from "next";
import "./globals.css";
import { Header } from "components/header";
import { Red_Hat_Display } from "next/font/google";
import Footer from "components/footer";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--red-hat-display",
});

export const metadata: Metadata = {
  title: "Bar da Begin",
  description: "Eventos do Bar da Begin",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='pt-BR'>
      <body className={`${redHatDisplay.variable} overflow-x-hidden antialiased bg-background`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
