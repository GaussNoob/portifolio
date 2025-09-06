import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

const jetBrains = JetBrains_Mono({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portifolio",
  description: "Portifolio Pedro Henrique Galvao Loureiro",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`bg-slate-900 
        ${jetBrains.variable}  antialiased`}>
        <Header />

        {children}
        <Footer />
      </body>
    </html>
  );
}
