import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { BrandLogo } from "@/components/navigation/BrandLogo";
import { useDemo } from "@/components/contact/DemoProvider";
import { Icon } from "@/components/zillion/Icon";
import { LanguageSwitch } from "@/components/zillion/LanguageSwitch";
import { useCopy } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

type MenuKey = "alexi" | "company";

function activeKey(pathname: string): "alexi" | "pricing" | "dtaas" | "company" | null {
  if (pathname === "/") return "alexi";
  if (pathname.startsWith("/alexi")) return "pricing";
  if (pathname.startsWith("/dtaas") || pathname.startsWith("/packages")) return "dtaas";
  if (pathname.startsWith("/about") || pathname.startsWith("/leadership") || pathname.startsWith("/contact")) return "company";
  return null;
}

export function FloatingNav() {
  const copy = useCopy();
  const location = useLocation();
  const { openDemo } = useDemo();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const current = activeKey(location.pathname);
  const light = scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) setOpenMenu(null);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  const text = light ? "text-[#1F1F1F]" : "text-white";
  const itemClass = (active: boolean) =>
    cn(
      "focus-ring inline-flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-semibold whitespace-nowrap",
      active ? "bg-white/15 text-white" : text,
      light && active && "bg-[#182793] text-white",
    );

  function toggle(menu: MenuKey) {
    setOpenMenu((currentMenu) => (currentMenu === menu ? null : menu));
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div ref={wrapRef} className="pointer-events-auto mx-auto w-full max-w-[1500px] px-3 pt-3 md:px-5">
        <nav
          aria-label="Main"
          className={cn(
            "flex items-center gap-2 rounded-full px-3 py-2 transition-all duration-300",
            light ? "border border-white/50 bg-white/85 shadow-lg backdrop-blur-md" : "border border-transparent bg-transparent",
          )}
        >
          <BrandLogo tone={light ? "dark" : "light"} />

          <ul className="ms-auto hidden items-center gap-0.5 min-[1100px]:flex">
            <li className="relative">
              <button type="button" className={itemClass(current === "alexi")} aria-expanded={openMenu === "alexi"} onClick={() => toggle("alexi")}>
                {copy.nav.alexi}
                <Icon name="chevronDown" size={14} className={cn("transition-transform", openMenu === "alexi" && "rotate-180")} />
              </button>
              {openMenu === "alexi" ? <MenuPanel links={copy.nav.alexiMenu} /> : null}
            </li>
            <li>
              <Link to="/alexi/pricing" className={itemClass(current === "pricing")} aria-current={current === "pricing" ? "page" : undefined}>
                {copy.nav.pricing}
              </Link>
            </li>
            <li>
              <Link to="/dtaas" className={itemClass(current === "dtaas")} aria-current={current === "dtaas" ? "page" : undefined}>
                {copy.nav.dtaas}
              </Link>
            </li>
            <li className="relative">
              <button type="button" className={itemClass(current === "company")} aria-expanded={openMenu === "company"} onClick={() => toggle("company")}>
                {copy.nav.company}
                <Icon name="chevronDown" size={14} className={cn("transition-transform", openMenu === "company" && "rotate-180")} />
              </button>
              {openMenu === "company" ? <MenuPanel links={copy.nav.companyMenu} /> : null}
            </li>
          </ul>

          <div className="ms-auto flex items-center gap-2 min-[1100px]:ms-3">
            <span className="hidden sm:block">
              <LanguageSwitch light={light} />
            </span>
            <span className="hidden min-[1100px]:inline-flex">
              <button type="button" className="btn-primary px-4 py-2 text-sm" onClick={() => openDemo({ intent: "demo", productSlug: "alexi" })}>
                {copy.nav.bookDemo}
              </button>
            </span>
            <button
              type="button"
              className={cn("focus-ring rounded-full p-2 min-[1100px]:hidden", light ? "text-[#1F1F1F]" : "text-white")}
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
          <div id="mobile-menu" className="mt-3 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl border border-white/50 bg-white p-5 text-slate-900 shadow-2xl min-[1100px]:hidden">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#182793] uppercase">{copy.nav.alexi}</p>
            <ul className="mt-2">
              <li>
                <Link to="/" className="block rounded py-2 font-semibold">
                  {copy.nav.alexi}
                </Link>
              </li>
              {copy.nav.alexiMenu.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="block rounded py-2 text-sm text-slate-700">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/alexi/pricing" className="mt-3 block border-t border-slate-200 py-3 font-semibold">
              {copy.nav.pricing}
            </Link>
            <Link to="/dtaas" className="block border-t border-slate-200 py-3 font-semibold">
              {copy.nav.dtaas}
            </Link>
            <p className="mt-2 border-t border-slate-200 pt-3 text-xs font-semibold tracking-[0.16em] text-[#182793] uppercase">{copy.nav.company}</p>
            <ul className="mt-1">
              {copy.nav.companyMenu.map((item) => (
                <li key={item.href}>
                  <Link to={item.href} className="block rounded py-2 text-sm text-slate-700">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <button type="button" className="btn-primary mt-4 w-full px-4 py-3 text-sm" onClick={() => openDemo({ intent: "demo", productSlug: "alexi" })}>
              {copy.nav.bookDemo}
            </button>
            <LanguageSwitch light block className="mt-4" />
          </div>
        ) : null}
      </div>
    </header>
  );
}

function MenuPanel({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="absolute start-0 top-full z-20 mt-3 min-w-[280px] rounded-2xl border border-slate-200 bg-white p-2 text-slate-900 shadow-xl">
      <ul>
        {links.map((item) => (
          <li key={item.href}>
            <Link to={item.href} className="focus-ring block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
