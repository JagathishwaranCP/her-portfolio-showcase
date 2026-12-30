import { ChevronRight, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { adminContent, mobileNavContent, navItems, site } from "@/lib/site-content";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [active, setActive] = useState<string>("profile");
  const [menuOpen, setMenuOpen] = useState(false);
  const pendingSection = useRef<string | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const close = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", close);
    return () => media.removeEventListener("change", close);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const update = () => {
      const offset = header.getBoundingClientRect().height + 24;
      let current: string = navItems[0].id;
      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      ) {
        current = navItems[navItems.length - 1]!.id;
      }
      setActive(current);
    };

    const resize = () => {
      document.documentElement.style.setProperty(
        "--site-header-height",
        `${header.getBoundingClientRect().height}px`,
      );
      update();
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(header);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [pathname]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-3 lg:py-4">
        <a href="/#profile" className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary font-display text-sm font-semibold text-primary-foreground">
            {site.initials}
          </span>
          <span className="font-display text-lg font-medium text-foreground">{site.name}</span>
        </a>
        <nav
          aria-label="Main"
          className="hidden items-center lg:flex lg:gap-1"
        >
          {navItems.map((item) => {
            const isActive =
              (pathname === "/" && active === item.id) ||
              (item.id === "expertise" && pathname.startsWith("/expertise/"));
            return (
              <a
                key={item.id}
                href={`/#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`shrink-0 rounded-full px-1.5 py-1.5 text-xs font-medium sm:px-3 sm:text-sm transition-colors hover:text-foreground ${
                  isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              data-mobile-menu-trigger
              aria-label={mobileNavContent.open}
              className="flex size-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-card text-primary lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="flex w-[85%] max-w-xs flex-col overflow-y-auto p-5"
            onCloseAutoFocus={(event) => {
              const id = pendingSection.current;
              if (!id) return;
              pendingSection.current = null;
              event.preventDefault();
              headerRef.current
                ?.querySelector<HTMLButtonElement>("[data-mobile-menu-trigger]")
                ?.focus({ preventScroll: true });
              window.requestAnimationFrame(() => {
                const target = document.getElementById(id);
                if (!target) return;
                const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 0;
                const top =
                  id === "profile"
                    ? 0
                    : target.getBoundingClientRect().top + window.scrollY - headerHeight;
                window.scrollTo({
                  top,
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "instant"
                    : "smooth",
                });
              });
            }}
          >
            <SheetHeader className="pr-8 text-left">
              <SheetTitle className="font-display text-xl">{site.name}</SheetTitle>
              <SheetDescription>{mobileNavContent.description}</SheetDescription>
            </SheetHeader>
            <nav aria-label={mobileNavContent.label} className="mt-6 flex flex-1 flex-col gap-1">
              {navItems.map((item) => {
                const isActive =
                  (pathname === "/" && active === item.id) ||
                  (item.id === "expertise" && pathname.startsWith("/expertise/"));
                return (
                  <SheetClose asChild key={item.id}>
                    <a
                      href={`/#${item.id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(event) => {
                        if (
                          pathname === "/" &&
                          !event.metaKey &&
                          !event.ctrlKey &&
                          !event.shiftKey &&
                          !event.altKey
                        ) {
                          event.preventDefault();
                          if (window.location.hash !== `#${item.id}`) {
                            window.history.pushState(window.history.state, "", `/#${item.id}`);
                          }
                          pendingSection.current = item.id;
                          setActive(item.id);
                        }
                        setMenuOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-primary-soft"
                      }`}
                    >
                      {item.label}
                      <ChevronRight className="size-4" />
                    </a>
                  </SheetClose>
                );
              })}
            </nav>
            <SheetClose asChild>
              <a
                href="/admin"
                className="mt-6 border-t border-border px-4 pt-4 text-sm text-muted-foreground"
              >
                {adminContent.link}
              </a>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
