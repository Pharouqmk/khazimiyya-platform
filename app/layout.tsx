import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://khazimiyya-platform.vercel.app"),

  title: "Khazimiyya Herbal Medicine | Discover Our Products",

  description:
    "Explore Khazimiyya Herbal Medicine, discover our herbal products and contact our team for product information and enquiries.",

  openGraph: {
    title: "Khazimiyya Herbal Medicine",
    description:
      "Discover our products and connect with the Khazimiyya team.",
    url: "https://khazimiyya-platform.vercel.app",
    siteName: "Khazimiyya Herbal Medicine",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/images/Rustic%20Herbal%20Remedies%20Still%20Life.png",
        alt: "Khazimiyya Herbal Medicine botanical background",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Khazimiyya Herbal Medicine",
    description:
      "Discover our products and connect with the Khazimiyya team.",
    images: [
      "/images/Rustic%20Herbal%20Remedies%20Still%20Life.png",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
