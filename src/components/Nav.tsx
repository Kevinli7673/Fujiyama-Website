import Link from "next/link";

const linkClass =
  "inline-flex min-h-11 items-center underline-offset-4 hover:text-primary hover:underline";

function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 text-ink md:h-20 md:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center text-xl text-primary font-semibold tracking-tight md:text-2xl"
        >
          Fujiyama
        </Link>
        <nav
          aria-label="Main"
          className="flex items-center gap-3 text-[0.9375rem] font-medium sm:gap-5 md:gap-8"
        >
          <Link
            href="/menu"
            className={`${linkClass} min-w-11 justify-center text-base`}
          >
            Menu
          </Link>
          <a href="#contact" className={`${linkClass} max-md:hidden`}>
            Hours &amp; location
          </a>
          <a href="#story" className={`${linkClass} max-md:hidden`}>
            Our story
          </a>
          <a
            href="tel:+13525691017"
            className={`${linkClass} whitespace-nowrap`}
          >
            (352) 569-1017
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Nav;
