import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pavan Byagari | World-Class Software Engineer Portfolio",
  description: "Electronics & Communication Engineering student passionate about full stack development. Proficient in Java, Python, Spring Boot, React.js, and MySQL. Discover recent projects, achievements, and professional qualifications.",
  keywords: ["Pavan Byagari", "Software Engineer", "Java Developer", "Python Developer", "Full Stack Developer", "ServiceNow Administrator", "ECE Engineer Portfolio"],
  authors: [{ name: "Pavan Byagari" }],
  openGraph: {
    title: "Pavan Byagari | World-Class Software Engineer Portfolio",
    description: "Electronics & Communication Engineering student passionate about full stack development. Proficient in Java, Python, Spring Boot, React.js, and MySQL.",
    url: "https://github.com/Pavan9912",
    siteName: "Pavan Byagari Portfolio",
    images: [
      {
        url: "https://github.com/Pavan9912.png",
        width: 800,
        height: 600,
        alt: "Pavan Byagari Developer Profile",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pavan Byagari | World-Class Software Engineer Portfolio",
    description: "Electronics & Communication Engineering student passionate about full stack development. Proficient in Java, Python, Spring Boot, React.js, and MySQL.",
    images: ["https://github.com/Pavan9912.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full select-none">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${inter.variable} ${outfit.variable} min-h-full antialiased`}>
        {children}
      </body>
    </html>
  );
}
