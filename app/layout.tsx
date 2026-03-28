import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yuva Akhil — CS Student & Builder",
  description:
    "Portfolio of Yuva Akhil, CS student from Visakhapatnam who builds real products using AI tools.",
  openGraph: {
    title: "Yuva Akhil — CS Student & Builder",
    description:
      "Portfolio of Yuva Akhil, CS student from Visakhapatnam who builds real products using AI tools.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

import Cursor from "./components/Cursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Cursor />
        {children}
      </body>
    </html>
  );
}
