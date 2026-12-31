import Image from "next/image";
import { FaCalendar, FaLocationDot } from "react-icons/fa6";
import type { Experience } from "@/data/portfolio";
import RichText from "../ui/RichText";

function Logo({ logo }: { logo: Experience["logo"] }) {
  return (
    <div className="flex h-10 items-center gap-2.5">
      {logo.icon && <logo.icon size={26} style={{ color: logo.color }} aria-hidden="true" />}
      {logo.src && (
        <Image
          src={logo.src}
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 rounded-[9px] object-contain"
        />
      )}
      <span
        className="text-[25px] leading-none font-bold tracking-[-0.03em] max-sm:text-[22px]"
        style={{ color: logo.color }}
      >
        {logo.text}
      </span>
    </div>
  );
}

export default function ExperienceCard({ item }: { item: Experience }) {
  const body = (
    <>
      <Logo logo={item.logo} />

      <h3 className="mt-[26px] text-[19px] font-semibold tracking-[-0.01em] text-ink max-sm:mt-5 max-sm:text-lg">
        {item.role}
      </h3>

      <div className="mt-2 flex items-center justify-between gap-4 text-[15.5px] text-[#55555d] max-sm:flex-col max-sm:items-start max-sm:gap-1.5 max-sm:text-[14.5px]">
        <span>{item.company}</span>
        <span className="flex items-center gap-6 max-sm:gap-4">
          <span className="flex items-center gap-2">
            <FaLocationDot size={12} className="text-ink" />
            {item.location}
          </span>
          <span className="flex items-center gap-2">
            <FaCalendar size={11} className="text-ink" />
            {item.date}
          </span>
        </span>
      </div>

      <div className="mt-6 space-y-3 text-[15.5px] leading-[1.5] text-[#8a8a92] max-sm:mt-5 max-sm:text-[15px]">
        {item.paragraphs.map((p) => (
          <p key={p}>
            <RichText text={p} />
          </p>
        ))}
      </div>

      {item.stack && (
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-12 max-sm:pt-8">
          <span className="text-[15.5px] text-[#55555d]">{item.stackLabel}</span>
          <span className="flex flex-wrap items-center gap-5">
            {item.stack.map(({ name, icon: Icon, color }) => (
              <Icon key={name} size={20} color={color} title={name} />
            ))}
          </span>
        </div>
      )}
    </>
  );

  const className =
    "flex h-full flex-col rounded-[32px] bg-white px-10 pt-12 pb-14 transition-shadow duration-300 hover:shadow-[0_10px_40px_rgba(16,24,40,0.06)] max-md:px-8 max-md:pt-10 max-md:pb-10 max-sm:rounded-3xl max-sm:px-6 max-sm:pt-8 max-sm:pb-8";

  return item.link ? (
    <a href={item.link} target="_blank" rel="noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}
