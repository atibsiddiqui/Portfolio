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
  title: "Mohd Atib Siddiqui | Software Engineer Portfolio",
  description:
    "Portfolio of Mohd Atib Siddiqui - Computer Science Engineering Student, Software Developer, AI Enthusiast, and Full Stack Web Developer.",

  keywords: [
    "Mohd Atib Siddiqui",
    "Atib",
    "Portfolio",
    "Software Engineer",
    "Web Developer",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Python",
    "Java",
    "Artificial Intelligence",
  ],

  authors: [{ name: "Mohd Atib Siddiqui" }],

  creator: "Mohd Atib Siddiqui",

  themeColor: "#7C3AED",

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    title: "Mohd Atib Siddiqui | Portfolio",
    description:
      "Explore my portfolio showcasing projects, skills, experience, and achievements in Software Development and Artificial Intelligence.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#070B17] text-white antialiased overflow-x-hidden">

        {/* Floating Particles */}
        <div className="particles"></div>

        {/* Main Content */}
        {children}

      </body>
    </html>
  );
}