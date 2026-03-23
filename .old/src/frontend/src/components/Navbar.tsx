import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo — no background */}
        <a
          href="/"
          className="font-serif text-2xl font-bold text-amber-gold tracking-wide"
          data-ocid="nav.link"
        >
          Senthil Andavar Catering
        </a>

        {/* Nav links panel — solid background, right side only */}
        <nav className="hidden md:flex items-center gap-6 bg-[#1A120E] px-6 py-2 rounded-full shadow-lg">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollTo(link.href)}
              className="text-sm font-sans font-medium text-white/90 hover:text-amber-gold transition-colors uppercase tracking-widest cursor-pointer"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => scrollTo("#contact")}
            className="bg-amber-gold text-white hover:bg-amber-gold/90 font-sans text-xs font-bold uppercase tracking-widest px-6"
            data-ocid="nav.primary_button"
          >
            Book Now
          </Button>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-white p-2 bg-[#1A120E] rounded-lg"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#1A120E] px-6 pb-6 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => scrollTo(link.href)}
              className="block w-full text-left py-3 text-white hover:text-amber-gold font-sans text-sm uppercase tracking-widest border-b border-white/10 cursor-pointer"
              data-ocid="nav.link"
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => scrollTo("#contact")}
            className="mt-4 w-full bg-amber-gold text-white hover:bg-amber-gold/90 font-sans text-xs font-bold uppercase tracking-widest"
            data-ocid="nav.primary_button"
          >
            Book Now
          </Button>
        </div>
      )}
    </header>
  );
}
