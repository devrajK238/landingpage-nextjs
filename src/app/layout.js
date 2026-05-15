import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/globals/globals.css";
import 'bootstrap/dist/css/bootstrap.min.css';


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: 'Your Landing Page',
  description: 'Best landing page for business growth',
  keywords: ['business', 'marketing', 'development'],
  openGraph: {
    title: 'Your Landing Page',
    description: 'SEO optimized Next.js website',
    url: 'https://yourdomain.com',
    siteName: 'Your Brand',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
        <head><link rel="stylesheet" href="/fonts/stylesheet.css" /></head>
      <body>{children}</body>
    </html>
  );
}