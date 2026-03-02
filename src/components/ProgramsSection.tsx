import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { Target, Shield, Flame, Award } from "lucide-react";
import { FlyingArrow, AnimatedTarget } from "@/components/ArcherySVGAnimations";

const programs = [
  {
    icon: Target,
    title: "Precision Training",
    description: "Master form, aim, and release techniques through structured drills and expert-led coaching sessions.",
  },
  {
    icon: Shield,
    title: "Competition Prep",
    description: "Advanced tournament preparation with simulated match conditions, scoring analysis, and mental focus training.",
  },
  {
    icon: Flame,
    title: "Strength & Conditioning",
    description: "Build the core stability, shoulder endurance, and back strength essential for consistent archery performance.",
  },
  {
    icon: Award,
    title: "Youth Development",
    description: "Beginner-friendly programs for young archers covering safety, fundamentals, and progressive skill building.",
  },
];

const ProgramCard = ({ program, index, reducedMotion }: { program: typeof programs[0]; index: number; reducedMotion?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: reducedMotion ? 0 : index * 0.15, duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
      whileHover={reducedMotion ? undefined : { y: -8, borderColor: "hsl(25 95% 55% / 0.5)" }}
      className="group bg-card border border-border rounded-sm p-8 transition-all duration-300"
    >
      <motion.div
        className="w-14 h-14 bg-primary/10 rounded-sm flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors"
        whileHover={reducedMotion ? undefined : { rotate: 5, scale: 1.1 }}
        transition={{ type: "spring", stiffness: 300, duration: reducedMotion ? 0 : undefined }}
      >
        <program.icon className="w-7 h-7 text-primary" />
      </motion.div>
      <h3 className="font-display text-2xl font-semibold text-foreground mb-3">{program.title}</h3>
      <p className="font-body text-muted-foreground leading-relaxed">{program.description}</p>
      <motion.div
        className="h-0.5 bg-primary/30 mt-6 origin-left"
        initial={{ scaleX: reducedMotion ? 1 : 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ delay: reducedMotion ? 0 : 0.5 + index * 0.1, duration: reducedMotion ? 0 : 0.6 }}
        viewport={{ once: true }}
      />
      <Link
        to={`/enquire?program=${encodeURIComponent(program.title)}`}
        className="mt-6 inline-flex items-center gap-2 font-body text-sm font-semibold text-primary hover:text-primary/90 transition-colors uppercase tracking-wider"
      >
        Enquire
        <span aria-hidden>→</span>
      </Link>
    </motion.div>
  );
};

const ProgramsSection = () => {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <section id="programs" className="py-24 bg-background relative overflow-hidden" ref={sectionRef}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-primary/[0.02] via-transparent to-primary/[0.02] pointer-events-none"
        style={{ y: bgY }}
      />
      <FlyingArrow className="top-20 left-0" delay={0.3} />
      <FlyingArrow className="bottom-16 right-0" delay={0.6} direction="left" />
      <AnimatedTarget className="top-12 right-12" size={100} delay={0.4} />
      <AnimatedTarget className="bottom-20 left-8" size={60} delay={0.8} />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: reducedMotion ? 0 : 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3 font-semibold">What We Offer</p>
          <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground">
            Archery Programs
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <ProgramCard key={program.title} program={program} index={i} reducedMotion={!!reducedMotion} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
