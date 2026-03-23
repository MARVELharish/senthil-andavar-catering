import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SiX } from "react-icons/si";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Book Now", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer style={{ background: "#4A2A15" }} className="text-white/80">
      <div className="h-1 bg-amber-gold" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand column */}
          <div>
            <h3 className="font-serif text-3xl font-bold text-amber-gold mb-4">
              Senthil Andavar Catering
            </h3>
            <p className="font-sans text-sm leading-relaxed text-white/70 mb-6">
              Crafting unforgettable culinary experiences for every celebration.
              Premium catering with passion, precision, and exceptional taste.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-amber-gold flex items-center justify-center transition-colors"
                aria-label="Instagram"
                data-ocid="footer.link"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-amber-gold flex items-center justify-center transition-colors"
                aria-label="Facebook"
                data-ocid="footer.link"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-amber-gold flex items-center justify-center transition-colors"
                aria-label="X (Twitter)"
                data-ocid="footer.link"
              >
                <SiX size={14} />
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h4 className="font-sans font-bold text-white text-xs uppercase tracking-[0.2em] mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.href)}
                    className="font-sans text-sm text-white/70 hover:text-amber-gold transition-colors cursor-pointer"
                    data-ocid="footer.link"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="/admin"
                  className="font-sans text-sm text-white/40 hover:text-white/70 transition-colors"
                  data-ocid="footer.link"
                >
                  Admin Panel
                </a>
              </li>
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-sans font-bold text-white text-xs uppercase tracking-[0.2em] mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-amber-gold mt-0.5 shrink-0" />
                <span className="font-sans text-sm text-white/70">
                  (555) 867-5309
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-amber-gold mt-0.5 shrink-0" />
                <span className="font-sans text-sm text-white/70">
                  hello@senthilandavar.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-amber-gold mt-0.5 shrink-0" />
                <span className="font-sans text-sm text-white/70">
                  214 Vine Street, Suite 400
                  <br />
                  San Francisco, CA 94105
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-white/50">
            &copy; {year} Senthil Andavar Catering. All rights reserved.
          </p>
          <p className="font-sans text-xs text-white/40">
            Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
