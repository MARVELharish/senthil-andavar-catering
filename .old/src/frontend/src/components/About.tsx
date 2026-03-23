import { CheckCircle } from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  "Farm-to-table ingredients sourced from local artisan producers",
  "Customized menus tailored to your dietary needs and preferences",
  "Award-winning culinary team with 15+ years of experience",
  "Full-service planning including décor and beverage pairings",
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-sans text-amber-gold text-sm font-bold uppercase tracking-[0.3em] mb-3">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-deep-brown mb-6 leading-tight">
              Meet Senthil Andavar Catering
            </h2>
            <div className="w-16 h-0.5 bg-amber-gold mb-8" />
            <p className="font-sans text-muted-foreground leading-relaxed mb-6 text-base">
              Born from a deep passion for exceptional food and genuine
              hospitality, Senthil Andavar Catering has been transforming
              ordinary events into extraordinary culinary journeys since 2009.
              Our team of dedicated chefs and event specialists bring
              creativity, precision, and warmth to every gathering we serve.
            </p>
            <p className="font-sans text-muted-foreground leading-relaxed mb-10 text-base">
              We believe that great food is the heart of every memorable
              celebration. Whether you're hosting an intimate dinner for twelve
              or a grand reception for five hundred, we pour the same meticulous
              care and artistry into every dish, every detail, and every moment.
            </p>

            <ul className="space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle
                    size={20}
                    className="text-amber-gold mt-0.5 shrink-0"
                  />
                  <span className="font-sans text-sm text-deep-brown leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/about-team.dim_700x600.jpg"
                alt="Senthil Andavar Catering culinary team"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A120E]/50 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-amber-gold text-white rounded-xl p-6 shadow-xl">
              <div className="font-serif text-4xl font-bold">15+</div>
              <div className="font-sans text-xs font-bold uppercase tracking-widest mt-1 text-white/80">
                Years of Excellence
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-full h-full border-2 border-amber-gold/30 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
