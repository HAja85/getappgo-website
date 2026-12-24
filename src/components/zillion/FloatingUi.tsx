import { useEffect, useState } from "react";
import { useDemo } from "@/components/contact/DemoProvider";
import { Icon } from "@/components/zillion/Icon";
import { useCopy } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";
import "@/styles/alexi.css";

/** "Let's connect!" pill (bottom centre) and back-to-top (bottom right). */
export function FloatingUi() {
  const copy = useCopy();
  const { openDemo } = useDemo();
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    const syncMenu = () => setMenuOpen(document.body.dataset.menuOpen === "true");
    onScroll();
    syncMenu();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const observer = new MutationObserver(syncMenu);
    observer.observe(document.body, { attributes: true, attributeFilter: ["data-menu-open"] });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, []);

  if (menuOpen) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => openDemo({ intent: "expert" })}
        className="ax-btn ax-btn-primary focus-ring fixed bottom-4 left-1/2 z-[70] h-14 -translate-x-1/2 gap-3 py-1.5 ps-1.5 pe-6 text-sm text-white sm:h-16 sm:text-base"
      >
        <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[rgba(108,124,255,0.28)] sm:h-[52px] sm:w-[52px]">
          <img src="/images/zillion/robot.svg" alt="" width={44} height={44} className="h-9 w-9 sm:h-11 sm:w-11" />
        </span>
        {copy.floating.connect}
      </button>

      <button
        type="button"
        aria-label={copy.floating.backToTop}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "focus-ring fixed end-4 bottom-6 z-[70] flex h-12 w-12 items-center justify-center rounded-full text-white shadow-[0_10px_34px_-10px_rgba(108,124,255,0.75)] transition-all duration-300 hover:scale-105 sm:end-6",
          showTop ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
        style={{ background: "linear-gradient(135deg, #6c7cff, #9b8cff)" }}
      >
        <Icon name="arrowUp" size={20} />
      </button>
    </>
  );
}
