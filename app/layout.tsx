import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cn } from "@/lib/utils";
import { siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Muntakimur Rahaman — AI & Cybersecurity Researcher",
    template: "%s | Muntakimur Rahaman",
  },
  description:
    "Muntakimur Rahaman is a graduate researcher in cybersecurity and networking at Multimedia University, working on AI-enabled cyber-physical systems security, privacy-preserving network monitoring, and quantum-safe networking.",
  keywords: [
    "Muntakimur Rahaman",
    "AI security",
    "cybersecurity researcher",
    "AI-enabled CPS security",
    "privacy-preserving network monitoring",
    "encrypted traffic classification",
    "anomaly detection",
    "zero-day detection",
    "post-quantum cryptography",
    "quantum key distribution",
    "O-RAN security",
    "Multimedia University",
    "PhD applicant",
  ],
  authors: [{ name: "Muntakimur Rahaman", url: siteUrl }],
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    type: "profile",
    title: "Muntakimur Rahaman — AI & Cybersecurity Researcher",
    description:
      "Research on AI-enabled cyber-physical systems security, privacy-preserving network monitoring, and quantum-safe networking.",
    url: `${siteUrl}/`,
    siteName: "Muntakimur Rahaman",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muntakimur Rahaman — AI & Cybersecurity Researcher",
    description:
      "Research on AI-enabled cyber-physical systems security, privacy-preserving network monitoring, and quantum-safe networking.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={cn(
          inter.variable,
          serif.variable,
          "min-h-screen flex flex-col antialiased"
        )}
      >
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
