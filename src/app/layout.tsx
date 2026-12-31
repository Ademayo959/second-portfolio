import type { Metadata } from "next";
import { Bricolage_Grotesque, Mrs_Saint_Delafield } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const signature = Mrs_Saint_Delafield({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Olúwàmâyõwá Adeleye | Software Engineer & Builder",
  description:
    "Portfolio of Olúwàmâyõwá Adeleye Charles, a software engineering student at FUTA building VoteLive, Reekol, futaEVENTS and Cascade.js.",
  // Link previews (WhatsApp, X, LinkedIn) need absolute image URLs on the
  // domain the site is served from. Set SITE_URL in Vercel if you add a
  // custom domain like https://www.mayowa.tech.
  metadataBase: new URL(process.env.SITE_URL ?? "https://second-portfolio-ashy.vercel.app"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${signature.variable} antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
