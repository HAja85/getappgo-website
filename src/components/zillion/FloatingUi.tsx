import { useEffect, useState } from "react";
import { useDemo } from "@/components/contact/DemoProvider";
import { Icon } from "@/components/zillion/Icon";
import { useCopy } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/cn";

/** "Let's connect!" pill (bottom centre) and back-to-top (bottom right). */
export function FloatingUi() {
  const copy = useCopy();
  const { openDemo } = useDemo();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => openDemo({ intent: "expert" })}
        className="btn-primary focus-ring fixed bottom-4 left-1/2 z-[70] h-14 -translate-x-1/2 gap-3 py-1.5 ps-1.5 pe-6 text-sm sm:h-16 sm:text-base"
      >
        <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#f9a8d4] to-[#818cf8] sm:h-[52px] sm:w-[52px]">
          <img src="/images/zillion/robot.svg" alt="" width={44} height={44} className="h-9 w-9 sm:h-11 sm:w-11" />
        </span>
        {copy.floating.connect}
      </button>

      <button
        type="button"
        aria-label={copy.floating.backToTop}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={cn(
          "bg-gradient-5 focus-ring fixed end-4 bottom-6 z-[70] flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 hover:scale-105 sm:end-6",
          showTop ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <Icon name="arrowUp" size={20} />
      </button>
    </>
  );
}
