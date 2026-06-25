import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 bg-[var(--espresso)] text-[var(--cream)]">
      <div className="container-page grid gap-10 py-16 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--cream)] font-serif text-lg text-[var(--espresso)]">C</span>
            <span className="font-serif text-lg">The Coffee Concept</span>
          </div>
          <p className="mt-4 text-sm text-[var(--cream)]/70">
            A premium specialty coffee experience in the heart of Jabalpur.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-[var(--gold)]">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-[var(--cream)]/80">
            <li><Link to="/menu" className="hover:text-[var(--gold)]">Menu</Link></li>
            <li><Link to="/gallery" className="hover:text-[var(--gold)]">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-[var(--gold)]">About Us</Link></li>
            <li><Link to="/book" className="hover:text-[var(--gold)]">Book a Table</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-[var(--gold)]">Visit</h4>
          <ul className="mt-4 space-y-3 text-sm text-[var(--cream)]/80">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5" /> Wright Town, Jabalpur, MP 482002</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 mt-0.5" /> +91 98765 43210</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-0.5" /> hello@coffeeconcept.in</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-[var(--gold)]">Hours</h4>
          <ul className="mt-4 space-y-1 text-sm text-[var(--cream)]/80">
            <li>Mon – Fri · 8:00 AM – 11:00 PM</li>
            <li>Sat – Sun · 9:00 AM – 12:00 AM</li>
          </ul>
          <div className="mt-4 flex gap-3">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-[var(--cream)]/30 hover:bg-[var(--cream)]/10">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full border border-[var(--cream)]/30 hover:bg-[var(--cream)]/10">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--cream)]/10 py-5 text-center text-xs text-[var(--cream)]/60">
        © {new Date().getFullYear()} The Coffee Concept, Jabalpur. Brewed with love.
      </div>
    </footer>
  );
}
