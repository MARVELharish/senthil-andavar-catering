import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import GalleryStrip from "./GalleryStrip";

export default function Hero() {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    const el = document.querySelector("#services");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #1A120E 0%, #2D1A0E 30%, #3A2010 55%, #1A120E 100%)",
      }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-catering.dim_1600x900.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A120E]/60 via-[#1A120E]/40 to-[#1A120E]/80" />
      <div className="absolute top-0 left-0 right-0 h-1 bg-amber-gold" />

      {/* Main content — pt-20 clears the fixed 64px navbar */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto w-full pt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-sans text-amber-gold text-sm font-bold uppercase tracking-[0.3em] mb-4"
        >
          Premium Catering Services
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4"
        >
          Unforgettable
          <br />
          <span className="text-amber-gold italic">Catering</span>
          <br />
          Experiences
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-6 leading-relaxed"
        >
          From intimate gatherings to grand celebrations, we craft extraordinary
          culinary moments that delight every palate and create lasting
          memories.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            onClick={scrollToContact}
            className="bg-amber-gold hover:bg-amber-gold/90 text-white font-sans font-bold uppercase tracking-widest text-sm px-10 py-6 shadow-lg shadow-amber-gold/30"
            data-ocid="hero.primary_button"
          >
            Plan Your Event
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToServices}
            className="border-white/40 text-white hover:bg-white/10 font-sans font-bold uppercase tracking-widest text-sm px-10 py-6"
            data-ocid="hero.secondary_button"
          >
            Our Services
          </Button>
        </motion.div>
      </div>

      {/* Gallery Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="relative z-10 w-full mt-4"
      >
        <GalleryStrip />
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.7 }}
        className="relative z-10 mt-4 grid grid-cols-3 gap-8 max-w-xl mx-auto border-t border-white/20 pt-6 pb-6"
      >
        {[
          { number: "500+", label: "Events Catered" },
          { number: "15+", label: "Years Experience" },
          { number: "98%", label: "Happy Clients" },
        ].map((stat) => (
          <div key={stat.label} className="text-center">
            <div className="font-serif text-3xl font-bold text-amber-gold">
              {stat.number}
            </div>
            <div className="font-sans text-white/60 text-xs uppercase tracking-widest mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
