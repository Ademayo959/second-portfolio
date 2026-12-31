import Image from "next/image";
import { FaBolt, FaTrophy } from "react-icons/fa6";
import { LuArrowUpRight } from "react-icons/lu";
import { beyond } from "@/data/portfolio";
import Container from "./ui/Container";
import RichText from "./ui/RichText";
import SectionHeading from "./ui/SectionHeading";

// How many gallery photos go in each row of the collage.
const ROWS = [4, 4, 4];

export default function BeyondWork() {
  const { main, gallery, side, contribution } = beyond;

  const rows = ROWS.map((count, r) => {
    const start = ROWS.slice(0, r).reduce((sum, n) => sum + n, 0);
    return gallery.slice(start, start + count);
  });

  return (
    <section id="beyond" className="bg-soft py-[120px] max-md:py-20 max-sm:py-16">
      <Container>
        <SectionHeading
          title="Beyond the Work"
          subtitle="The things I enjoy, value, and carry beyond my career."
        />

        <div className="mt-[70px] grid grid-cols-[54fr_46fr] gap-6 max-md:grid-cols-1 max-md:gap-5 max-sm:mt-10">
          <div className="rounded-[32px] bg-white px-10 pt-11 pb-10 max-sm:rounded-3xl max-sm:px-6 max-sm:pt-8 max-sm:pb-7">
            <h3 className="text-[28px] font-medium tracking-[-0.02em] text-ink max-sm:text-[24px]">
              {main.title}
            </h3>
            <div className="mt-5 space-y-3.5 text-[15.5px] leading-[1.5] text-[#8a8a92]">
              {main.paragraphs.map((p) => (
                <p key={p}>
                  <RichText text={p} />
                </p>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-night text-white">
                <FaTrophy size={12} />
              </span>
              <span className="text-base font-medium text-ink">{main.awardsLabel}</span>
            </div>
            <ul className="mt-3 max-w-[520px]">
              {main.awards.map((a) => (
                <li
                  key={a.text}
                  className="flex items-center gap-3 border-b border-black/[0.06] py-3.5 text-base text-ink last:border-b-0 max-sm:text-[15px]"
                >
                  <a.icon size={16} className="shrink-0 text-ink" aria-hidden="true" />
                  {a.text}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex min-h-[420px] flex-col gap-1.5 rounded-[32px] bg-white p-6 max-sm:rounded-3xl max-sm:p-4">
            {rows.map((row, r) => (
              <div key={r} className="flex flex-1 gap-1.5">
                {row.map((img, i) => (
                  <div
                    key={img.src}
                    className="relative min-h-[110px] overflow-hidden rounded-md max-sm:min-h-[80px]"
                    style={{ flexGrow: (i + r) % 3 === 1 ? 1.6 : 1, flexBasis: 0 }}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="240px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-[928fr_395fr] gap-6 max-md:mt-5 max-md:grid-cols-1 max-md:gap-5">
          <div className="rounded-[32px] bg-white px-10 py-11 max-sm:rounded-3xl max-sm:px-6 max-sm:py-8">
            <h3 className="text-[28px] font-medium tracking-[-0.02em] text-ink max-sm:text-[24px]">
              {side.title}
            </h3>
            <p className="mt-3.5 text-[15.5px] leading-[1.5] text-[#8a8a92]">
              <RichText text={side.text} />
            </p>
          </div>

          <div className="rounded-[32px] bg-white px-9 py-11 max-sm:rounded-3xl max-sm:px-6 max-sm:py-8">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-night text-white">
                <FaBolt size={12} />
              </span>
              <span className="text-base font-medium text-ink">{contribution.label}</span>
            </div>
            <ul className="mt-4 space-y-3 text-base text-ink max-sm:text-[15px]">
              {contribution.items.map((item) => (
                <li key={item.text} className="flex flex-wrap items-center gap-2">
                  {item.text}
                  {item.link && (
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center rounded-full bg-tint-orange px-3.5 text-[13px] font-medium"
                    >
                      {item.link.label}
                      <LuArrowUpRight size={13} className="ml-1" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
