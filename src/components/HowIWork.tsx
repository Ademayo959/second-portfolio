import Image from "next/image";
import { process } from "@/data/portfolio";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";

export default function HowIWork() {
  return (
    <section id="process" className="bg-soft py-[120px] max-md:py-20 max-sm:py-16">
      <Container>
        <SectionHeading
          title="How I Work"
          subtitle="A simple process from understanding to execution."
        />

        <ul className="mt-[70px] grid grid-cols-3 gap-6 max-md:grid-cols-1 max-md:gap-5 max-sm:mt-10">
          {process.map(({ title, text, icon: Icon, image, imagePosition }) => (
            <li
              key={title}
              className="relative flex h-[464px] flex-col items-center justify-end overflow-hidden rounded-[32px] bg-black px-8 pb-11 text-center max-md:h-[400px] max-sm:h-[380px] max-sm:rounded-3xl max-sm:px-6"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover grayscale"
                style={{ objectPosition: imagePosition }}
              />
              {/* fade the photo into black at the bottom */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.25)_35%,rgba(0,0,0,0.85)_62%,#000_78%)]" />

              <div className="relative flex flex-col items-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-ink">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-[26px] font-medium tracking-[-0.015em] text-white max-sm:text-[23px]">
                  {title}
                </h3>
                <p className="mt-2.5 max-w-[360px] text-[15px] leading-[1.5] text-white/85">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
