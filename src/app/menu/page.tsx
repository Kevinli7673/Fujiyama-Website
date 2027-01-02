"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { categories, groups, type MenuGroup } from "./menu-data";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function SectionLinks({
  group,
  entering,
}: {
  group: MenuGroup;
  entering: boolean;
}) {
  const sections = categories.filter((category) => category.group === group);
  const [active, setActive] = useState(sections[0].id);
  const frame = useRef(0);
  const landedAt = useRef<number | null>(null);

  useEffect(() => {
    const ids = categories
      .filter((category) => category.group === group)
      .map(({ id }) => id);

    function update() {
      // Keep the tapped link marked while gliding past other sections, and after
      // landing, as a short last section can't reach the top.
      if (frame.current || window.scrollY === landedAt.current) return;
      landedAt.current = null;
      const current = ids.findLast((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= 200;
      });
      setActive(current ?? ids[0]);
    }
    function stopGlide() {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    }

    const takeovers = ["wheel", "pointerdown", "keydown"];
    window.addEventListener("scroll", update, { passive: true });
    takeovers.forEach((type) =>
      window.addEventListener(type, stopGlide, { passive: true }),
    );
    return () => {
      stopGlide();
      window.removeEventListener("scroll", update);
      takeovers.forEach((type) => window.removeEventListener(type, stopGlide));
    };
  }, [group]);

  // Browsers time smooth scrolling very differently (Safari takes about 0.2s
  // however far it goes), so the glide is timed here.
  function glideTo(section: HTMLElement) {
    const from = window.scrollY;
    const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
    const distance = Math.min(
      section.getBoundingClientRect().top - margin,
      document.documentElement.scrollHeight - window.innerHeight - from,
    );
    const duration = prefersReducedMotion() ? 0 : Math.min(300 + Math.abs(distance) / 8, 650);
    let start: number | undefined;

    function step(now: number) {
      start ??= now;
      const t = duration ? Math.min((now - start) / duration, 1) : 1;
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      window.scrollTo({ top: from + distance * eased, behavior: "instant" });
      frame.current = t < 1 ? requestAnimationFrame(step) : 0;
      if (t === 1) landedAt.current = window.scrollY;
    }
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(step);
  }

  return (
    <nav
      aria-label={group + " sections"}
      className={
        "flex gap-x-5 lg:gap-x-7" + (entering ? " menu-incoming" : "")
      }
    >
      {sections.map(({ id, shortTitle }) => (
        <button
          key={id}
          type="button"
          aria-current={id === active ? "true" : undefined}
          onClick={() => {
            const section = document.getElementById(id);
            if (!section) return;
            section.focus({ preventScroll: true });
            setActive(id);
            glideTo(section);
          }}
          className="h-11 min-w-8 cursor-pointer whitespace-nowrap text-left text-sm text-body decoration-1 underline-offset-[6px] hover:text-primary aria-[current]:text-ink aria-[current]:underline lg:text-base"
        >
          {shortTitle}
        </button>
      ))}
    </nav>
  );
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[’']/g, "");
}

// Serve a complete, readable menu until the interactive controls are available.
const subscribe = () => () => {};
const fullMenu = groups.flatMap((group) =>
  categories.filter((category) => category.group === group),
);

export default function MenuPage() {
  const interactive = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [group, setGroup] = useState<MenuGroup>("Hibachi");
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  // The list that is leaving, while the new one fades in.
  const [previous, setPrevious] = useState<MenuGroup | "search" | null>(null);
  const terms = normalize(query).trim().split(/\s+/);

  function resetScroll() {
    // Keep the controls in place when switching sections halfway down a list.
    const top = header.current?.offsetHeight ?? 0;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
  }

  function toggleSearch() {
    // Search lists every dish from the first tab on, so from the top of that
    // tab the list only needs to move up, not fade.
    const unchanged =
      group === groups[0] &&
      !query.trim() &&
      window.scrollY <= (header.current?.offsetHeight ?? 0);
    setPrevious(
      unchanged || prefersReducedMotion()
        ? null
        : searching
          ? "search"
          : group,
    );
    resetScroll();
    if (searching) toggle.current?.focus({ preventScroll: true });
    setQuery("");
    setSearching(!searching);
  }

  function selectGroup(label: MenuGroup) {
    resetScroll();
    // On a quick second tap, keep the list that is already fading out.
    const leaving = previous ?? group;
    setPrevious(
      prefersReducedMotion() || label === group || label === leaving
        ? null
        : leaving,
    );
    setGroup(label);
  }

  const sections = fullMenu.flatMap((category) => {
    if (interactive && !searching && category.group !== group) return [];
    if (!query.trim()) return [category];

    let heading = "";
    const items = category.items.filter((item) => {
      if ("heading" in item) {
        heading = item.heading;
        return false;
      }
      const text = normalize(
        [
          category.group,
          category.title,
          heading,
          item.name,
          item.description,
        ].join(" "),
      );
      return terms.every((term) => text.includes(term));
    });
    return items.length ? [{ ...category, items }] : [];
  });

  return (
    <main className="min-h-svh bg-white text-ink [overflow-anchor:none]">
      {/* The extra 4rem lets short lists scroll past the header, so tabs stay put. */}
      <div className="mx-auto flex min-h-[calc(100lvh+4rem)] max-w-3xl flex-col px-4 sm:px-8">
        <header
          ref={header}
          className="flex h-16 shrink-0 items-center justify-between border-b border-ink/15"
        >
          <Link
            href="/"
            aria-label="Fujiyama home"
            className="py-2 text-xl font-semibold tracking-tight text-primary"
          >
            Fujiyama
          </Link>
          <span className="text-sm text-body">Bushnell, FL</span>
        </header>

        <div
          className={
            "sticky top-0 z-10 bg-white pt-5" +
            (interactive ? "" : " min-h-[166px] sm:min-h-[172px]")
          }
        >
          <div className="mb-2 flex min-h-11 items-center justify-between">
            <h1 className="text-[2rem] font-semibold leading-tight tracking-tight sm:text-[2.5rem]">
              Menu
            </h1>
            <button
              ref={toggle}
              hidden={!interactive}
              type="button"
              onClick={toggleSearch}
              className="min-h-11 cursor-pointer text-sm underline underline-offset-4 hover:text-primary"
            >
              {searching ? "Cancel" : "Search menu"}
            </button>
          </div>
          {interactive && (
            <div className="relative">
              <div inert={searching} className="menu-tabs">
                <nav
                  aria-label="Menu categories"
                  className="flex flex-wrap justify-between border-b border-ink/20"
                >
                  {groups.map((label) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={label === group}
                      onClick={() => selectGroup(label)}
                      className="relative min-h-12 min-w-11 cursor-pointer text-base font-medium tracking-tight text-body after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:bg-primary after:opacity-0 after:transition-opacity hover:text-primary aria-pressed:text-primary aria-pressed:after:opacity-100"
                    >
                      {label}
                    </button>
                  ))}
                </nav>
                <div className="menu-sections">
                  <div className="min-h-0 overflow-clip border-b border-ink/10 [overflow-clip-margin:4px]">
                    <SectionLinks
                      key={group}
                      group={group}
                      entering={previous !== null && !searching}
                    />
                  </div>
                </div>
              </div>
              {searching && (
                <div className="search-field absolute inset-x-0 top-0 h-[49px]">
                  <input
                    autoFocus
                    type="search"
                    aria-label="Search all dishes"
                    placeholder="Search all dishes"
                    value={query}
                    onChange={(event) => {
                      resetScroll();
                      setQuery(event.target.value);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") toggleSearch();
                    }}
                    className="h-full w-full bg-transparent text-base outline-none placeholder:text-body"
                  />
                </div>
              )}
            </div>
          )}
        </div>

        <p role="status" className="sr-only">
          {searching
            ? sections.reduce(
                (count, section) =>
                  count + section.items.filter((item) => "name" in item).length,
                0,
              ) + " dishes found"
            : group}
        </p>
        <div className="relative grow overflow-clip">
          <div
            key={searching ? "search" : group}
            className={previous ? "menu-incoming" : ""}
            onAnimationEnd={() => setPrevious(null)}
          >
            {sections.length === 0 && (
              <p className="py-8 text-body">
                No dishes found. Try another name or ingredient.
              </p>
            )}
            <DishList sections={sections} />
            <MenuFooter />
          </div>
          {previous && previous !== "search" && (
            <div
              key={"outgoing-" + previous}
              inert
              aria-hidden="true"
              className="menu-outgoing absolute inset-x-0 top-0"
            >
              <DishList
                sections={fullMenu.filter(
                  (section) => section.group === previous,
                )}
              />
              <MenuFooter />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function MenuFooter() {
  return (
    <footer className="mt-12 border-t border-ink/20 pb-16 pt-6 text-sm">
      <a
        href="tel:+13525691017"
        className="inline-block py-2 font-medium text-primary underline underline-offset-4"
      >
        Call to order (352) 569-1017
      </a>
      <p className="mt-2 text-body">
        Tue–Sat 11 AM – 9:30 PM · Sun noon – 9 PM · Closed Monday
      </p>
    </footer>
  );
}

function DishList({ sections }: { sections: typeof categories }) {
  return sections.map(({ id, title, subtitle, items, note }) => (
    <section
      key={id}
      id={id}
      tabIndex={-1}
      aria-labelledby={id + "-title"}
      className="scroll-mt-41 pt-8 focus:outline-none"
    >
      <h2
        id={id + "-title"}
        className="text-[1.375rem] font-semibold leading-tight tracking-tight"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-body">
          {subtitle}
        </p>
      )}
      <ul className="mt-3">
        {items.map((item, index) =>
          "heading" in item ? (
            <li key={item.heading}>
              <h3 className="pt-5 text-sm font-semibold text-body">
                {item.heading}
              </h3>
            </li>
          ) : (
            <li
              key={index}
              className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-3.5"
            >
              <div>
                {item.name}
                {item.description && (
                  <p className="mt-1 text-sm text-body">{item.description}</p>
                )}
              </div>
              <span className="shrink-0 text-[0.9375rem] tabular-nums">
                {item.price}
              </span>
            </li>
          ),
        )}
      </ul>
      {note && <p className="mt-3 text-sm text-body">{note}</p>}
    </section>
  ));
}
