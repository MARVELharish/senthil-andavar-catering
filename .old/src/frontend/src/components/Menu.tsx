import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { MenuItem } from "../backend";
import { useActor } from "../hooks/useActor";

const FALLBACK_ITEMS: MenuItem[] = [
  {
    name: "Seared Duck Breast",
    description:
      "Pan-seared duck with cherry reduction, roasted fingerling potatoes, and seasonal microgreens.",
    category: "Entrées",
    price: 38,
  },
  {
    name: "Lobster Bisque",
    description:
      "Rich, velvety bisque with Maine lobster, sherry, and crème fraîche, served in a warm bread bowl.",
    category: "Soups & Starters",
    price: 22,
  },
  {
    name: "Truffle Risotto",
    description:
      "Creamy Arborio risotto with black truffle shavings, Parmesan, and toasted pine nuts.",
    category: "Mains",
    price: 34,
  },
  {
    name: "Beef Tenderloin",
    description:
      "8oz center-cut tenderloin with red wine demi-glace, roasted asparagus, and pomme purée.",
    category: "Entrées",
    price: 52,
  },
  {
    name: "Lavender Crème Brûlée",
    description:
      "Classic French custard infused with Provence lavender, topped with caramelized sugar crust.",
    category: "Desserts",
    price: 14,
  },
  {
    name: "Charcuterie Board",
    description:
      "Artisan cured meats, aged cheeses, house-made preserves, honeycomb, and house crackers.",
    category: "Sharing Plates",
    price: 28,
  },
];

export default function Menu() {
  const { actor, isFetching } = useActor();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    if (!actor || isFetching) return;
    actor
      .getAllMenuItems()
      .then((data) => setItems(data.length > 0 ? data : FALLBACK_ITEMS))
      .catch(() => setItems(FALLBACK_ITEMS))
      .finally(() => setLoading(false));
  }, [actor, isFetching]);

  const displayItems = loading
    ? FALLBACK_ITEMS
    : items.length > 0
      ? items
      : FALLBACK_ITEMS;
  const categories = [
    "All",
    ...Array.from(new Set(displayItems.map((i) => i.category))),
  ];
  const filtered =
    activeCategory === "All"
      ? displayItems
      : displayItems.filter((i) => i.category === activeCategory);

  return (
    <section
      id="menu"
      className="py-24"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.88 0.025 78) 0%, oklch(0.931 0.029 80) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-sans text-amber-gold text-sm font-bold uppercase tracking-[0.3em] mb-3">
            Culinary Excellence
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-deep-brown mb-4">
            Our Menu
          </h2>
          <div className="w-16 h-0.5 bg-amber-gold mx-auto mb-8" />

          <div
            className="flex flex-wrap justify-center gap-3"
            data-ocid="menu.tab"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full border transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? "bg-amber-gold text-white border-amber-gold"
                    : "bg-transparent text-deep-brown border-tan-border hover:border-amber-gold"
                }`}
                data-ocid="menu.tab"
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (idx % 3) * 0.1 }}
              className="bg-card border border-tan-border rounded-lg overflow-hidden hover:shadow-lg hover:border-amber-gold/50 transition-all duration-300 flex flex-col"
              data-ocid={`menu.item.${idx + 1}`}
            >
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-xl font-bold text-deep-brown leading-tight mb-3">
                  {item.name}
                </h3>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed flex-1">
                  {item.description}
                </p>
                <div className="mt-4">
                  <Badge
                    variant="secondary"
                    className="font-sans text-xs uppercase tracking-wide bg-amber-gold/10 text-amber-gold border-0"
                  >
                    {item.category}
                  </Badge>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
