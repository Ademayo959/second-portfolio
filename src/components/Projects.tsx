import Image from "next/image";
import { projects, projectsCta } from "@/data/portfolio";
import Container from "./ui/Container";
import PillButton from "./ui/PillButton";
import SectionHeading from "./ui/SectionHeading";

export default function Projects() {
  // Duplicate the list so the marquee loops seamlessly.
  const loop = [...projects, ...projects];

  return (
    <section id="projects" className="bg-white py-[125px] max-md:py-20 max-sm:py-16">
      <Container>
        <SectionHeading
          title="Recent Projects"
          subtitle="A collection of ideas shaped into meaningful work."
        />
      </Container>

      <div className="fade-x group mt-[72px] overflow-hidden max-sm:mt-10">
        <ul
          className="flex w-max animate-marquee gap-6 pr-6 group-hover:[animation-play-state:paused] max-sm:gap-4 max-sm:pr-4"
          style={{ ["--marquee-duration" as string]: "45s" }}
        >
          {loop.map((p, i) => (
            <li key={`${p.name}-${i}`} aria-hidden={i >= projects.length}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                tabIndex={i >= projects.length ? -1 : undefined}
                className="group/card relative block h-[268px] w-[364px] overflow-hidden rounded-3xl bg-soft max-md:h-[220px] max-md:w-[300px] max-sm:h-[180px] max-sm:w-[245px] max-sm:rounded-[20px]"
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="364px"
                  className="object-cover object-top transition-transform duration-500 group-hover/card:scale-[1.04]"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-medium text-ink opacity-0 backdrop-blur transition-opacity duration-300 group-hover/card:opacity-100">
                  {p.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 flex justify-center">
        <PillButton href={projectsCta.href} variant="gray" className="h-[58px] px-[26px]">
          {projectsCta.label}
        </PillButton>
      </div>
    </section>
  );
}
