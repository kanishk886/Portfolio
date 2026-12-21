import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kanishk Chauhan — Data Analyst & Data Science Portfolio",
  description:
    "Editorial portfolio of Kanishk Chauhan — Aspiring Data Analyst & Data Science Enthusiast specializing in Data Analytics, Machine Learning, Predictive Modeling, Python, SQL, and Power BI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${jakarta.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="bg-white text-[#080808] font-sans selection:bg-[#080808] selection:text-white overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
