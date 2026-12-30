import { LuArrowUpRight } from "react-icons/lu";
import { paymentMethods, services } from "@/data/portfolio";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";

export default function Services() {
  return (
    <section id="services" className="bg-white pt-[120px] pb-[140px] max-md:py-20 max-sm:py-16">
      <Container>
        <SectionHeading
          title="Ways to Work Together"
          subtitle="Different needs. One builder to bring them to life."
        />

        <ul className="mt-[70px] grid grid-cols-3 gap-6 max-md:grid-cols-1 max-md:gap-5 max-sm:mt-10">
          {services.map(({ title, text, icon: Icon, tint, price, href }) => (
            <li
              key={title}
              className="flex flex-col items-center rounded-[32px] bg-soft px-10 pt-11 pb-11 text-center max-lg:px-7 max-sm:rounded-3xl max-sm:px-6 max-sm:pt-9 max-sm:pb-8"
            >
              <span className={`flex h-[60px] w-[60px] items-center justify-center rounded-full ${tint}`}>
                <Icon size={20} className="text-ink" />
              </span>
              <h3 className="mt-6 text-[28px] font-medium tracking-[-0.02em] text-ink max-lg:text-[24px]">
                {title}
              </h3>
              <p className="mt-3 max-w-[340px] text-[15px] leading-[1.5] text-[#8a8a92]">
                {text}
              </p>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group mt-8 flex w-full items-center gap-3.5"
              >
                <span className="flex h-[52px] flex-1 items-center justify-center rounded-full bg-white text-[15px] text-ink shadow-[0_1px_3px_rgba(16,24,40,0.04)]">
                  From&nbsp;<strong className="font-semibold">{price}</strong>/hr
                </span>
                <span className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-night text-white transition-transform duration-200 group-hover:rotate-45">
                  <LuArrowUpRight size={18} />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-[62px] flex flex-wrap items-center justify-center gap-x-4 gap-y-3 max-sm:mt-10">
          <span className="text-[15px] text-muted">Accepted Payment Methods</span>
          <ul className="flex flex-wrap items-center justify-center gap-2.5">
            {paymentMethods.map(({ name, icon: Icon, color }) => (
              <li
                key={name}
                title={name}
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-soft"
              >
                <Icon size={16} color={color} />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
