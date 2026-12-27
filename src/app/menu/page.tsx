"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import { categories, groups, type MenuGroup } from "./menu-data";

const sushiShortcuts = [
  ["sushi-roll-handroll", "Rolls"],
  ["signature-roll", "Signature"],
  ["sushi-sashimi-alacarte", "À la carte"],
  ["sushi-bar-entrees", "Entrées"],
];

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
  const terms = normalize(query).trim().split(/\s+/);

  function resetScroll() {
    // Keep the controls in place when switching sections halfway down a list.
    const top = header.current?.offsetHeight ?? 0;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
  }

  function toggleSearch() {
    resetScroll();
    if (searching) toggle.current?.focus({ preventScroll: true });
    setQuery("");
    setSearching(!searching);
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
      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-8">
        <header
          ref={header}
          className="flex h-16 items-center justify-between border-b border-ink/15"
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

        <div className="sticky top-0 z-10 min-h-[121px] bg-white pt-5 sm:min-h-[127px]">
          <div className="mb-2 flex min-h-11 items-center justify-between">
            <h1 className="text-[2rem] font-medium leading-tight tracking-tight sm:text-[2.5rem]">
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
          {searching ? (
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
              className="h-[49px] w-full border-b border-primary bg-white text-base outline-none placeholder:text-body"
            />
          ) : interactive ? (
            <nav
              aria-label="Menu categories"
              className="flex flex-wrap justify-between border-b border-ink/20"
            >
              {groups.map((label) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={label === group}
                  onClick={() => {
                    resetScroll();
                    setGroup(label);
                  }}
                  className="relative min-h-12 min-w-11 cursor-pointer text-base font-medium tracking-tight text-body after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:bg-primary after:opacity-0 after:transition-opacity hover:text-primary aria-pressed:text-primary aria-pressed:after:opacity-100"
                >
                  {label}
                </button>
              ))}
            </nav>
          ) : null}
          {!searching && group === "Sushi" && (
            <nav
              aria-label="Jump to sushi section"
              className="flex flex-wrap justify-between border-b border-ink/10 text-sm text-body"
            >
              {sushiShortcuts.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className="min-h-11 min-w-11 cursor-pointer underline decoration-ink/25 underline-offset-4 hover:text-primary"
                  onClick={() => {
                    const target = document.getElementById(id);
                    target?.focus({ preventScroll: true });
                    target?.scrollIntoView({ behavior: "instant" });
                  }}
                >
                  {label}
                </button>
              ))}
            </nav>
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
        {sections.length === 0 && (
          <p className="py-8 text-body">
            No dishes found. Try another name or ingredient.
          </p>
        )}
        {sections.map(({ id, title, subtitle, items, note }) => (
          <section
            key={id}
            id={id}
            tabIndex={-1}
            aria-labelledby={id + "-title"}
            className="scroll-mt-44 pt-8 focus:outline-none"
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
                        <p className="mt-1 text-sm text-body">
                          {item.description}
                        </p>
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
        ))}
        <footer className="mt-12 border-t border-ink/20 pt-6 text-sm">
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
      </div>
    </main>
  );
}
