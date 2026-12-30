import { marqueeWords } from "@/data/portfolio";

export default function WordMarquee() {
  const loop = [...marqueeWords, ...marqueeWords];

  return (
    <div className="fade-x overflow-hidden border-y border-[#ececec] py-[30px] max-sm:py-5">
      <ul
        className="flex w-max animate-marquee items-center"
        style={{ ["--marquee-duration" as string]: "35s" }}
      >
        {loop.map((word, i) => (
          <li
            key={`${word}-${i}`}
            aria-hidden={i >= marqueeWords.length}
            className="flex items-center text-[28px] whitespace-nowrap text-[#5f5f67] max-sm:text-[20px]"
          >
            <span className="px-12 text-xl text-[#a8a8ae] max-sm:px-6 max-sm:text-base">+</span>
            {word}
          </li>
        ))}
      </ul>
    </div>
  );
}
