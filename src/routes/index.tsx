import { createFileRoute, Link } from "@tanstack/react-router";
import { Star, Coffee, Leaf, Clock } from "lucide-react";
import heroCoffee from "@/assets/hero-coffee.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";
import menuEspresso from "@/assets/menu-espresso.jpg";
import menuIced from "@/assets/menu-iced.jpg";
import menuCappuccino from "@/assets/new_coffee.jpg";
import menuTiramisu from "@/assets/menu-tiramisu.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Coffee Concept · Premium Café in Jabalpur" },
      { name: "description", content: "Specialty coffee, artisan brunch and a warm aesthetic café experience in Wright Town, Jabalpur. Book a table today." },
      { property: "og:title", content: "The Coffee Concept · Premium Café in Jabalpur" },
      { property: "og:description", content: "Specialty coffee, artisan brunch and a warm aesthetic café experience in Jabalpur." },
      { property: "og:image", content: heroCoffee },
    ],
  }),
  component: Home,
});

const featured = [
  { img: menuCappuccino, name: "Signature Cappuccino", desc: "Velvety microfoam over a double-origin espresso.", price: "₹220" },
  { img: menuIced, name: "Iced Caramel Macchiato", desc: "House caramel, cold milk, and a slow espresso pull.", price: "₹260" },
  { img: menuEspresso, name: "Espresso & Croissant", desc: "Single-origin shot with a buttery French croissant.", price: "₹240" },
  { img: menuTiramisu, name: "Classic Tiramisu", desc: "Mascarpone, espresso-soaked savoiardi, cocoa dust.", price: "₹280" },
];

const reviews = [
  { name: "Aarav S.", text: "Best latte in Jabalpur — the ambience feels straight out of Bandra. My new study spot.", role: "Student" },
  { name: "Megha & Rohit", text: "Our weekend ritual. The cold brew and tiramisu combination is unreal.", role: "Couple" },
  { name: "Neha K.", text: "Fast wifi, calm corners and exceptional coffee. I close half my client calls from here.", role: "Designer" },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[var(--espresso)] text-[var(--cream)]">
        <div className="container-page grid gap-12 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--cream)]/20 px-3 py-1 text-xs uppercase tracking-[0.25em] text-[var(--gold)]">
              <Coffee className="h-3 w-3" /> Est. Jabalpur
            </span>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] md:text-7xl">
              Fast coffee.<br/>
              <span className="italic text-[var(--gold)]">Quiet moments.</span>
            </h1>
            <p className="mt-6 max-w-md text-base text-[var(--cream)]/75 md:text-lg">
              A specialty café crafted for coffee lovers, students and stories worth lingering over. Brewed with care in the heart of Wright Town.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/book" className="rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-semibold text-[var(--espresso)] transition hover:opacity-90">
                Book a Table
              </Link>
              <Link to="/menu" className="rounded-full border border-[var(--cream)]/30 px-6 py-3 text-sm font-medium text-[var(--cream)] transition hover:bg-[var(--cream)]/10">
                Explore Menu
              </Link>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-[var(--cream)]/15 pt-8">
              <div><dt className="text-[10px] uppercase tracking-widest text-[var(--cream)]/50">Origin</dt><dd className="mt-1 font-serif text-lg">Chikmagalur</dd></div>
              <div><dt className="text-[10px] uppercase tracking-widest text-[var(--cream)]/50">Roast</dt><dd className="mt-1 font-serif text-lg">Medium-Dark</dd></div>
              <div><dt className="text-[10px] uppercase tracking-widest text-[var(--cream)]/50">Daily</dt><dd className="mt-1 font-serif text-lg">8AM – 11PM</dd></div>
            </dl>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
              <img src={heroCoffee} alt="Steaming latte with rosetta art" width={1600} height={1200} className="h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-[var(--cream)] p-5 text-[var(--espresso)] shadow-xl md:block">
              <div className="flex items-center gap-1 text-[var(--gold)]">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-2 max-w-[180px] font-serif text-sm italic">"The most aesthetic café in Jabalpur."</p>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-[var(--espresso)]/60">— Google Reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-pad">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {[
            { icon: Coffee, title: "Single-Origin Beans", text: "Sourced directly from estates across Chikmagalur & Coorg." },
            { icon: Leaf, title: "Slow Brunch Menu", text: "Fresh-baked goods, all-day breakfast and seasonal plates." },
            { icon: Clock, title: "Late Hours", text: "Open till midnight on weekends. Your evening place." },
          ].map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="rounded-2xl border border-border bg-card p-8">
                <f.icon className="h-7 w-7 text-[var(--accent)]" />
                <h3 className="mt-5 font-serif text-2xl">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured menu */}
      <section className="section-pad bg-muted/40">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">From the bar</p>
              <h2 className="mt-2 font-serif text-4xl md:text-5xl">Featured Today</h2>
            </div>
            <Link to="/menu" className="hidden text-sm font-medium underline-offset-4 hover:underline md:inline">View full menu →</Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((item, i) => (
              <Reveal key={item.name} delay={i * 70}>
                <article className="group overflow-hidden rounded-2xl bg-card shadow-sm transition hover:shadow-xl">
                  <div className="aspect-square overflow-hidden">
                    <img src={item.img} alt={item.name} loading="lazy" width={1000} height={1000} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-xl">{item.name}</h3>
                      <span className="font-medium text-[var(--accent)]">{item.price}</span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/menu" className="text-sm font-medium underline">View full menu →</Link>
          </div>
        </div>
      </section>

      {/* Story split */}
      <section className="section-pad">
        <div className="container-page grid gap-12 md:grid-cols-2 md:items-center">
          <div className="overflow-hidden rounded-2xl">
            <img src={cafeInterior} alt="Inside The Coffee Concept" loading="lazy" width={1600} height={1100} className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">Our story</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl">A café built around the cup.</h2>
            <p className="mt-6 text-muted-foreground">
              We started The Coffee Concept with one belief — that coffee deserves the same care as a fine wine. From bean selection to the final pour, every step is intentional. The result is a space where students stay for hours, professionals close deals, and couples write their next chapter.
            </p>
            <Link to="/about" className="mt-8 inline-flex rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background">
              More about us
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-pad bg-[var(--espresso)] text-[var(--cream)]">
        <div className="container-page">
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Word on the street</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl">Loved across Jabalpur</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 80}>
                <figure className="h-full rounded-2xl border border-[var(--cream)]/15 bg-[var(--cream)]/[0.04] p-8">
                  <div className="flex gap-1 text-[var(--gold)]">
                    {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-current" />)}
                  </div>
                  <blockquote className="mt-5 font-serif text-xl italic leading-snug">"{r.text}"</blockquote>
                  <figcaption className="mt-6 text-sm">
                    <div className="font-medium">{r.name}</div>
                    <div className="text-[var(--cream)]/60">{r.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram gallery teaser */}
      <section className="section-pad">
        <div className="container-page">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">@coffeeconcept.jbp</p>
              <h2 className="mt-2 font-serif text-4xl md:text-5xl">From our Instagram</h2>
            </div>
            <Link to="/gallery" className="hidden text-sm font-medium underline-offset-4 hover:underline md:inline">View gallery →</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[gallery1, gallery2, gallery3, gallery4].map((g, i) => (
              <a key={i} href="https://instagram.com" target="_blank" rel="noreferrer" className="group block aspect-square overflow-hidden rounded-xl">
                <img src={g} alt={`Café moment ${i + 1}`} loading="lazy" width={1000} height={1200} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16">
        <div className="overflow-hidden rounded-3xl bg-[var(--espresso)] p-10 text-center text-[var(--cream)] md:p-16">
          <h2 className="font-serif text-4xl md:text-5xl">Save your seat at the bar.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[var(--cream)]/70">
            Weekends fill up fast. Reserve your table in under a minute.
          </p>
          <Link to="/book" className="mt-8 inline-flex rounded-full bg-[var(--gold)] px-7 py-3 text-sm font-semibold text-[var(--espresso)] hover:opacity-90">
            Book a Table
          </Link>
        </div>
      </section>
    </>
  );
}
