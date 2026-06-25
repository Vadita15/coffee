import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · The Coffee Concept, Jabalpur" },
      { name: "description", content: "Visit, call or message The Coffee Concept in Wright Town, Jabalpur." },
      { property: "og:title", content: "Contact · The Coffee Concept" },
      { property: "og:description", content: "Visit, call or message us in Wright Town, Jabalpur." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const phone = "918826920615";
  const waMsg = encodeURIComponent("Hi! I'd like to know more about The Coffee Concept.");
  return (
    <>
      <section className="bg-[var(--espresso)] text-[var(--cream)]">
        <div className="container-page py-20 text-center md:py-28">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Visit Us</p>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl">Come say hi.</h1>
          <p className="mx-auto mt-5 max-w-xl text-[var(--cream)]/70">
            We're tucked just off the main road in Wright Town. Pop in, or message us — we usually reply in minutes.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-10 py-16 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="font-serif text-2xl">Reach us</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" /><span>Shop 12, Wright Town,<br/>Jabalpur, MP 482002</span></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" /><a href={`tel:+${phone}`} className="hover:underline">+91 98765 43210</a></li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" /><a href="mailto:hello@coffeeconcept.in" className="hover:underline">hello@coffeeconcept.in</a></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" /><span>Mon – Fri · 8 AM – 11 PM<br/>Sat – Sun · 9 AM – 12 AM</span></li>
              <li className="flex gap-3"><Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" /><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:underline">@coffeeconcept.jbp</a></li>
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={`https://wa.me/${phone}?text=${waMsg}`}
              target="_blank" rel="noreferrer"
              className="rounded-2xl bg-[#25D366] px-5 py-4 text-center text-sm font-semibold text-white hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Wright+Town+Jabalpur"
              target="_blank" rel="noreferrer"
              className="rounded-2xl bg-[var(--espresso)] px-5 py-4 text-center text-sm font-semibold text-[var(--cream)] hover:bg-[var(--espresso)]/90"
            >
              Get Directions
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border lg:col-span-3">
          <iframe
            title="The Coffee Concept location"
            src="https://www.google.com/maps?q=Wright+Town+Jabalpur&output=embed"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[420px] w-full border-0"
          />
        </div>
      </section>
    </>
  );
}
