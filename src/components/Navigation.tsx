import { useEffect, useState } from "react";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center gap-4 border-b border-border bg-[rgba(6,6,13,0.88)] px-7 py-2.5 backdrop-blur-md transition-transform duration-300 ease-in-out ${
        isScrolled ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <span className="shrink-0 whitespace-nowrap bg-gradient-to-br from-c1 to-c5 bg-clip-text font-display text-[17px] tracking-wide text-transparent">
        AI System Builder
      </span>
      <div className="flex gap-0.5 overflow-x-auto scrollbar-none">
        {[
          "Overview",
          "Problems",
          "How It Works",
          "Architecture",
          "Features",
          "Agents",
          "Competitors",
          "Differentiation",
          "Use Cases",
          "MVP",
          "Roadmap",
          "Monetization",
          "Risks",
          "GTM",
          "Trust",
          "Moat",
          "Team",
          "Scorecard",
        ].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase().replace(/ /g, "")}`}
            className="whitespace-nowrap rounded-md px-3 py-1.5 font-body text-xs font-medium tracking-wide text-muted transition-all duration-200 hover:bg-white/5 hover:text-text"
          >
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
}
