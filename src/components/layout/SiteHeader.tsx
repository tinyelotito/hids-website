"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { isActive, mainNav } from "@/lib/nav";
import { Container } from "@/components/ui/Container";
import { Crest } from "@/components/ui/Crest";
import { cn } from "@/components/ui/cn";
import { LanguageSwitch } from "./LanguageSwitch";

/**
 * Masthead (centred crest, society name, small-caps menu, gold rule) plus a
 * compact bar that slides in once the masthead scrolls away, and the mobile
 * menu. The compact bar is a separate fixed element, so nothing on the page
 * jumps when it appears.
 */
export function SiteHeader() {
  const pathname = usePathname();
  return <SiteHeaderView pathname={pathname} />;
}

/**
 * The header itself. `pathname` is null while the address is not yet known
 * (used as the Suspense fallback on pages that render on request, like 404s).
 */
export function SiteHeaderView({
  pathname: currentPath,
}: {
  pathname: string | null;
}) {
  const t = useTranslations();
  const pathname = currentPath ?? "";
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const mastheadRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  // Show the compact bar when the full masthead has scrolled out of view.
  useEffect(() => {
    const el = mastheadRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setCompact(!entry.isIntersecting),
      {
        rootMargin: "-40px 0px 0px 0px",
      },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Open / close the native <dialog> (it traps focus and closes on Escape).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
  }, [menuOpen]);

  // Close the mobile menu after navigating to another page.
  // (Syncing UI state with the router is what this effect is for.)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  const openMenu = (button: HTMLButtonElement) => {
    menuButtonRef.current = button;
    setMenuOpen(true);
  };

  const navLinks = (variant: "masthead" | "compact") =>
    mainNav.map((item) => {
      const active = isActive(pathname, item.href);
      return (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "label-caps link-underline inline-block text-navy/85 transition-colors hover:text-navy aria-[current=page]:text-navy",
              variant === "compact" && "text-[0.6875rem] tracking-[0.12em]",
            )}
          >
            {t(`nav.${item.key}`)}
          </Link>
        </li>
      );
    });

  const menuButton = (extra?: string) => (
    <button
      type="button"
      onClick={(e) => openMenu(e.currentTarget)}
      aria-haspopup="dialog"
      aria-expanded={menuOpen}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 px-2 font-sans text-xs font-semibold tracking-[0.12em] text-navy uppercase lg:hidden",
        extra,
      )}
    >
      <Menu aria-hidden className="size-5" strokeWidth={1.5} />
      <span>{t("common.menu")}</span>
    </button>
  );

  return (
    <header>
      {/* ---------- Full masthead ---------- */}
      <div ref={mastheadRef} className="border-b border-gold/70 bg-ivory">
        <Container>
          <div className="hidden items-center justify-between border-b border-navy/10 py-2.5 lg:flex">
            <p className="label-caps text-[0.6875rem] text-navy/75">
              {t("home.heroLabel")}
            </p>
            <LanguageSwitch pathname={currentPath} />
          </div>

          <div className="flex items-center justify-between gap-4 py-4 lg:justify-center lg:py-7">
            <Link
              href="/"
              className="group flex items-center gap-3 lg:flex-col lg:gap-4 lg:text-center"
            >
              <Crest className="h-14 w-auto transition-transform duration-500 group-hover:-translate-y-0.5 lg:h-[5.25rem]" />
              <span className="flex flex-col">
                <span className="font-display text-2xl leading-none tracking-wide text-navy lg:hidden">
                  {t("meta.siteNameShort")}
                </span>
                <span className="mt-1 font-sans text-[0.6875rem] tracking-wide text-navy/75 lg:hidden">
                  {t("meta.university")}
                </span>
                <span className="hidden font-display text-[1.875rem] leading-tight text-navy lg:block">
                  {t("meta.siteName")}
                </span>
                <span className="mt-1 hidden font-display text-[1.0625rem] text-navy/75 italic lg:block">
                  {t("meta.siteNameAlt")}
                </span>
              </span>
            </Link>
            {menuButton()}
          </div>
        </Container>

        <nav
          aria-label={t("common.mainNav")}
          className="hidden border-t border-navy/10 lg:block"
        >
          <Container>
            <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-4">
              {navLinks("masthead")}
              <li>
                <Link
                  href="/join"
                  aria-current={
                    isActive(pathname, "/join") ? "page" : undefined
                  }
                  className="label-caps inline-flex items-center bg-navy px-4 py-2 text-ivory transition-colors hover:bg-[#1b3160]"
                >
                  {t("nav.join")}
                </Link>
              </li>
            </ul>
          </Container>
        </nav>
      </div>

      {/* ---------- Compact bar (appears on scroll) ---------- */}
      <div
        inert={!compact}
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-gold/70 bg-ivory/95 backdrop-blur-sm transition-[transform,opacity] duration-300 ease-out supports-[backdrop-filter]:bg-ivory/85",
          compact ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0",
        )}
      >
        <Container className="flex h-14 items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <Crest className="h-9 w-auto" />
            <span className="font-display text-xl tracking-wide text-navy">
              {t("meta.siteNameShort")}
            </span>
          </Link>
          <nav aria-label={t("common.mainNav")} className="hidden lg:block">
            <ul className="flex items-center gap-6">{navLinks("compact")}</ul>
          </nav>
          <div className="flex items-center gap-4">
            <LanguageSwitch
              pathname={currentPath}
              className="hidden sm:flex lg:hidden xl:flex"
            />
            <Link
              href="/join"
              className="label-caps hidden bg-navy px-4 py-2 text-[0.6875rem] text-ivory transition-colors hover:bg-[#1b3160] lg:inline-flex"
            >
              {t("nav.join")}
            </Link>
            {menuButton("-mr-2")}
          </div>
        </Container>
      </div>

      {/* ---------- Mobile menu ---------- */}
      <dialog
        ref={dialogRef}
        aria-label={t("common.mainNav")}
        onClose={() => {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }}
        className="mobile-menu m-0 h-dvh max-h-none w-full max-w-none bg-ivory p-0 text-ink backdrop:bg-navy/40 lg:hidden"
      >
        <div className="flex min-h-full flex-col">
          <Container className="flex h-16 items-center justify-between border-b border-gold/70">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              onClick={() => setMenuOpen(false)}
            >
              <Crest className="h-9 w-auto" />
              <span className="font-display text-xl tracking-wide text-navy">
                {t("meta.siteNameShort")}
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="-mr-2 inline-flex min-h-11 cursor-pointer items-center gap-2 px-2 font-sans text-xs font-semibold tracking-[0.12em] text-navy uppercase"
            >
              <X aria-hidden className="size-5" strokeWidth={1.5} />
              <span>{t("common.closeMenu")}</span>
            </button>
          </Container>
          <Container className="flex flex-1 flex-col py-6">
            <nav aria-label={t("common.mainNav")}>
              <ul>
                {[{ href: "/", key: "home" as const }, ...mainNav].map(
                  (item, i) => {
                    const active =
                      item.href === "/"
                        ? currentPath === "/"
                        : isActive(pathname, item.href);
                    return (
                      <li
                        key={item.href}
                        className="mobile-menu-item border-b border-navy/10"
                        style={{ "--i": i } as React.CSSProperties}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className="flex min-h-12 items-center justify-between py-3 font-display text-2xl text-navy aria-[current=page]:italic"
                        >
                          {t(`nav.${item.key}`)}
                          {active && (
                            <span aria-hidden className="h-px w-8 bg-gold" />
                          )}
                        </Link>
                      </li>
                    );
                  },
                )}
              </ul>
            </nav>
            <div className="mt-8 flex flex-col gap-6">
              <Link
                href="/join"
                onClick={() => setMenuOpen(false)}
                className="label-caps inline-flex min-h-12 items-center justify-center bg-navy px-6 text-ivory"
              >
                {t("nav.join")}
              </Link>
              <LanguageSwitch
                pathname={currentPath}
                className="justify-center text-sm"
              />
            </div>
          </Container>
        </div>
      </dialog>
    </header>
  );
}
