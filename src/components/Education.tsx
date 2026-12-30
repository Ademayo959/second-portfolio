import Image from "next/image";
import { FaCalendar } from "react-icons/fa6";
import { education } from "@/data/portfolio";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="bg-white py-[120px] max-md:py-20 max-sm:py-16">
      <Container>
        <SectionHeading
          title="Academic Journey"
          subtitle="The foundation behind how I learn and think."
        />

        <ul className="mt-[70px] grid grid-cols-3 gap-6 max-md:grid-cols-1 max-md:gap-12 max-sm:mt-12">
          {education.map((e) => (
            <li key={e.school} className="flex flex-col items-center text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_2px_14px_rgba(16,24,40,0.07)]">
                {e.logo ? (
                  <Image src={e.logo} alt="" width={44} height={44} className="object-contain" />
                ) : (
                  <span className="text-[13px] font-bold tracking-tight text-ink">
                    {e.initials}
                  </span>
                )}
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-[-0.01em] text-ink">
                {e.school}
              </h3>
              <p className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-[15px] text-[#8a8a92]">
                <span>{e.degree}</span>
                <span className="flex items-center gap-2">
                  <FaCalendar size={11} className="text-ink" />
                  {e.date}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
