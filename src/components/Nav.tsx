"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/agents", label: "Agents" },
  { href: "/brokerages", label: "Brokerages" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
];

const resourceLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/#faq", label: "FAQ" },
];

// The header reads the page under it: white on dark sections and media, ink on cream.
function toneUnderHeader(): "dark" | "light" {
  const stack = document.elementsFromPoint(6, 36) // the page edge: section colour, not a card sitting in it;
  for (const el of stack) {
    if (el.closest("nav")) continue;
    if (el.tagName === "VIDEO" || el.tagName === "IMG") return "dark";
    const cs = getComputedStyle(el);
    if (cs.backgroundImage !== "none") return "dark";
    const m = cs.backgroundColor.match(/[\d.]+/g);
    if (!m) continue;
    const [r, g, b, alpha = "1"] = m;
    if (Number(alpha) < 0.5) continue;
    return (0.2126 * +r + 0.7152 * +g + 0.0722 * +b) / 255 < 0.45 ? "dark" : "light";
  }
  return "light";
}

export function Nav({ initialTone = "dark" }: { initialTone?: "dark" | "light" }) {
  const [tone, setTone] = useState<"dark" | "light">(initialTone);
  const [atTop, setAtTop] = useState(true);
  const scrolled = tone === "light";
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    let frame = 0;
    function read() {
      frame = 0;
      setTone(toneUnderHeader());
      setAtTop(window.scrollY < 24);
    }
    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(read);
    }
    read();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  function openDropdown() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setResourcesOpen(true);
  }

  function closeDropdown() {
    timeoutRef.current = setTimeout(() => setResourcesOpen(false), 150);
  }

  const linkClass = `text-sm font-medium transition-colors duration-300 ${
    scrolled ? "text-ink/70 hover:text-accent" : "text-white/75 hover:text-white"
  }`;

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`mx-auto flex max-w-[1200px] items-center justify-between rounded-full border py-2 pl-4 pr-2 transition-all duration-500 sm:pl-5 ${
            scrolled
              ? "border-black/[0.06] bg-[#F7F5F1]/80 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.18)] backdrop-blur-xl"
              : atTop
                ? "border-transparent bg-transparent"
                : "border-white/[0.08] bg-[#0B0D0D]/70 backdrop-blur-xl"
          }`}
        >
        <Link href="/" className="group flex items-center" aria-label="Koqi home">
          <img
            src="/Koqi-BW.svg"
            alt="Koqi"
            width={40}
            height={40}
            className={`h-10 w-auto transition-opacity duration-300 group-hover:opacity-80 ${
              scrolled ? "" : "invert"
            }`}
          />
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={linkClass}
            >
              {link.label}
            </Link>
          ))}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={closeDropdown}
          >
            <button
              type="button"
              className={`${linkClass} flex items-center gap-1`}
              onClick={() => setResourcesOpen(!resourcesOpen)}
              aria-expanded={resourcesOpen ? "true" : "false"}
            >
              Resources
              <svg
                width="10"
                height="6"
                viewBox="0 0 10 6"
                fill="none"
                className={`transition-transform duration-200 ${resourcesOpen ? "rotate-180" : ""}`}
              >
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div
              className={`absolute right-0 top-full mt-2 min-w-[140px] rounded-lg border py-1.5 transition-all duration-200 ${
                resourcesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-1 opacity-0"
              } ${
                scrolled
                  ? "border-stone-200 bg-stone-bg/95 shadow-lg backdrop-blur-xl"
                  : "border-white/10 bg-[#1A1A1A]/90 shadow-2xl backdrop-blur-xl"
              }`}
            >
              {resourceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setResourcesOpen(false)}
                  className={`block px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    scrolled
                      ? "text-ink/60 hover:bg-stone-100 hover:text-accent"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <a
            href="https://app.koqi.ai"
            className={`text-sm font-medium transition-colors duration-300 ${
              scrolled
                ? "text-ink hover:text-accent"
                : "text-white/80 hover:text-white"
            }`}
          >
            Log In
          </a>
          <a
            href="https://apps.apple.com/app/koqi/id6761737958"
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${scrolled ? "bg-ink text-white hover:bg-black" : "bg-white text-ink hover:bg-white/90"}`}
          >
            Download App
          </a>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <a
            href="https://apps.apple.com/app/koqi/id6761737958"
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${scrolled ? "bg-ink text-white" : "bg-white text-ink"}`}
          >
            Download App
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex h-10 w-10 flex-col items-center justify-center gap-1.5 transition-colors ${
              scrolled ? "text-ink" : "text-white"
            }`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                menuOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
                menuOpen ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0A0A0A]/95 backdrop-blur-md md:hidden">
          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="headline text-3xl text-white/85 transition-colors hover:text-accent"
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
              className="headline text-3xl text-white/85 transition-colors hover:text-accent flex items-center gap-2"
            >
              Resources
              <svg
                width="12"
                height="8"
                viewBox="0 0 10 6"
                fill="none"
                className={`transition-transform duration-200 ${mobileResourcesOpen ? "rotate-180" : ""}`}
              >
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {mobileResourcesOpen && (
              <div className="flex flex-col items-center gap-4 -mt-4">
                {resourceLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => { setMenuOpen(false); setMobileResourcesOpen(false); }}
                    className="text-lg text-white/50 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}

            <a
              href="https://app.koqi.ai"
              className="text-lg text-white/50 transition-colors hover:text-white"
            >
              Log In
            </a>
          </div>
        </div>
      )}
    </>
  );
}
