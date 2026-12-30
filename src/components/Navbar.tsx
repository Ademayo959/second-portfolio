"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FaBars, FaFileLines, FaMagnifyingGlass, FaXmark } from "react-icons/fa6";
import { navLinks, profile } from "@/data/portfolio";
import Container from "./ui/Container";
import SearchDialog from "./SearchDialog";

export default function Navbar() {
  const [active, setActive] = useState(navLinks[0].href);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ⌘K / Ctrl+K opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/85 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_1px_0_rgba(0,0,0,0.05)]" : ""
        }`}
      >
        <Container className="flex h-24 items-center justify-between max-md:h-[72px]">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Home">
            <Image
              src={profile.logo}
              alt=""
              width={38}
              height={38}
              className="rounded-[10px] max-sm:h-8 max-sm:w-8"
              preload
            />
            <span className="text-[21px] font-bold tracking-[-0.03em] max-sm:text-lg">
              {profile.firstName}.
            </span>
          </a>

          <nav
            aria-label="Main"
            className="absolute left-1/2 -translate-x-1/2 rounded-full bg-pill p-1.5 max-lg:hidden"
          >
            <ul className="flex items-center gap-0.5">
              {navLinks.map(({ label, href, icon: Icon }) => {
                const isActive = active === href;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      className={`flex h-10 items-center gap-2 rounded-full px-4 text-[15.5px] transition-all duration-200 max-xl:px-3 max-xl:text-[14.5px] ${
                        isActive
                          ? "bg-white text-ink shadow-[0_1px_4px_rgba(16,24,40,0.08)]"
                          : "text-[#55555d] hover:text-ink"
                      }`}
                    >
                      <Icon size={13} className="text-ink" />
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3 max-sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-night text-white transition-transform hover:scale-105 max-sm:h-10 max-sm:w-10"
            >
              <FaMagnifyingGlass size={14} />
            </button>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center gap-2 rounded-full border border-black/[0.04] bg-pill px-5 text-[15.5px] text-[#3c3c44] transition-colors hover:bg-[#ededed] max-sm:hidden"
            >
              <FaFileLines size={13} className="text-ink" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="hidden h-11 w-11 items-center justify-center rounded-full bg-pill text-ink max-lg:flex max-sm:h-10 max-sm:w-10"
            >
              {menuOpen ? <FaXmark size={16} /> : <FaBars size={15} />}
            </button>
          </div>
        </Container>

        {/* Mobile menu */}
        <div
          className={`hidden overflow-hidden transition-[max-height] duration-300 max-lg:block ${
            menuOpen ? "max-h-[420px]" : "max-h-0"
          }`}
        >
          <Container className="pb-5">
            <ul className="flex flex-col gap-1 rounded-3xl bg-pill p-2">
              {navLinks.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] ${
                      active === href ? "bg-white text-ink" : "text-[#55555d]"
                    }`}
                  >
                    <Icon size={14} className="text-ink" />
                    {label}
                  </a>
                </li>
              ))}
              <li className="sm:hidden">
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] text-[#55555d]"
                >
                  <FaFileLines size={14} className="text-ink" />
                  Resume
                </a>
              </li>
            </ul>
          </Container>
        </div>
      </header>

      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </>
  );
}
