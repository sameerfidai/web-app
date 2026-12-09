import type { Metadata } from "next";
import { STIX_Two_Text } from "next/font/google";
import "./globals.css";

const stix = STIX_Two_Text({
  variable: "--font-stix",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const description =
  "Senior software engineer at AT&T building AI agents, retrieval systems, and production evals. M.S. computer science (machine learning) at Georgia Tech.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sameerfidai.com"),
  title: "Sameer Fidai · Senior Software Engineer, AI",
  description,
  openGraph: {
    title: "Sameer Fidai · Senior Software Engineer, AI",
    description,
    url: "https://www.sameerfidai.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${stix.variable} antialiased`}>{children}</body>
    </html>
  );
}
