import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Shukur Mahmud - Web Developer & Customer Support Specialist",
  description: "Md. Shukur Mahmud is a Web Developer & Customer Support Specialist skilled in React, Next.js, Node.js and MongoDB. Currently working at Digitavision Ltd and Grow Business Solutions.",
  keywords: ["Web Developer", "Customer Support Specialist", "React", "Next.js", "Node.js", "MongoDB", "Full-Stack Developer", "Portfolio", "Shukur Mahmud"],
  authors: [{ name: "Md. Shukur Mahmud" }],
  openGraph: {
    title: "Shukur Mahmud - Web Developer & Customer Support Specialist",
    description: "Web Developer & Customer Support Specialist building modern web apps with React, Next.js and Node.js.",
    type: "website",
    locale: "en_US",
    images: [{ url: "/Shukur-pic.png", width: 640, height: 640, alt: "Md. Shukur Mahmud" }],
  },
  twitter: {
    card: "summary",
    title: "Shukur Mahmud - Web Developer & Customer Support Specialist",
    description: "Web Developer & Customer Support Specialist building modern web apps with React, Next.js and Node.js.",
    images: ["/Shukur-pic.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${poppins.variable} font-display antialiased bg-background-dark text-white`}>
        {children}
        <Toaster position="top-right" reverseOrder={false} />
      </body>
    </html>
  );
}
