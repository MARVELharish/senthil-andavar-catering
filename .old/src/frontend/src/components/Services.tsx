import { Briefcase, Heart, Star, Sun, Users, Utensils } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Service } from "../backend";
import { useActor } from "../hooks/useActor";

const FALLBACK_SERVICES: Service[] = [
  {
    title: "Corporate Events",
    icon: "briefcase",
    description:
      "Professional catering for conferences, meetings, and corporate gatherings. Elegant presentations that impress clients and inspire teams.",
    order: 1n,
  },
  {
    title: "Wedding Receptions",
    icon: "heart",
    description:
      "Make your special day truly unforgettable with our bespoke wedding menus, crafted to reflect your unique love story and tastes.",
    order: 2n,
  },
  {
    title: "Private Parties",
    icon: "star",
    description:
      "Birthdays, anniversaries, intimate gatherings — we create personalized menus and service that make every celebration extraordinary.",
    order: 3n,
  },
  {
    title: "Outdoor Catering",
    icon: "sun",
    description:
      "Garden parties, outdoor festivals, and al fresco dining experiences with beautifully presented food that thrives under the open sky.",
    order: 4n,
  },
];

const iconMap: Record<string, React.ReactNode> = {
  briefcase: <Briefcase size={32} />,
  heart: <Heart size={32} />,
  star: <Star size={32} />,
  sun: <Sun size={32} />,
  utensils: <Utensils size={32} />,
  users: <Users size={32} />,
};

export default function Services() {
  const { actor, isFetching } = useActor();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!actor || isFetching) return;
    actor
      .getAllServices()
      .then((data) => setServices(data.length > 0 ? data : FALLBACK_SERVICES))
      .catch(() => setServices(FALLBACK_SERVICES))
      .finally(() => setLoading(false));
  }, [actor, isFetching]);

  const displayServices = loading
    ? FALLBACK_SERVICES
    : services.length > 0
      ? services
      : FALLBACK_SERVICES;

  return (
    <section id="services" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-amber-gold text-sm font-bold uppercase tracking-[0.3em] mb-3">
            What We Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-deep-brown mb-4">
            Our Services
          </h2>
          <div className="w-16 h-0.5 bg-amber-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayServices.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-card border border-tan-border rounded-lg p-8 text-center hover:border-amber-gold hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-gold/10 text-amber-gold mb-6 group-hover:bg-amber-gold group-hover:text-white transition-all duration-300">
                {iconMap[service.icon] ?? <Utensils size={32} />}
              </div>
              <h3 className="font-serif text-xl font-bold text-deep-brown mb-3">
                {service.title}
              </h3>
              <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
