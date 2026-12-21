import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const ScrollAnimations = () => {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const reveal = (
        selector: string,
        animation: gsap.TweenVars,
      ) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            ...animation,
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          });
        });
      };

      // Hero parallax
      gsap.to(".portrait", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "#Home",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Section headings
      reveal("main h2", { y: 40 });

      // About
      reveal("#About p", { y: 50 });

      // Experience
      reveal("#Experience article", { x: -45 });

      // Education
      gsap.from("#Education article", {
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#Education article",
          start: "top 85%",
          once: true,
        },
      });

      // Skills
      gsap.from("#Skills > div > *", {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#Skills",
          start: "top 85%",
          once: true,
        },
      });

      // Contact
      reveal("#Contact .wrap", {
        scale: 0.96,
        y: 30,
      });

      // Reading progress
      gsap.fromTo(
        ".scroll-progress",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            start: 0,
            end: "max",
            scrub: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="scroll-progress fixed top-0 left-0 z-50 h-[3px] w-full origin-left scale-x-0 bg-emerald-600"
    />
  );
};