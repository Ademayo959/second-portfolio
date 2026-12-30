"use client";

import { useEffect, useRef } from "react";

/** Two cartoon eyes whose pupils follow the cursor. */
export default function Eyes() {
  const eyes = useRef<(HTMLDivElement | null)[]>([]);
  const pupils = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        eyes.current.forEach((eye, i) => {
          const pupil = pupils.current[i];
          if (!eye || !pupil) return;
          const r = eye.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          const angle = Math.atan2(dy, dx);
          // How far the pupil can travel inside the eye
          const max = r.width * 0.19;
          const dist = Math.min(max, Math.hypot(dx, dy) / 6);
          pupil.style.transform = `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px))`;
        });
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // Initial look: slightly up and outward, like the design.
  const initial = [
    "translate(calc(-50% + 22px), calc(-50% - 28px))",
    "translate(calc(-50% + 14px), calc(-50% - 32px))",
  ];

  return (
    <div className="flex justify-center gap-8 max-sm:gap-5" aria-hidden="true">
      {[0, 1].map((i) => (
        <div
          key={i}
          ref={(el) => {
            eyes.current[i] = el;
          }}
          className="relative h-[198px] w-[198px] rounded-full border-[1.5px] border-ink bg-white max-md:h-[160px] max-md:w-[160px] max-sm:h-[120px] max-sm:w-[120px]"
        >
          <div
            ref={(el) => {
              pupils.current[i] = el;
            }}
            style={{ transform: initial[i] }}
            className="absolute top-1/2 left-1/2 h-[60%] w-[60%] rounded-full bg-ink transition-transform duration-150 ease-out"
          >
            <span className="absolute top-[24%] right-[22%] h-[22%] w-[22%] rounded-full bg-white" />
          </div>
        </div>
      ))}
    </div>
  );
}
