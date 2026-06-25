import { createFileRoute } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import cafe from "@/assets/cafe-interior.jpg";
import hero from "@/assets/hero-coffee.jpg";
import cap from "@/assets/menu-cappuccino.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery · The Coffee Concept, Jabalpur" },
      { name: "description", content: "A look inside The Coffee Concept — moments, makers and the daily pour." },
      { property: "og:title", content: "Gallery · The Coffee Concept" },
      { property: "og:description", content: "Moments from inside Jabalpur's premium café." },
      { property: "og:image", content: g3 },
    ],
  }),
  component: GalleryPage,
});

const imgs = [g1, g2, g3, g4, g5, g6, cafe, hero, cap];

function GalleryPage() {
  return (
    <>
      <section className="bg-[var(--espresso)] text-[var(--cream)]">
        <div className="container-page py-20 text-center md:py-28">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Gallery</p>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl">A café in motion.</h1>
          <p className="mx-auto mt-5 max-w-xl text-[var(--cream)]/70">
            Follow our days, drinks and the people who make them on Instagram.
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--cream)]/30 px-5 py-2.5 text-sm font-medium hover:bg-[var(--cream)]/10"
          >
            <Instagram className="h-4 w-4" /> @coffeeconcept.jbp
          </a>
        </div>
      </section>

      <div className="container-page py-16">
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {imgs.map((src, i) => (
            <a key={i} href="https://instagram.com" target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-xl">
              <img src={src} alt={`Café gallery ${i + 1}`} loading="lazy" className="w-full transition duration-700 group-hover:scale-105" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
