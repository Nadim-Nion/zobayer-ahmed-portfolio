import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { menu } from "../data/profile";
export const Header = () => {
  const [dark, toggle] = useState(() => localStorage.theme === "dark");
  const [open, set] = useState(false);
  const [active, mark] = useState("Home");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.theme = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    const sections = menu.map((id) => document.getElementById(id)!);
    const track = () =>
      mark(
        sections
          .filter(
            (el) => el.getBoundingClientRect().top <= innerHeight * 0.36 + 1,
          )
          .pop()?.id || "Home",
      );
    let observer: IntersectionObserver;
    const watch = () => {
      observer?.disconnect();
      const top = Math.floor(innerHeight * 0.36);
      observer = new IntersectionObserver(track, {
        rootMargin: "-" + top + "px 0px -" + (innerHeight - top - 2) + "px 0px",
      });
      sections.forEach((el) => observer.observe(el));
      track();
    };
    watch();
    window.addEventListener("resize", watch);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, []);
  return (
    <header onKeyDown={(e) => e.key === "Escape" && set(false)}>
      <div className="wrap flex items-center justify-between">
        <a className="logo" href="#Home" onClick={() => set(false)}>
          MZA<span>.</span>
        </a>
        <nav className={open ? "opened" : ""}>
          {menu.slice(0, -1).map((item) => (
            <a
              key={item}
              aria-current={active === item ? "location" : undefined}
              href={"#" + item}
              onClick={() => set(false)}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            className="round"
            aria-label="Toggle night mode"
            aria-pressed={dark}
            onClick={() => toggle(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a href="#Contact" className="btn" onClick={() => set(false)}>
            Contact me <ArrowUpRight />
          </a>
          <button
            className="lg:hidden! round"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
