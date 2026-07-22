import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Accredian Enterprise | Upskill Your Workforce",
  description:
    "Accredian Enterprise delivers tailored corporate training, skill gap analysis, and workforce upskilling solutions. Empower your teams with Gen-AI, Product, Leadership, and Tech programs.",
  keywords:
    "corporate training, enterprise upskilling, workforce development, Gen-AI training, leadership programs",
  openGraph: {
    title: "Accredian Enterprise | Upskill Your Workforce",
    description:
      "Tailored learning solutions for enterprises. Skill gap analysis, customized training plans, and flexible program delivery.",
    type: "website",
    url: "https://enterprise.accredian.com",
    siteName: "Accredian Enterprise",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
