"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FaArrowRight, FaMagnifyingGlass } from "react-icons/fa6";
import { navLinks, projects } from "@/data/portfolio";

type Result = { label: string; hint: string; href: string; external: boolean };

const allResults: Result[] = [
  ...navLinks.map((l) => ({ label: l.label, hint: "Section", href: l.href, external: false })),
  { label: "Academic Journey", hint: "Section", href: "#education", external: false },
  { label: "How I Work", hint: "Section", href: "#process", external: false },
  { label: "Ways to Work Together", hint: "Section", href: "#services", external: false },
  { label: "Contact", hint: "Section", href: "#contact", external: false },
  ...projects.map((p) => ({ label: p.name, hint: "Project", href: p.href, external: true })),
];

/** Lightweight jump-to search opened from the navbar (or ⌘K). */
export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? allResults.filter((r) => r.label.toLowerCase().includes(q)) : allResults;
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const go = (r: Result) => {
    onClose();
    if (r.external) window.open(r.href, "_blank", "noreferrer");
    else document.querySelector(r.href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/30 px-5 pt-[14vh] backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-[560px] overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center gap-3 border-b border-black/5 px-5">
          <FaMagnifyingGlass size={14} className="text-muted" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && results[0] && go(results[0])}
            placeholder="Search sections and projects..."
            className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
          />
          <kbd className="rounded-md bg-pill px-2 py-1 text-xs text-muted">Esc</kbd>
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-muted">No results</li>
          )}
          {results.map((r) => (
            <li key={r.label}>
              <button
                type="button"
                onClick={() => go(r)}
                className="group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] hover:bg-pill"
              >
                <span>{r.label}</span>
                <span className="flex items-center gap-2 text-xs text-muted">
                  {r.hint}
                  <FaArrowRight size={10} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
