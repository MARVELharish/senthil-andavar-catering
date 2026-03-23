import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Testimonial } from "../backend";
import { useActor } from "../hooks/useActor";

const FALLBACK_TESTIMONIALS: Testimonial[] = [
  {
    authorName: "Catherine & James Whitmore",
    authorRole: "Wedding Clients",
    quote:
      "Senthil Andavar Catering turned our dream wedding into a feast beyond imagination. Every guest raved about the food weeks after. Absolutely flawless service from start to finish.",
    rating: 5n,
  },
  {
    authorName: "Marcus Chen",
    authorRole: "VP Operations, Pinnacle Corp",
    quote:
      "We've used Senthil Andavar Catering for all our corporate events for three years running. Their professionalism, creativity, and consistency are unmatched in the industry.",
    rating: 5n,
  },
  {
    authorName: "Sophia Rodriguez",
    authorRole: "Private Event Host",
    quote:
      "My 50th birthday party was elevated to something truly magical. The truffle menu was divine, and the team's attention to detail made every moment feel special.",
    rating: 5n,
  },
  {
    authorName: "The Harrington Family",
    authorRole: "Annual Gala Organizers",
    quote:
      "Year after year, Senthil Andavar Catering raises the bar. Our guests always ask who the caterer is — and we're always proud to share the name.",
    rating: 5n,
  },
];

function StarRating({ rating }: { rating: bigint }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: Number(rating) }).map((_, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: star rating stars don't have unique ids
        <Star key={i} size={16} className="fill-amber-gold text-amber-gold" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { actor, isFetching } = useActor();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!actor || isFetching) return;
    actor
      .getAllTestimonials()
      .then((data) =>
        setTestimonials(data.length > 0 ? data : FALLBACK_TESTIMONIALS),
      )
      .catch(() => setTestimonials(FALLBACK_TESTIMONIALS))
      .finally(() => setLoading(false));
  }, [actor, isFetching]);

  const display = loading
    ? FALLBACK_TESTIMONIALS
    : testimonials.length > 0
      ? testimonials
      : FALLBACK_TESTIMONIALS;
  const total = display.length;

  const prev = () => setCurrent((c) => (c - 1 + total) % total);
  const next = () => setCurrent((c) => (c + 1) % total);

  const visibleCount = Math.min(3, total);
  const visibleItems = Array.from(
    { length: visibleCount },
    (_, i) => display[(current + i) % total],
  );

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-amber-gold text-sm font-bold uppercase tracking-[0.3em] mb-3">
            What They Say
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-deep-brown mb-4">
            Testimonials
          </h2>
          <div className="w-16 h-0.5 bg-amber-gold mx-auto" />
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {visibleItems.map((t, idx) => (
                <div
                  key={t.authorName}
                  className="bg-card border border-tan-border rounded-xl p-8 flex flex-col"
                  data-ocid={`testimonials.item.${idx + 1}`}
                >
                  <div className="mb-4">
                    <StarRating rating={t.rating} />
                  </div>
                  <blockquote className="font-serif text-base italic text-deep-brown leading-relaxed flex-1 mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="flex items-center gap-3 border-t border-tan-border pt-5">
                    <div className="w-10 h-10 rounded-full bg-amber-gold/20 flex items-center justify-center shrink-0">
                      <span className="font-serif font-bold text-amber-gold text-sm">
                        {t.authorName[0]}
                      </span>
                    </div>
                    <div>
                      <div className="font-sans font-bold text-deep-brown text-sm">
                        {t.authorName}
                      </div>
                      <div className="font-sans text-muted-foreground text-xs">
                        {t.authorRole}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-10">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="border-tan-border hover:border-amber-gold hover:bg-amber-gold hover:text-white transition-all"
              data-ocid="testimonials.pagination_prev"
            >
              <ChevronLeft size={18} />
            </Button>

            <div className="flex gap-2">
              {display.map((t, i) => (
                <button
                  key={t.authorName}
                  type="button"
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === current ? "bg-amber-gold w-6" : "bg-tan-border w-2"
                  }`}
                  data-ocid="testimonials.toggle"
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="border-tan-border hover:border-amber-gold hover:bg-amber-gold hover:text-white transition-all"
              data-ocid="testimonials.pagination_next"
            >
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
