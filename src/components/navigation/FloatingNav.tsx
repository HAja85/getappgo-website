import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { BrandLogo } from "@/components/navigation/BrandLogo";
import { useDemo } from "@/components/contact/DemoProvider";
import { Icon } from "@/components/zillion/Icon";
import { LanguageSwitch } from "@/components/zillion/LanguageSwitch";
import { catalogUi } from "@/content/catalog-ui";
import { useCopy, useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

type NavKey = "alexi" | "pricing" | "dtaas" | "company";
type Panel = "alexi" | "company";

const SUBMENU_PANEL =
  "w-max max-w-[min(92vw,560px)] rounded-2xl border border-[rgba(160,175,255,0.18)] bg-[#121a36] p-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]";
const SUBMENU_LINK =
  "focus-ring group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#eef1fb] hover:bg-[rgba(108,124,255,0.16)]";
const SUBMENU_HEADING = "px-3 pb-2 pt-1 text-[11px] font-semibold tracking-widest text-[#9aa5c9] uppercase";

function activeKey(pathname: string): NavKey | null {
  if (pathname === "/") return "alexi";
  if (pathname.startsWith("/alexi")) return "pricing";
  if (pathname.startsWith("/dtaas") || pathname.startsWith("/packages")) return "dtaas";
  if (
    pathname.startsWith("/company") ||
    pathname.startsWith("/leadership") ||
    pathname.startsWith("/about") ||
    pathname.startsWith("/contact")
  ) {
    return "company";
  }
  return null;
}

export function FloatingNav() {
  const copy = useCopy();
  const location = useLocation();
  const { openDemo } = useDemo();
  const [scrolled, setScrolled] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ start: 0, width: 0, visible: false });

  const items: { key: NavKey; label: string; href?: string; panel?: Panel }[] = [
    { key: "alexi", label: copy.nav.alexi, panel: "alexi" },
    { key: "pricing", label: copy.nav.pricing, href: "/alexi/pricing" },
    { key: "dtaas", label: copy.nav.dtaas, href: "/dtaas" },
    { key: "company", label: copy.nav.company, panel: "company" },
  ];
  const current = activeKey(location.pathname);
  const companyGroupHrefs = new Set(["/company/story", "/company/office", "/leadership"]);
  const companyGroup = copy.nav.companyMenu.filter((item) => companyGroupHrefs.has(item.href));
  const companyLinks = copy.nav.companyMenu.filter((item) => !companyGroupHrefs.has(item.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setPanel(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.dataset.menuOpen = mobileOpen ? "true" : "false";
    return () => {
      delete document.body.dataset.menuOpen;
    };
  }, [mobileOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel(null);
        setMobileOpen(false);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setPanel(null);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const textColor = "text-white";
  const linkClass =
    "focus-ring relative z-[1] flex items-center justify-center gap-1 rounded-full px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors xl:px-4";

  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const active = list.querySelector<HTMLElement>("[data-nav-active='true']");
      if (!active) {
        setIndicator((currentIndicator) => ({ ...currentIndicator, visible: false }));
        return;
      }
      const listBox = list.getBoundingClientRect();
      const itemBox = active.getBoundingClientRect();
      const rtl = getComputedStyle(list).direction === "rtl";
      const start = rtl ? listBox.right - itemBox.right : itemBox.left - listBox.left;
      setIndicator({ start, width: itemBox.width, visible: true });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [current, copy.nav, panel]);

  function openPanel(next: Panel) {
    setPanel(next);
  }

  function togglePanel(next: Panel) {
    setPanel((currentPanel) => (currentPanel === next ? null : next));
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center p-4">
      <div ref={wrapRef} className="pointer-events-auto relative w-full max-w-7xl 2xl:max-w-[1500px] min-[1700px]:max-w-[1650px]">
        <nav
          aria-label={catalogUi[useLanguage().lang].mainNav}
          className={cn(
            "relative flex items-center justify-between rounded-full transition-all duration-500 ease-in-out",
            scrolled
              ? "mt-2 border border-[rgba(160,175,255,0.18)] bg-[#0a0f1f]/88 px-4 py-2 shadow-lg backdrop-blur-md sm:px-6"
              : "border border-transparent bg-white/0 px-0 py-4",
          )}
        >
          <BrandLogo tone="light" />

          <div
            className={cn(
              "absolute start-1/2 hidden -translate-x-1/2 rounded-full border p-1 backdrop-blur-md xl:block rtl:translate-x-1/2",
              scrolled ? "border-[rgba(160,175,255,0.18)] bg-white/5" : "border-white/30 bg-white/5",
            )}
          >
            <ul ref={listRef} className="relative flex items-center">
              {indicator.visible ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 rounded-full shadow-[0_10px_34px_-10px_rgba(108,124,255,0.75)] transition-[inset-inline-start,width] duration-500 ease-out"
                  style={{ insetInlineStart: indicator.start, width: indicator.width, background: "linear-gradient(135deg, #6c7cff, #9b8cff)" }}
                />
              ) : null}
              {items.map((item) => {
                const isActive = item.key === current;
                const color = isActive ? "text-white" : textColor;
                if (item.panel) {
                  const open = panel === item.panel;
                  return (
                    <li
                      key={item.key}
                      className="relative"
                      onMouseEnter={() => openPanel(item.panel!)}
                      onMouseLeave={() => setPanel(null)}
                    >
                      <button
                        type="button"
                        data-nav-active={isActive ? "true" : undefined}
                        aria-expanded={open}
                        aria-controls={`${item.panel}-mega`}
                        onClick={() => togglePanel(item.panel!)}
                        className={cn(linkClass, color)}
                      >
                        {item.label}
                        <Icon name="chevronDown" size={14} className={cn("transition-transform", open && "rotate-180")} />
                      </button>
                      {open && item.panel === "alexi" ? (
                        <div className="absolute start-0 top-full z-20 pt-3">
                          <div id="alexi-mega" className={SUBMENU_PANEL}>
                            <p className={SUBMENU_HEADING}>{copy.nav.alexi}</p>
                            <ul className="grid gap-1">
                              {copy.nav.alexiMenu.map((entry, index) => (
                                <li key={entry.href}>
                                  <Link to={entry.href} className={SUBMENU_LINK}>
                                    <span className="w-6 text-xs text-[#9b8cff]">{String(index + 1).padStart(2, "0")}</span>
                                    <span className="flex-1 whitespace-nowrap">{entry.label}</span>
                                    <Icon name="arrowRight" size={16} className="text-[#6c7cff] rtl:-scale-x-100" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ) : null}
                      {open && item.panel === "company" ? (
                        <div className="absolute end-0 top-full z-20 pt-3">
                          <div id="company-mega" className={SUBMENU_PANEL}>
                            <div className="grid items-start gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
                              <section aria-labelledby="company-group-heading">
                                <p id="company-group-heading" className={SUBMENU_HEADING}>
                                  {copy.nav.ourCompany}
                                </p>
                                <ul className="grid gap-1">
                                  {companyGroup.map((entry, index) => (
                                    <li key={entry.href}>
                                      <Link to={entry.href} className={SUBMENU_LINK}>
                                        <span className="w-6 text-xs text-[#9b8cff]">{String(index + 1).padStart(2, "0")}</span>
                                        <span className="flex-1 whitespace-nowrap">{entry.label}</span>
                                        <Icon name="arrowRight" size={16} className="text-[#6c7cff] rtl:-scale-x-100" />
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </section>
                              <div aria-hidden="true" className="hidden w-px self-stretch bg-[rgba(160,175,255,0.18)] sm:block" />
                              <ul className="grid content-start gap-1 sm:pt-7">
                                {companyLinks.map((entry) => (
                                  <li key={entry.href}>
                                    <Link to={entry.href} className={SUBMENU_LINK}>
                                      <span className="flex-1 whitespace-nowrap">{entry.label}</span>
                                      <Icon name="arrowRight" size={16} className="text-[#6c7cff] rtl:-scale-x-100" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      ) : null}
                    </li>
                  );
                }
                return (
                  <li key={item.key} onMouseEnter={() => setPanel(null)}>
                    <Link
                      to={item.href ?? "/"}
                      data-nav-active={isActive ? "true" : undefined}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(linkClass, color)}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <LanguageSwitch />
            </span>
            <span className="hidden xl:inline-flex">
              <button
                type="button"
                className="ax-btn ax-btn-primary focus-ring px-4 py-2 text-sm"
                onClick={() => openDemo({ intent: "demo", productSlug: "alexi" })}
              >
                {copy.nav.bookDemo}
              </button>
            </span>
            <button
              type="button"
              className="focus-ring rounded-full p-2 text-white transition-colors hover:bg-white/20 xl:hidden"
              aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
            >
              <Icon name={mobileOpen ? "x" : "menu"} size={24} />
            </button>
          </div>
        </nav>

        {mobileOpen ? (
          <div
            id="mobile-menu"
            className="fixed inset-x-4 top-24 z-[80] max-h-[calc(100svh-7rem)] overflow-y-auto rounded-3xl border border-[rgba(160,175,255,0.18)] bg-[#0a0f1f]/95 p-6 pb-28 shadow-2xl backdrop-blur-xl xl:hidden"
          >
            <Link to="/" className={cn("focus-ring block rounded py-2 font-medium", current === "alexi" ? "text-[#9b8cff]" : "text-white")}>
              {copy.nav.alexi}
            </Link>
            <ul className="mb-2">
              {copy.nav.alexiMenu.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="focus-ring block rounded py-1.5 text-sm text-[#c7cbea]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/alexi/pricing"
              className={cn("focus-ring block rounded border-t border-[rgba(160,175,255,0.18)] py-2 font-medium", current === "pricing" ? "text-[#9b8cff]" : "text-white")}
            >
              {copy.nav.pricing}
            </Link>
            <Link
              to="/dtaas"
              className={cn("focus-ring block rounded border-t border-[rgba(160,175,255,0.18)] py-2 font-medium", current === "dtaas" ? "text-[#9b8cff]" : "text-white")}
            >
              {copy.nav.dtaas}
            </Link>
            <p className="mt-4 font-medium text-white">{copy.nav.ourCompany}</p>
            <ul>
              {companyGroup.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="focus-ring block rounded py-1.5 text-sm text-[#c7cbea]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-3 border-t border-[rgba(160,175,255,0.18)] pt-2">
              {companyLinks.map((item) => (
                <li key={item.href} className="border-b border-[rgba(160,175,255,0.18)] last:border-b-0">
                  <Link to={item.href} className="focus-ring block rounded py-2 font-medium text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="ax-btn ax-btn-primary focus-ring mt-5 w-full px-4 py-3 text-sm"
              onClick={() => openDemo({ intent: "demo", productSlug: "alexi" })}
            >
              {copy.nav.bookDemo}
            </button>
            <LanguageSwitch block className="mt-5" />
          </div>
        ) : null}
      </div>
    </header>
  );
}
