import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MedConnect — AI-Powered Emergency Healthcare Network",
  description:
    "MedConnect connects citizens, responders, and healthcare intelligence to deliver faster emergency response and AI-assisted health screening. Transform emergency healthcare with artificial intelligence.",
  keywords: [
    "healthcare AI",
    "emergency response",
    "health screening",
    "AI health assistant",
    "medical AI",
    "MedConnect",
    "healthcare intelligence",
    "telemedicine",
  ],
  openGraph: {
    title: "MedConnect — AI-Powered Emergency Healthcare Network",
    description:
      "Connecting citizens, responders, and healthcare intelligence for faster emergency response.",
    type: "website",
    url: "https://medconnect.ai",
    siteName: "MedConnect",
  },
  twitter: {
    card: "summary_large_image",
    title: "MedConnect — AI-Powered Emergency Healthcare Network",
    description:
      "Connecting citizens, responders, and healthcare intelligence for faster emergency response.",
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
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
