import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nimesh-u-portfolio.vercel.app"),
  title: "Nimesh U | Creative Developer Portfolio",
  description:
    "Cinematic portfolio for Nimesh U, an integrated MCA student building interactive products, voice demos, experiments, and polished full-stack experiences.",
  keywords: [
    "Nimesh U",
    "portfolio",
    "Next.js developer",
    "integrated MCA student",
    "creative developer",
    "interactive portfolio",
  ],
  openGraph: {
    title: "Nimesh U | Creative Developer Portfolio",
    description:
      "Interactive portfolio blending full-stack engineering, product design instincts, and experimental builds.",
    url: "https://nimesh-u-portfolio.vercel.app",
    siteName: "Nimesh U Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nimesh U | Creative Developer Portfolio",
    description:
      "Interactive portfolio blending full-stack engineering, product design instincts, and experimental builds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
