import { FaGlobe, FaRegCopyright } from "react-icons/fa6";
import { footer, profile, socials } from "@/data/portfolio";
import Container from "../ui/Container";
import WordMarquee from "../WordMarquee";
import CopyEmailButton from "./CopyEmailButton";

export default function Footer() {
  return (
    <footer id="contact" className="bg-soft pt-[100px] pb-[100px] max-md:pt-16 max-md:pb-16 max-sm:pt-12 max-sm:pb-10">
      <WordMarquee />

      <Container className="mt-20 max-sm:mt-12">
        <div className="rounded-[40px] bg-night px-10 pt-24 pb-16 text-center shadow-[0_30px_60px_-20px_rgba(12,14,21,0.35)] max-md:pt-16 max-sm:rounded-[28px] max-sm:px-5 max-sm:pt-12 max-sm:pb-10">
          <h2 className="text-[48px] leading-[1.1] font-bold tracking-[-0.035em] text-white max-md:text-[38px] max-sm:text-[30px]">
            {footer.heading}
          </h2>
          <p className="mt-4 text-[17px] text-white/80 max-sm:text-[15px]">{footer.subheading}</p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 max-sm:mt-8 max-sm:gap-3">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center rounded-full bg-white px-8 text-base font-medium text-ink transition-transform hover:-translate-y-0.5 max-sm:h-12 max-sm:px-6 max-sm:text-[15px]"
            >
              Let&apos;s Connect
            </a>
            <CopyEmailButton email={profile.email} />
          </div>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/70 text-white transition-colors hover:bg-white hover:text-ink"
                >
                  <Icon size={17} />
                </a>
              </li>
            ))}
          </ul>

          <p
            aria-label={`Signed, ${footer.signature}`}
            className="mt-10 font-signature text-[64px] leading-none text-white max-sm:text-[52px]"
          >
            {footer.signature}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-2 text-sm text-white/70 max-sm:flex-col max-sm:text-[13px]">
            <span className="flex items-center gap-2">
              <FaGlobe size={12} />
              {footer.madeWith}
            </span>
            <span className="flex items-center gap-2">
              <FaRegCopyright size={12} />
              {footer.copyright}
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
