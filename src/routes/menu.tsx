import { createFileRoute } from "@tanstack/react-router";
import menuEspresso from "@/assets/menu-espresso.jpg";
import menuIced from "@/assets/menu-iced.jpg";
import menuCappuccino from "@/assets/new_coffee.jpg";
import menuPancakes from "@/assets/menu-pancakes.jpg";
import menuSandwich from "@/assets/menu-sandwich.jpg";
import menuTiramisu from "@/assets/menu-tiramisu.jpg";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu · The Coffee Concept, Jabalpur" },
      { name: "description", content: "Specialty coffee, all-day brunch, fresh bakes and desserts at The Coffee Concept, Jabalpur." },
      { property: "og:title", content: "Menu · The Coffee Concept" },
      { property: "og:description", content: "Specialty coffee, brunch and desserts in Jabalpur." },
      { property: "og:image", content: menuCappuccino },
    ],
  }),
  component: MenuPage,
});

type Item = { name: string; desc: string; price: string; img?: string };
type Section = { title: string; tagline: string; items: Item[] };

const menu: Section[] = [
  {
    title: "Espresso Bar",
    tagline: "Single-origin shots, pulled to order.",
    items: [
      { name: "Espresso", desc: "Double shot, rich crema.", price: "₹140", img: menuEspresso },
      { name: "Cappuccino", desc: "Velvety microfoam, balanced.", price: "₹180", img: menuCappuccino },
      { name: "Cafe Latte", desc: "Smooth and milky.", price: "₹200" },
      { name: "Flat White", desc: "Stronger, less foam.", price: "₹210" },
      { name: "Mocha", desc: "Espresso, milk, Belgian cocoa.", price: "₹240" },
      { name: "Americano", desc: "Espresso lengthened with hot water.", price: "₹160" },
    ],
  },
  {
    title: "Cold Brews & Iced",
    tagline: "Slow-steeped and bright.",
    items: [
      { name: "Iced Caramel Macchiato", desc: "House caramel and slow espresso.", price: "₹260", img: menuIced },
      { name: "Cold Brew", desc: "18-hour steeped, smooth finish.", price: "₹230" },
      { name: "Vietnamese Iced Coffee", desc: "Robusta, condensed milk.", price: "₹250" },
      { name: "Iced Latte", desc: "Espresso over cold milk and ice.", price: "₹220" },
    ],
  },
  {
    title: "Brunch & Bites",
    tagline: "All day, every day.",
    items: [
      { name: "Buttermilk Pancakes", desc: "Berries, maple, whipped cream.", price: "₹320", img: menuPancakes },
      { name: "Truffle Grilled Cheese", desc: "Three cheese, sourdough, side salad.", price: "₹360", img: menuSandwich },
      { name: "Eggs Benedict", desc: "Poached eggs, hollandaise, English muffin.", price: "₹380" },
      { name: "Avocado Toast", desc: "Sourdough, chilli flakes, lime.", price: "₹290" },
      { name: "Big Breakfast Plate", desc: "Eggs, sausage, beans, hash, toast.", price: "₹450" },
    ],
  },
  {
    title: "Desserts",
    tagline: "Made in-house, daily.",
    items: [
      { name: "Classic Tiramisu", desc: "Mascarpone, espresso, cocoa.", price: "₹280", img: menuTiramisu },
      { name: "Belgian Chocolate Brownie", desc: "Warm, with vanilla ice cream.", price: "₹240" },
      { name: "New York Cheesecake", desc: "Berry compote.", price: "₹260" },
      { name: "Cinnamon Roll", desc: "Soft, glazed, made fresh.", price: "₹180" },
    ],
  },
];

function MenuPage() {
  return (
    <>
      <section className="bg-[var(--espresso)] text-[var(--cream)]">
        <div className="container-page py-20 text-center md:py-28">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">The Menu</p>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl">Crafted, not assembled.</h1>
          <p className="mx-auto mt-5 max-w-xl text-[var(--cream)]/70">
            From single-origin pulls to slow-cooked brunch, every plate and cup leaves the bar with care.
          </p>
        </div>
      </section>

      <div className="container-page space-y-20 py-20">
        {menu.map((sec) => (
          <section key={sec.title}>
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-5">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl">{sec.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{sec.tagline}</p>
              </div>
            </div>
            <div className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
              {sec.items.map((item) => (
                <div key={item.name} className="flex items-start gap-4">
                  {item.img && (
                    <img src={item.img} alt={item.name} loading="lazy" width={1000} height={1000} className="h-20 w-20 shrink-0 rounded-lg object-cover" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <h3 className="truncate font-serif text-xl">{item.name}</h3>
                      <span className="flex-1 border-b border-dotted border-border/70" />
                      <span className="font-medium text-[var(--accent)]">{item.price}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
