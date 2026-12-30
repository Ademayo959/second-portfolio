import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaFileLines } from "react-icons/fa6";
import { profile } from "@/data/portfolio";
import Container from "../ui/Container";

export default function BlogHeader({ back = { href: "/", label: "Portfolio" } }) {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md">
      <Container className="flex h-24 items-center justify-between max-md:h-[72px]">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Home">
          <Image src={profile.logo} alt="" width={38} height={38} className="rounded-[10px] max-sm:h-8 max-sm:w-8" />
          <span className="text-[21px] font-bold tracking-[-0.03em] max-sm:text-lg">{profile.firstName}.</span>
        </Link>
        <div className="flex items-center gap-3 max-sm:gap-2">
          <Link
            href={back.href}
            className="flex h-11 items-center gap-2 rounded-full bg-pill px-5 text-[15px] text-[#3c3c44] hover:bg-[#ededed] max-sm:h-10 max-sm:px-4 max-sm:text-sm"
          >
            <FaArrowLeft size={12} className="text-ink" />
            {back.label}
          </Link>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 items-center gap-2 rounded-full bg-night px-5 text-[15px] text-white max-sm:hidden"
          >
            <FaFileLines size={13} />
            Resume
          </a>
        </div>
      </Container>
    </header>
  );
}
