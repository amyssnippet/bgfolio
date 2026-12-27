import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import { MotionConfig } from "motion/react";
import "./globals.css";

const anek = Anek_Latin({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-anek",
});

const description =
  "Physicist and assistant professor in Mumbai. Research in stress-sensing wearables, quantum computing, machine learning and renewable energy.";

export const metadata: Metadata = {
  title: {
    default: "Bhagyashree Gaikwad, physicist and assistant professor",
    template: "%s | Bhagyashree Gaikwad",
  },
  description,
  openGraph: { title: "Bhagyashree Gaikwad", description, type: "profile" },
};

export const viewport: Viewport = { themeColor: "#06163a", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={anek.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <MotionConfig reducedMotion="user">
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
