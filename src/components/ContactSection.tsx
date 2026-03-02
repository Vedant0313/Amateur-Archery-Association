import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Phone, Mail, ChevronUp } from "lucide-react";
import { AnimatedCrosshair, AnimatedTarget, FlyingArrow } from "@/components/ArcherySVGAnimations";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

const ADDRESS = "45, Pracharya Arunrao Kalode Mahavidyalay, Manewada Rd, Omkar Nagar, Nagpur, India, 440027";
const MAP_QUERY = encodeURIComponent(ADDRESS);
const PHONE = "9881818726";
const EMAIL = "sanjaykahurke@gmail.com";

const PROGRAM_OPTIONS = ["Precision Training", "Competition Prep", "Strength & Conditioning", "Youth Development"];

const ContactSection = () => {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const [searchParams] = useSearchParams();
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [program, setProgram] = useState("");
  const { toast } = useToast();

  const copyToClipboard = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast({ title: "Copied!", description: `${label} copied to clipboard.` });
    } catch {
      toast({ title: "Copy failed", description: "Could not copy to clipboard.", variant: "destructive" });
    }
  };

  useEffect(() => {
    const programParam = searchParams.get("program");
    if (programParam && PROGRAM_OPTIONS.includes(programParam)) setProgram(programParam);
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const firstName = formData.get("firstName") as string || "";
    const lastName = formData.get("lastName") as string || "";
    const email = formData.get("email") as string || "";
    const program = formData.get("program") as string || "";
    const message = formData.get("message") as string || "";

    const whatsappText = encodeURIComponent(`Hi, I'm ${firstName} ${lastName}.\nEmail: ${email}\nProgram: ${program}\nMessage: ${message}`);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${PHONE}&text=${whatsappText}`;
    window.location.href = whatsappUrl;

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses = "w-full bg-background border border-border rounded-sm px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_0_1px_hsl(25_95%_55%/0.3)] transition-all duration-300";

  return (
    <>
      <section id="contact" className="py-24 bg-card relative overflow-hidden">
        <AnimatedCrosshair className="top-16 left-8" size={70} delay={0.2} />
        <AnimatedTarget className="bottom-12 right-12" size={80} delay={0.4} />
        <FlyingArrow className="top-1/3 right-0" delay={0.6} direction="left" />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reducedMotion ? 0 : 0.6 }}
            className="text-center mb-16"
          >
            <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3 font-semibold">Start Your Journey</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground">Get In Touch</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.2 }}
            >
              <div className="space-y-8">
            <motion.div
              className="flex items-start gap-4 cursor-pointer group"
              onClick={() => setMapOpen(true)}
              whileHover={reducedMotion ? undefined : { x: 4 }}
              transition={{ type: "spring", stiffness: 300, duration: reducedMotion ? 0 : undefined }}
            >
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">Visit Us</p>
                    <p className="font-body text-muted-foreground text-sm group-hover:text-primary transition-colors underline decoration-primary/30">
                      {ADDRESS}
                    </p>
                    <p className="font-body text-xs text-primary mt-1 font-semibold">Click to view on map →</p>
                  </div>
                </motion.div>
                <motion.div
                  role="button"
                  tabIndex={0}
                  onClick={() => copyToClipboard(PHONE, "Phone number")}
                  onKeyDown={(e) => e.key === "Enter" && copyToClipboard(PHONE, "Phone number")}
                  className="flex items-start gap-4 cursor-pointer group"
                  whileHover={reducedMotion ? undefined : { x: 4 }}
                  transition={{ type: "spring", stiffness: 300, duration: reducedMotion ? 0 : undefined }}
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">Call Us</p>
                    <p className="font-body text-muted-foreground text-sm group-hover:text-primary transition-colors underline decoration-primary/30">{PHONE}</p>
                    <p className="font-body text-xs text-primary mt-1 font-semibold">Click to copy →</p>
                  </div>
                </motion.div>
                <motion.div
                  role="button"
                  tabIndex={0}
                  onClick={() => copyToClipboard(EMAIL, "Email address")}
                  onKeyDown={(e) => e.key === "Enter" && copyToClipboard(EMAIL, "Email address")}
                  className="flex items-start gap-4 cursor-pointer group"
                  whileHover={reducedMotion ? undefined : { x: 4 }}
                  transition={{ type: "spring", stiffness: 300, duration: reducedMotion ? 0 : undefined }}
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">Email Us</p>
                    <p className="font-body text-muted-foreground text-sm group-hover:text-primary transition-colors underline decoration-primary/30">{EMAIL}</p>
                    <p className="font-body text-xs text-primary mt-1 font-semibold">Click to copy →</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.3 }}
              className="space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" placeholder="First Name" name="firstName" required className={inputClasses} />
                <input type="text" placeholder="Last Name" name="lastName" required className={inputClasses} />
              </div>
              <input type="email" placeholder="Email Address" name="email" required className={inputClasses} />
              <select name="program" className={inputClasses} value={program} onChange={(e) => setProgram(e.target.value)}>
                <option value="">Select Program</option>
                {PROGRAM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <textarea placeholder="Tell us about your goals..." name="message" rows={4} className={`${inputClasses} resize-none`} />
              <motion.button
                type="submit"
                whileHover={reducedMotion ? undefined : { scale: 1.02 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="w-full bg-primary text-primary-foreground py-4 rounded-sm font-display text-lg font-semibold tracking-wider hover:opacity-90 transition-opacity glow btn-hover"
              >
                {submitted ? "Message Sent ✓" : "Send Message"}
              </motion.button>
            </motion.form>
          </div>
        </div>
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="absolute bottom-8 left-6 md:left-10 flex items-center justify-center w-12 h-12 rounded-full border-2 border-primary/40 bg-card text-primary hover:bg-primary hover:text-primary-foreground transition-colors z-10"
          whileHover={reducedMotion ? undefined : { scale: 1.08 }}
          whileTap={reducedMotion ? undefined : { scale: 0.95 }}
        >
          <ChevronUp className="w-6 h-6" />
        </motion.button>
      </section>

      {/* Map Dialog */}
      <Dialog open={mapOpen} onOpenChange={setMapOpen}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="font-display text-lg">Our Location</DialogTitle>
            <p className="font-body text-sm text-muted-foreground">{ADDRESS}</p>
          </DialogHeader>
          <div className="w-full h-[400px]">
            <iframe
              title="Academy Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
            />
          </div>
          <div className="p-4 pt-0 flex justify-end">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-sm text-primary hover:underline font-semibold"
            >
              Open in Google Maps →
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ContactSection;
