"use client";

import { useState } from "react";
import {
  experienceFilters,
  experiences,
  profile,
  type ExperienceFilter,
} from "@/data/portfolio";
import Container from "../ui/Container";
import PillButton from "../ui/PillButton";
import SectionHeading from "../ui/SectionHeading";
import ExperienceCard from "./ExperienceCard";

export default function Experience() {
  const [filter, setFilter] = useState<ExperienceFilter>("All");
  const visible =
    filter === "All" ? experiences : experiences.filter((e) => e.category === filter);

  return (
    <section id="experience" className="bg-soft py-[120px] max-md:py-20 max-sm:py-16">
      <Container>
        <SectionHeading
          title="Career Experience"
          subtitle="Where I've worked and what I've built."
        />

        <div
          role="tablist"
          aria-label="Filter experience"
          className="mt-10 flex flex-wrap justify-center gap-2.5 max-sm:mt-8 max-sm:gap-2"
        >
          {experienceFilters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`h-12 rounded-full px-6 text-base font-medium transition-colors duration-200 max-sm:h-10 max-sm:px-4 max-sm:text-sm ${
                filter === f
                  ? "bg-night text-white"
                  : "bg-white text-ink shadow-[0_1px_3px_rgba(16,24,40,0.05)] hover:bg-[#fbfbfb]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-[50px] grid grid-cols-2 gap-6 max-md:grid-cols-1 max-md:gap-5 max-sm:mt-8 max-sm:gap-4">
          {visible.map((item) => (
            <ExperienceCard key={item.company} item={item} />
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <PillButton href={profile.resume} variant="white">
            View All Experience
          </PillButton>
        </div>
      </Container>
    </section>
  );
}
