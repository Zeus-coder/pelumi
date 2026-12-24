import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/index";
import { GoogleTagManager } from "@next/third-parties/google";

export const metadata: Metadata = {
  title: "Bamisebi Pelumi — Mobile & Full-Stack Developer",
  description:
    "Mobile and full-stack developer with 6 years of experience building robust and scalable apps with React Native, Expo, Next.js and Go.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <GoogleTagManager gtmId="G-F9S879P7VG" />
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
