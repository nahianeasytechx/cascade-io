import { useState } from "react";
import { useTheme } from "../theme/useTheme";
import { Sun, Moon, Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: "Home", href: "#hero" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
    { name: "Book Now", href: "#form" }
  ];

  return (
    <header className="w-full bg-background text-foreground">
      <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-xl">
          Cascade Analytics
        </div>

        {/* Center links (desktop) */}
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item, index) => (
            <li key={index}>
              <a 
                href={item.href}
                className={index === 0 ? "text-blue-500" : "hover:text-blue-400"}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Theme toggle → ALWAYS visible */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-card border border-border"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 rounded-lg bg-card border border-border"
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      {open && (
        <div className="lg:hidden bg-card border-t border-border px-6 py-4 space-y-4">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="block hover:text-blue-400"
              onClick={() => setOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}