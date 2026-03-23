import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

export default function Booking() {
  const { actor, isFetching } = useActor();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    eventDate: "",
    guestCount: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor || isFetching) {
      toast.error("Not connected. Please try again.");
      return;
    }
    setSubmitting(true);
    try {
      await actor.submitBookingInquiry({
        name: form.name,
        email: form.email,
        eventDate: form.eventDate,
        guestCount: BigInt(Number.parseInt(form.guestCount) || 0),
        message: form.message,
      });
      toast.success("Booking inquiry sent! We'll be in touch soon.");
      setForm({
        name: "",
        email: "",
        eventDate: "",
        guestCount: "",
        message: "",
      });
    } catch {
      toast.error("Failed to send inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-24"
      style={{
        background: "linear-gradient(135deg, #1A120E 0%, #2D1A0E 100%)",
      }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="font-sans text-amber-gold text-sm font-bold uppercase tracking-[0.3em] mb-3">
            Let&apos;s Create Something Beautiful
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Book Your Event
          </h2>
          <div className="w-16 h-0.5 bg-amber-gold mx-auto mb-6" />
          <p className="font-sans text-white/70 max-w-xl mx-auto">
            Tell us about your dream event and we&apos;ll reach out within 24
            hours to begin crafting your perfect culinary experience.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          onSubmit={handleSubmit}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12 space-y-6"
          data-ocid="booking.panel"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="font-sans text-white/80 text-sm uppercase tracking-widest"
              >
                Full Name
              </Label>
              <Input
                id="name"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-amber-gold"
                data-ocid="booking.input"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="font-sans text-white/80 text-sm uppercase tracking-widest"
              >
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-amber-gold"
                data-ocid="booking.input"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="eventDate"
                className="font-sans text-white/80 text-sm uppercase tracking-widest"
              >
                Event Date
              </Label>
              <Input
                id="eventDate"
                name="eventDate"
                type="date"
                required
                value={form.eventDate}
                onChange={handleChange}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-amber-gold [color-scheme:dark]"
                data-ocid="booking.input"
              />
            </div>
            <div className="space-y-2">
              <Label
                htmlFor="guestCount"
                className="font-sans text-white/80 text-sm uppercase tracking-widest"
              >
                Number of Guests
              </Label>
              <Input
                id="guestCount"
                name="guestCount"
                type="number"
                min="1"
                required
                value={form.guestCount}
                onChange={handleChange}
                placeholder="50"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-amber-gold"
                data-ocid="booking.input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="message"
              className="font-sans text-white/80 text-sm uppercase tracking-widest"
            >
              Tell Us About Your Event
            </Label>
            <Textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Describe your event, cuisine preferences, special requirements..."
              className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-amber-gold resize-none"
              data-ocid="booking.textarea"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="w-full bg-amber-gold hover:bg-amber-gold/90 text-white font-sans font-bold uppercase tracking-widest text-sm py-6 shadow-lg shadow-amber-gold/20"
            data-ocid="booking.submit_button"
          >
            {submitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending
                Inquiry...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" /> Send Booking Inquiry
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
