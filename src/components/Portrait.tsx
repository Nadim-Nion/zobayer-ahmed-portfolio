import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
export const Portrait = () => {
  const photo = useRef<HTMLImageElement>(null);
  const plant = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(plant.current, {
        rotate: -9,
        opacity: 0,
        duration: 1.2,
        transformOrigin: "bottom",
      });

      const image = photo.current!;
      const leaves = plant.current!;
      const frame = image.closest(".portrait")!;
      let disposed = false;
      let motion: gsap.core.Timeline | undefined;
      // Load only when motion is allowed. Keep the static portrait if the chunk fails.
      void import("gsap/ScrollTrigger")
        .then(({ ScrollTrigger }) => {
          if (disposed) return;
          gsap.registerPlugin(ScrollTrigger);
          motion = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: frame,
              start: () =>
                matchMedia("(min-width:48rem)").matches ? 0 : "clamp(top 68%)",
              end: "bottom top",
              scrub: 0.32,
              invalidateOnRefresh: true,
            },
          });
          motion
            .to(image, { yPercent: 14 }, 0)
            .to(leaves, { yPercent: -23 }, 0);
        })
        .catch((error) => console.warn("Portrait motion unavailable", error));
      return () => {
        disposed = true;
        motion?.scrollTrigger?.kill();
        motion?.revert();
      };
    });
    return () => mm.revert();
  }, []);
  return (
    <div className="portrait">
      <div className="arch">
        <img
          ref={photo}
          width={1366}
          height={2048}
          src="./zobayer.webp"
          alt="Zobayer Ahmed"
        />
      </div>
      <svg
        ref={plant}
        viewBox="0 0 180 300"
        className="plant"
        aria-hidden="true"
      >
        <path
          d="M155 300 Q66 194 45 53 M113 241 Q54 225 15 173 M85 190 Q105 159 109 111"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        {[
          [46, 59, -25],
          [57, 104, -53],
          [60, 114, 21],
          [74, 162, -56],
          [73, 158, 11],
          [106, 139, 28],
          [98, 168, 53],
          [43, 203, -34],
          [65, 221, -73],
          [93, 235, -28],
          [117, 251, 11],
          [136, 276, -67],
        ].map(([x, y, r], i) => (
          <path
            key={i}
            transform={"translate(" + x + " " + y + ") rotate(" + r + ")"}
            opacity={i % 3 === 0 ? 1 : 0.84}
            fill="currentColor"
            d="M0 0 Q-21 -28 0 -68 Q20 -31 0 0 M0 -6 L1 -51 L-1 -8Z"
          />
        ))}
      </svg>
    </div>
  );
};
