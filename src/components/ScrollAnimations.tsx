import { useLayoutEffect } from "react";
import { inView } from "framer-motion";

export const ScrollAnimations = () => {
  useLayoutEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const playing = new Set<Animation>();
    let stop: (() => void) | undefined;
    const reset = () => {
      stop?.();
      playing.forEach((animation) => animation.cancel());
      playing.clear();
    };
    const start = () => {
      reset();
      if (
        preference.matches ||
        !window.IntersectionObserver ||
        !Element.prototype.animate
      )
        return;
      // Observe each row separately so a long section never animates offscreen.
      stop = inView(
        "#About .row > div, #Experience > *, #Education h2, #Education article, #Skills h2, #Skills article, footer h2, footer a",
        (element) => {
          const heading = element.matches("h2, #About .row > div:first-child");
          const delay = heading
            ? 0
            : element.matches("article,footer a")
              ? Math.min(
                  3,
                  Array.from(element.parentElement!.children).indexOf(element),
                ) * 70
              : 85;
          const animation = element.animate(
            [
              {
                opacity: 0,
                transform: heading ? "translateX(-1rem)" : "translateY(1.8rem)",
              },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: 650,
              delay,
              easing: "cubic-bezier(.18,.75,.22,1)",
              fill: "backwards",
            },
          );
          playing.add(animation);
          animation.onfinish = () => playing.delete(animation);
          element.classList.add("arrived");
        },
        { amount: 0.05 },
      );
    };
    start();
    preference.addEventListener("change", start);
    return () => {
      reset();
      preference.removeEventListener("change", start);
    };
  }, []);
  return <div aria-hidden="true" className="reading-line" />;
};
