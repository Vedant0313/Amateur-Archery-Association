import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { Target, Shield, Flame, Award, ArrowLeft, Send, CheckCircle2 } from "lucide-react";
import { AnimatedTarget, FlyingArrow } from "@/components/ArcherySVGAnimations";

const PHONE = "919881818726";
const PROGRAM_OPTIONS = [
  { id: "Precision Training", icon: Target, label: "Precision Training" },
  { id: "Competition Prep", icon: Shield, label: "Competition Prep" },
  { id: "Strength & Conditioning", icon: Flame, label: "Strength & Conditioning" },
  { id: "Youth Development", icon: Award, label: "Youth Development" },
];

const VALID_PROGRAMS = PROGRAM_OPTIONS.map((p) => p.id);

const Enquire = () => {
  const [searchParams] = useSearchParams();
  const reducedMotion = useReducedMotion();
  const [program, setProgram] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const programParam = searchParams.get("program");
    if (programParam && VALID_PROGRAMS.includes(programParam)) setProgram(programParam);
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const firstName = (formData.get("firstName") as string) || "";
    const lastName = (formData.get("lastName") as string) || "";
    const email = (formData.get("email") as string) || "";
    const phone = (formData.get("phone") as string) || "";
    const programName = (formData.get("program") as string) || "";
    const message = (formData.get("message") as string) || "";

    const whatsappText = encodeURIComponent(
      `Hi, I'm ${firstName} ${lastName}.\nEmail: ${email}\nPhone: ${phone}\nProgram: ${programName}\nMessage: ${message}`
    );
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${PHONE}&text=${whatsappText}`;
    window.open(whatsappUrl, "_blank");

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputBase =
    "w-full bg-background/80 border rounded-lg px-4 py-3.5 font-body text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none transition-all duration-300";

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative elements */}
      <AnimatedTarget className="top-20 right-4 md:right-12 opacity-40" size={120} delay={0.2} />
      <FlyingArrow className="top-1/4 left-0 opacity-20" delay={0.4} direction="right" />
      <FlyingArrow className="bottom-1/3 right-0 opacity-20" delay={0.5} direction="left" />

      <div className="relative z-10 container mx-auto px-6 py-12 md:py-20 max-w-4xl">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-10"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-body text-sm font-semibold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to home
          </Link>
        </motion.div>

        {/* Hero */}
        <motion.header
          initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3 font-semibold">
            Start your journey
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground tracking-wide mb-4">
            Enquire <span className="text-primary">Now</span>
          </h1>
          <p className="font-body text-lg text-muted-foreground max-w-xl mx-auto">
            Tell us your goals and we’ll get you started with the right program.
          </p>
        </motion.header>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="text-center py-16 px-6 rounded-2xl bg-card/80 border border-primary/20"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="inline-flex w-20 h-20 rounded-full bg-primary/20 items-center justify-center mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </motion.div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                Message sent
              </h2>
              <p className="font-body text-muted-foreground mb-2">
                We’ve opened WhatsApp for you. Complete the chat there to finish your enquiry.
              </p>
              <p className="font-body text-sm text-primary font-semibold">
                We’ll get back to you shortly.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: reducedMotion ? 1 : 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              {/* Program selection cards */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                <label className="block font-display text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                  Choose a program
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {PROGRAM_OPTIONS.map((opt, i) => {
                    const isSelected = program === opt.id;
                    const Icon = opt.icon;
                    return (
                      <motion.button
                        key={opt.id}
                        type="button"
                        onClick={() => setProgram(opt.id)}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.4 }}
                        whileHover={reducedMotion ? undefined : { scale: 1.02, y: -2 }}
                        whileTap={reducedMotion ? undefined : { scale: 0.99 }}
                        className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-300 ${
                          isSelected
                            ? "border-primary bg-primary/10 shadow-[0_0_24px_hsl(25_95%_55%/0.15)]"
                            : "border-border bg-card/50 hover:border-primary/50 hover:bg-card"
                        }`}
                      >
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                            isSelected ? "bg-primary/20" : "bg-muted"
                          }`}
                        >
                          <Icon className={`w-6 h-6 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                        </div>
                        <span
                          className={`font-body font-semibold ${
                            isSelected ? "text-primary" : "text-foreground"
                          }`}
                        >
                          {opt.label}
                        </span>
                        {isSelected && (
                          <motion.span
                            layoutId="program-check"
                            className="ml-auto w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                            initial={false}
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                          >
                            <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                          </motion.span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
                <input type="hidden" name="program" value={program} readOnly />
              </motion.section>

              {/* Contact fields */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="space-y-4"
              >
                <label className="block font-display text-sm font-semibold text-foreground uppercase tracking-wider">
                  Your details
                </label>
                <div className="grid sm:grid-cols-2 gap-4">
                  <motion.div
                    onFocus={() => setFocusedField("firstName")}
                    onBlur={() => setFocusedField(null)}
                    animate={
                      focusedField === "firstName" && !reducedMotion
                        ? { scale: 1.01 }
                        : { scale: 1 }
                    }
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First name"
                      required
                      className={`${inputBase} border-border focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                        focusedField === "firstName" ? "ring-2 ring-primary/30" : ""
                      }`}
                    />
                  </motion.div>
                  <motion.div
                    onFocus={() => setFocusedField("lastName")}
                    onBlur={() => setFocusedField(null)}
                    animate={
                      focusedField === "lastName" && !reducedMotion
                        ? { scale: 1.01 }
                        : { scale: 1 }
                    }
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last name"
                      required
                      className={`${inputBase} border-border focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                        focusedField === "lastName" ? "ring-2 ring-primary/30" : ""
                      }`}
                    />
                  </motion.div>
                </div>
                <motion.div
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  animate={
                    focusedField === "email" && !reducedMotion ? { scale: 1.005 } : { scale: 1 }
                  }
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    required
                    className={`${inputBase} border-border focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                      focusedField === "email" ? "ring-2 ring-primary/30" : ""
                    }`}
                  />
                </motion.div>
                <motion.div
                  onFocus={() => setFocusedField("phone")}
                  onBlur={() => setFocusedField(null)}
                  animate={
                    focusedField === "phone" && !reducedMotion ? { scale: 1.005 } : { scale: 1 }
                  }
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    className={`${inputBase} border-border focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                      focusedField === "phone" ? "ring-2 ring-primary/30" : ""
                    }`}
                  />
                </motion.div>
              </motion.section>

              {/* Message */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <label className="block font-display text-sm font-semibold text-foreground uppercase tracking-wider mb-3">
                  Your message
                </label>
                <motion.div
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  animate={
                    focusedField === "message" && !reducedMotion ? { scale: 1.005 } : { scale: 1 }
                  }
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <textarea
                    name="message"
                    placeholder="Tell us about your goals, experience level, or any questions..."
                    rows={4}
                    className={`${inputBase} resize-none border-border focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                      focusedField === "message" ? "ring-2 ring-primary/30" : ""
                    }`}
                  />
                </motion.div>
              </motion.section>

              {/* Submit */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="pt-4"
              >
                <motion.button
                  type="submit"
                  disabled={!program}
                  whileHover={reducedMotion || !program ? undefined : { scale: 1.02, boxShadow: "0 0 32px hsl(25 95% 55% / 0.25)" }}
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  className={`w-full py-4 rounded-xl font-display text-lg font-semibold tracking-wider flex items-center justify-center gap-2 transition-all ${
                    program
                      ? "bg-primary text-primary-foreground glow btn-hover cursor-pointer"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  <Send className="w-5 h-5" />
                  Send enquiry via WhatsApp
                </motion.button>
                <p className="text-center font-body text-xs text-muted-foreground mt-3">
                  You’ll be taken to WhatsApp to complete your message.
                </p>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Enquire;
