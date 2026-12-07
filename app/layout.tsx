import type { Metadata, Viewport } from "next";
import { EB_Garamond, Urbanist } from "next/font/google";
import "./globals.css";

// EB Garamond nos textos, Urbanist na marca e nos botões
const livro = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-livro",
});

const marca = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-marca",
});

export const metadata: Metadata = {
  title: "Editora Gnosis",
  // Tirar o noindex ao publicar
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#005095",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${livro.variable} ${marca.variable}`}>
      <body>{children}</body>
    </html>
  );
}
