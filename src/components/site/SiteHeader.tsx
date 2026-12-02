import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import logo from "@/assets/company-logo.webp.asset.json";
import { company, navItems } from "@/content/site";
import { cn } from "@/lib/utils";

import { ButtonArrow, Container, buttonPrimary } from "./primitives";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    setReady(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const compact = scrolled && !open;

  return (
    <header
      data-ready={ready}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || open
          ? "border-ink/10 bg-snow/95 shadow-[0_8px_30px_-18px_color-mix(in_oklab,var(--ink)_45%,transparent)] backdrop-blur-md"
          : "border-transparent bg-paper",
      )}
    >
      <Container
        className={cn(
          "flex items-center justify-between gap-4 transition-[height] duration-300",
          compact ? "h-16" : "h-20 lg:h-24",
        )}
      >
        <Link
          to="/"
          aria-label={`${company.legalName} — на главную`}
          className="flex min-w-0 items-center gap-3"
        >
          <span
            className={cn(
              "block shrink-0 overflow-hidden rounded-full transition-[width,height] duration-300",
              compact ? "size-11" : "size-14 lg:size-16",
            )}
          >
            <img
              src={logo.url}
              alt="Логотип ООО ЧОО «Альфа Охрана Групп»"
              width={800}
              height={800}
              className="size-full scale-[1.02] object-cover"
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-[0.9375rem] font-extrabold uppercase tracking-[0.06em] text-ink sm:text-base">
              Альфа Охрана Групп
            </span>
            <span className="hidden truncate text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-mute sm:block">
              {company.kind}
            </span>
          </span>
        </Link>

        <nav aria-label="Основная навигация" className="hidden xl:block">
          <ul className="flex items-center gap-9">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="relative block py-2 text-[0.8125rem] font-bold uppercase tracking-[0.1em] text-ink/65 transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100 data-[status=active]:text-ink data-[status=active]:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/contacts"
            hash="request"
            className={cn(buttonPrimary, "hidden min-h-11 px-5 md:inline-flex")}
          >
            Оставить заявку
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            onClick={() => setOpen((value) => !value)}
            className={cn(
              "inline-flex size-11 items-center justify-center border transition-colors active:translate-y-px xl:hidden",
              open
                ? "border-ink bg-ink text-snow"
                : "border-ink/20 text-ink hover:border-ink hover:bg-paper",
            )}
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </Container>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-100%)] overflow-y-auto bg-ink text-snow animate-in fade-in duration-200 xl:hidden"
        >
          <Container className="flex min-h-full flex-col justify-between gap-10 py-8">
            <nav aria-label="Мобильная навигация">
              <ul className="border-t border-snow/15">
                {navItems.map((item, index) => (
                  <li key={item.to} className="border-b border-snow/15">
                    <Link
                      to={item.to}
                      activeOptions={{ exact: item.to === "/" }}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-5 py-5 text-2xl font-extrabold tracking-[-0.02em] text-snow/75 transition-colors hover:text-snow data-[status=active]:text-snow sm:text-3xl"
                    >
                      <span className="w-7 text-xs font-bold tabular-nums tracking-[0.14em] text-snow/45 group-data-[status=active]:text-brand">
                        0{index + 1}
                      </span>
                      <span className="min-w-0">{item.label}</span>
                      <span
                        aria-hidden
                        className="ml-auto hidden size-2 self-center bg-brand group-data-[status=active]:block"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-5">
              <Link
                to="/contacts"
                hash="request"
                onClick={() => setOpen(false)}
                className={cn(buttonPrimary, "w-full")}
              >
                Оставить заявку
                <ButtonArrow />
              </Link>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-snow/55">
                {company.city} · {company.region}
              </p>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
