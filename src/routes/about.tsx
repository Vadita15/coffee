import { createFileRoute, Link } from "@tanstack/react-router";
import cafe from "@/assets/cafe-interior.jpg";
import beans from "@/assets/gallery-5.jpg";
import barista from "@/assets/gallery-1.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About · The Coffee Concept, Jabalpur" },
      { name: "description", content: "The story behind The Coffee Concept — a specialty café crafted for the coffee lovers of Jabalpur." },
      { property: "og:title", content: "About · The Coffee Concept" },
      { property: "og:description", content: "The story behind Jabalpur's premium specialty café." },
      { property: "og:image", content: cafe },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="bg-[var(--espresso)] text-[var(--cream)]">
        <div className="container-page py-20 text-center md:py-28">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Our Story</p>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl">Built on a love<br/>for the bean.</h1>
        </div>
      </section>

      <section className="container-page grid gap-12 py-20 md:grid-cols-2 md:items-center">
        <img src={cafe} alt="Inside the café" loading="lazy" width={1600} height={1100} className="aspect-[4/3] w-full rounded-2xl object-cover" />
        <div>
          <h2 className="font-serif text-3xl md:text-4xl">A neighbourhood café, with global standards.</h2>
          <p className="mt-6 text-muted-foreground">
            The Coffee Concept opened in 2022 with a simple mission — bring third-wave specialty coffee culture to Jabalpur, without losing the warmth of a neighbourhood café. Every chair, lamp and spoon was chosen to make you want to stay one cup longer.
          </p>
          <p className="mt-4 text-muted-foreground">
            We work directly with growers in Chikmagalur and Coorg, roast in small batches, and train every barista for months before they ever serve a customer.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-12 py-12 md:grid-cols-2 md:items-center">
        <div className="md:order-2">
          <img src={beans} alt="Coffee beans" loading="lazy" width={1000} height={1200} className="aspect-[4/3] w-full rounded-2xl object-cover" />
        </div>
        <div className="md:order-1">
          <h2 className="font-serif text-3xl md:text-4xl">From farm to cup.</h2>
          <p className="mt-6 text-muted-foreground">
            Our seasonal blends rotate every quarter. You'll always find a classic espresso on the bar, and an experimental single-origin for the curious. Each bag is dated and tasting-noted, the way it should be.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-12 py-12 md:grid-cols-2 md:items-center">
        <img src={barista} alt="Barista pouring milk" loading="lazy" width={1000} height={1200} className="aspect-[4/3] w-full rounded-2xl object-cover" />
        <div>
          <h2 className="font-serif text-3xl md:text-4xl">For your people.</h2>
          <p className="mt-6 text-muted-foreground">
            Students plug in for the day. Friends meet after work. Couples find their corner. Whatever you're here for, our team's job is to make space for it — quietly, generously, with a really good cup of coffee.
          </p>
          <div className="mt-8 flex gap-3">
            <Link to="/book" className="rounded-full bg-[var(--espresso)] px-5 py-2.5 text-sm font-medium text-[var(--cream)] hover:bg-[var(--espresso)]/90">Book a Table</Link>
            <Link to="/menu" className="rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background">See the Menu</Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-6 rounded-3xl bg-muted/50 p-10 text-center md:grid-cols-4 md:p-14 md:text-left">
          {[
            { k: "2022", v: "Founded in Jabalpur" },
            { k: "18+", v: "Single-origin pours" },
            { k: "4.8★", v: "Average rating" },
            { k: "60k+", v: "Cups poured" },
          ].map((s) => (
            <div key={s.k}>
              <div className="font-serif text-4xl text-[var(--espresso)]">{s.k}</div>
              <div className="mt-1 text-sm text-muted-foreground">{s.v}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
