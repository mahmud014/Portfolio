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

const SITE_URL = "https://shukur-portfolio.vercel.app";
const OG_IMAGE = "https://i.postimg.cc/6q3HkpMk/media-generation-shukur-og-banner-0-a3bc22b4-58f9-4b99-916c-ea6e7df8ffc9.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Shukur Mahmud - Web Developer & Customer Support Specialist",
  description: "Hire a Full-Stack Web Developer in Bangladesh \u2014 Md. Shukur Mahmud builds fast business websites, e-commerce stores & web apps with React, Next.js & Node.js.",
  keywords: ["Web Developer", "Customer Support Specialist", "React", "Next.js", "Node.js", "MongoDB", "Full-Stack Developer", "Portfolio", "Shukur Mahmud", "Md. Shukur Mahmud", "Web Developer Bangladesh", "Web Developer Tangail", "Hire Web Developer", "Freelance Web Developer Bangladesh", "E-commerce Website Developer", "Business Website Developer", "Website Developer Bangladesh"],
  authors: [{ name: "Md. Shukur Mahmud", url: SITE_URL }],
  creator: "Md. Shukur Mahmud",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  verification: {
    google: "CQ02diet9mqSW-TW1FG5dS274bAhBTYWoIFM6GzXhWE",
  },
  openGraph: {
    title: "Shukur Mahmud - Web Developer & Customer Support Specialist",
    description: "Full-Stack Web Developer in Bangladesh building business websites, e-commerce stores and web apps with React, Next.js and Node.js. Based in Tangail, working with clients worldwide.",
    url: SITE_URL,
    siteName: "Shukur Mahmud Portfolio",
    type: "website",
    locale: "en_US",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Md. Shukur Mahmud - Web Developer & Customer Support Specialist" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shukur Mahmud - Web Developer & Customer Support Specialist",
    description: "Full-Stack Web Developer in Bangladesh building business websites, e-commerce stores and web apps with React, Next.js and Node.js. Based in Tangail, working with clients worldwide.",
    images: [OG_IMAGE],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Md. Shukur Mahmud",
  url: SITE_URL,
  image: `${SITE_URL}/Shukur-pic.png`,
  jobTitle: ["Web Developer", "Customer Support Specialist"],
  description:
    "Web Developer & Customer Support Specialist skilled in React, Next.js, Node.js and MongoDB, based in Tangail, Bangladesh.",
  email: "mailto:anik955720@gmail.com",
  worksFor: [
    { "@type": "Organization", name: "Digitavision Ltd" },
    { "@type": "Organization", name: "Grow Business Solutions" },
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tangail Sadar",
    addressRegion: "Tangail",
    addressCountry: "BD",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "European University of Bangladesh",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "JavaScript",
    "Customer Support",
  ],
  sameAs: ["https://github.com/mahmud014"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${poppins.variable} font-display antialiased bg-background-dark text-white`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Toaster position="top-right" reverseOrder={false} />
      </body>
    </html>
  );
}
