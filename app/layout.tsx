import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = "Ahmed Maher | Senior Flutter Developer";
const description =
  "Senior Flutter Developer with 5+ years of experience shipping real-time iOS and Android apps. 12+ apps delivered end to end and 50K+ downloads. Open to remote roles worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmed-maher-portfolio-ten.vercel.app"),
  title,
  description,
  keywords: [
    "Ahmed Maher",
    "Senior Flutter Developer",
    "Flutter Developer",
    "Dart",
    "Mobile App Developer",
    "iOS and Android",
    "Clean Architecture",
    "Firebase",
    "Remote Flutter Developer",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/profile/ahmed.png", width: 700, height: 900, alt: "Ahmed Maher" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/profile/ahmed.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
