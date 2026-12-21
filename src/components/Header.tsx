import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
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
    const track = () =>
      mark(
        menu
          .filter(
            (item) =>
              document.getElementById(item)!.getBoundingClientRect().top <
              innerHeight * 0.36,
          )
          .pop() || "Home",
      );
    track();
    window.addEventListener("scroll", track);
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <header onKeyDown={(e) => e.key === "Escape" && set(false)}>
      <div className="wrap flex items-center justify-between">
        <a className="logo" href="#Home" onClick={() => set(false)}>
          ZA<span>.</span>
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
