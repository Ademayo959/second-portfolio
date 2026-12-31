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
  metadataBase: new URL("https://mayowa.tech"),
  icons: { icon: "/images/logo.jpg" },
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
