"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { categories, groups, type MenuGroup } from "./menu-data";

function SushiShortcuts() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  return (
    <div
      ref={container}
      className="ml-auto mr-4 lg:relative lg:z-10 lg:mr-6"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls="sushi-shortcuts"
        onClick={() => setOpen(!open)}
        className="min-h-11 cursor-pointer text-sm font-medium text-primary lg:min-w-24 lg:rounded-md lg:bg-accent lg:px-4 lg:text-base lg:font-semibold lg:hover:bg-primary/15 lg:aria-expanded:bg-primary lg:aria-expanded:text-white"
      >
        {open ? "Close" : "Jump to"}
      </button>
      <nav
        id="sushi-shortcuts"
        aria-label="Sushi sections"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[50dvh] divide-y divide-ink/10 overflow-y-auto border-b border-ink/15 bg-white shadow-[0_10px_14px_-14px_#1c191766] motion-safe:animate-in motion-safe:fade-in motion-safe:duration-150 lg:left-auto lg:mt-2 lg:w-72 lg:rounded-lg lg:border lg:shadow-[0_12px_32px_-6px_#1c19173d]"
      >
        {categories
          .filter(({ group }) => group === "Sushi")
          .map(({ id, title }) => (
            <button
              key={id}
              type="button"
              className="block min-h-12 w-full cursor-pointer py-3 text-left text-base hover:text-primary focus-visible:outline-offset-[-2px] lg:px-5 lg:py-4 lg:font-medium lg:hover:bg-accent lg:focus-visible:bg-accent"
              onClick={() => {
                setOpen(false);
                const section = document.getElementById(id);
                section?.focus({ preventScroll: true });
                section?.scrollIntoView({ behavior: "instant" });
              }}
            >
              {title}
            </button>
          ))}
      </nav>
    </div>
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
  const [previous, setPrevious] = useState<MenuGroup | null>(null);
  const terms = normalize(query).trim().split(/\s+/);

  function resetScroll() {
    // Keep the controls in place when switching sections halfway down a list.
    const top = header.current?.offsetHeight ?? 0;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
  }

  function toggleSearch() {
    setPrevious(null);
    resetScroll();
    if (searching) toggle.current?.focus({ preventScroll: true });
    setQuery("");
    setSearching(!searching);
  }

  function selectGroup(label: MenuGroup) {
    resetScroll();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setPrevious(reduced || label === group ? null : group);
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
            {!searching && group === "Sushi" && <SushiShortcuts />}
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
                  onClick={() => selectGroup(label)}
                  className="relative min-h-12 min-w-11 cursor-pointer text-base font-medium tracking-tight text-body after:absolute after:inset-x-0 after:-bottom-px after:h-[3px] after:bg-primary after:opacity-0 after:transition-opacity hover:text-primary aria-pressed:text-primary aria-pressed:after:opacity-100"
                >
                  {label}
                </button>
              ))}
            </nav>
          ) : null}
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
        <div className="relative overflow-clip">
          <DishList sections={sections} />
          {previous && previous !== group && (
            <div
              key={previous}
              inert
              aria-hidden="true"
              className="menu-outgoing absolute inset-0 bg-white"
              onAnimationEnd={() => setPrevious(null)}
            >
              <DishList
                sections={fullMenu.filter(
                  (section) => section.group === previous,
                )}
              />
            </div>
          )}
        </div>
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

function DishList({ sections }: { sections: typeof categories }) {
  return sections.map(({ id, title, subtitle, items, note }) => (
    <section
      key={id}
      id={id}
      tabIndex={-1}
      aria-labelledby={id + "-title"}
      className="scroll-mt-32 pt-8 focus:outline-none"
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
