import { FaFileLines, FaPenNib } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi2";
import { SiGooglemeet } from "react-icons/si";
import { cta, profile } from "@/data/portfolio";
import Eyes from "./Eyes";
import RichText from "./ui/RichText";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-[56px] max-md:pt-10"
    >
      <div className="flex flex-col items-center px-5 text-center">
        <p className="flex items-center gap-2 text-[17px] text-muted max-sm:text-[15px]">
          <profile.greetingIcon size={18} className="text-ink" aria-hidden="true" />
          {profile.greeting}
        </p>

        <h1 className="mt-3 text-[120px] leading-[1.02] font-bold tracking-[-0.045em] text-ink max-lg:text-[100px] max-md:text-[76px] max-sm:text-[46px]">
          I&apos;m {profile.firstName}
        </h1>

        <div className="mt-11 flex items-center gap-3.5 max-sm:mt-7 max-sm:gap-2.5">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-tint-purple max-sm:h-10 max-sm:w-10">
            <FaPenNib size={15} />
          </span>
          <span className="flex h-[50px] items-center gap-2.5 rounded-full bg-tint-blue px-6 text-lg font-medium text-ink max-sm:h-10 max-sm:px-4 max-sm:text-[15px]">
            <HiSparkles size={18} />
            {profile.badge}
          </span>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-tint-orange max-sm:h-10 max-sm:w-10">
            <FaFileLines size={14} />
          </span>
        </div>

        <p className="mt-6 text-[17px] text-muted max-sm:text-[15px]">
          <RichText text={profile.tagline} strongClassName="font-medium text-ink" />{" "}
          <profile.taglineIcon size={17} className="-mt-0.5 inline text-ink" aria-hidden="true" />
        </p>

        <a
          href={cta.href}
          target="_blank"
          rel="noreferrer"
          className="mt-12 inline-flex h-[52px] items-center gap-3 rounded-full bg-night px-8 text-base font-medium text-white transition-transform duration-200 hover:-translate-y-0.5 max-sm:mt-9 max-sm:h-12 max-sm:px-6 max-sm:text-[15px]"
        >
          <SiGooglemeet size={18} color="#00ac47" />
          {cta.label}
        </a>
      </div>

      {/* Eyes peek out from behind the next section */}
      <div className="mt-[88px] h-[108px] max-md:mt-16 max-md:h-[88px] max-sm:h-[66px]">
        <Eyes />
      </div>
    </section>
  );
}
