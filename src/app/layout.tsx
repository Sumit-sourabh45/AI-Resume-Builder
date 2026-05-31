import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResumeBuilder — Create Professional Resumes Instantly",
  description:
    "Build stunning, professional resumes with smart summaries. Choose from beautiful templates, preview in real-time, and download as PDF. Free and easy to use.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Merriweather:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
