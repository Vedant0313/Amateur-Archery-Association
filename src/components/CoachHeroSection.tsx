import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Medal, Star, Flame, Trophy, Target, Dumbbell } from "lucide-react";
import { AnimatedBow, AnimatedCrosshair } from "@/components/ArcherySVGAnimations";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coachA1 from "@/assets/coachA1.jpg";
import coachA2 from "@/assets/coachA2.jpeg";

const coaches = [
  {
    name: "Sanjay Kahurke",
    role: "Head Coach",
    image: coachA1,
    bio: [
      "With over 25 years of experience in archery administration and coaching, Sanjay Kahurke has become one of Nagpur’s most respected leaders in the sport, serving as Secretary of the Nagpur District Archery Association and mentoring athletes to state and national success.",
    ],
    achievements: [
      { icon: Medal, label: "Nagpur Archery Head" },
      { icon: Users, label: "Athletes Trained", value: "100+" },
      // { icon: Award, label: "National Titles", value: "12" },
      { icon: Award, label: "Multiple National Titles" },
      { icon: Star, label: "Years Experience", value: "25+" },
    ],
    badge: { value: "25+", label: "Years of Excellence" },
  },
  {
    name: "Atharva Kahurke",
    role: "Training",
    image: coachA2,
    bio: [
    "a dedicated archery training coach with extensive experience both as a competitive player and as a mentor to aspiring athletes. Having represented and competed in multiple tournaments, he brings firsthand competitive insight and a strong winning record to his coaching philosophy." 
    ],
    achievements: [
      { icon: Dumbbell, label: "Training coach"},
      { icon: Trophy, label: "Multiple Tournament managed"},
      { icon: Target, label: "Students winning Rate", value: "97%" },
      { icon: Flame, label: "Years Experience", value: "5+" },
    ],
    badge: { value: "5+", label: "Years of Impact" },
  },
];

const CoachCard = ({ coach, index, reducedMotion }: { coach: typeof coaches[0]; index: number; reducedMotion?: boolean }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reversed = index % 2 !== 0;

  return (
    <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Image */}
      <motion.div
        initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : reversed ? 80 : -80 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: reducedMotion ? 0 : 0.8, ease: "easeOut" }}
        className={`relative ${reversed ? "lg:order-2" : ""}`}
      >
        <div className="h-[450px] overflow-hidden rounded-sm group">
          <motion.img
            src={coach.image}
            alt={coach.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            whileHover={reducedMotion ? undefined : { scale: 1.05 }}
            transition={{ duration: reducedMotion ? 0 : 0.6 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        </div>
        <motion.div
          initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.5 }}
          className={`absolute -bottom-6 ${reversed ? "-left-6" : "-right-6"} bg-primary rounded-sm p-6 hidden md:block`}
        >
          <span className="font-display text-4xl font-bold text-primary-foreground block">{coach.badge.value}</span>
          <span className="font-body text-xs text-primary-foreground/80 uppercase tracking-wider font-semibold">{coach.badge.label}</span>
        </motion.div>
      </motion.div>

      {/* Info */}
      <motion.div
        initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : reversed ? -80 : 80 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: reducedMotion ? 0 : 0.8, delay: reducedMotion ? 0 : 0.15, ease: "easeOut" }}
        className={reversed ? "lg:order-1" : ""}
      >
        <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3 font-semibold">
          Meet Your Coach
        </p>
        <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-4">
          {coach.name}
        </h2>
        <p className="font-body text-lg text-muted-foreground mb-2 italic">
          {coach.role}
        </p>
        {coach.bio.map((paragraph, i) => (
          <p key={i} className="font-body text-muted-foreground leading-relaxed mb-4">
            {paragraph}
          </p>
        ))}

        <div className="grid grid-cols-2 gap-4 mt-6">
          {coach.achievements.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: reducedMotion ? 0 : 0.4 + i * 0.12, duration: reducedMotion ? 0 : 0.5 }}
              whileHover={reducedMotion ? undefined : { scale: 1.03, borderColor: "hsl(25 95% 55% / 0.5)" }}
              className="bg-background border border-border rounded-sm p-4 flex items-center gap-4 transition-colors"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-sm flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                {item.value != null && item.value !== "" ? (
                  <>
                    <span className="font-display text-2xl font-bold text-foreground block">{item.value}</span>
                    <span className="font-body text-xs text-muted-foreground font-semibold">{item.label}</span>
                  </>
                ) : (
                  <span className="font-body text-sm font-semibold text-foreground">{item.label}</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const CoachHeroSection = () => {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section id="coach" className="py-16 bg-card relative overflow-hidden" ref={sectionRef}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] to-transparent pointer-events-none"
        style={{ y: bgY }}
      />
      <AnimatedBow className="top-16 left-4" size={160} delay={0.2} />
      <AnimatedBow className="bottom-16 right-4" size={140} delay={0.5} flip />
      <AnimatedCrosshair className="top-24 right-20" size={80} delay={0.4} />
      <AnimatedCrosshair className="bottom-32 left-20" size={50} delay={0.7} />
      <div className="container mx-auto px-6 space-y-16 relative z-10">
        {coaches.map((coach, i) => (
          <CoachCard key={coach.name} coach={coach} index={i} reducedMotion={!!reducedMotion} />
        ))}
      </div>
    </section>
  );
};

export default CoachHeroSection;
