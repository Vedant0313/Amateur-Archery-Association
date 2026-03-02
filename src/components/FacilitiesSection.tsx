import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import facilityImg from "@/assets/facility.jpg";
import ground1 from "@/assets/ground1.webp";
import { CheckCircle } from "lucide-react";
import { AnimatedBow, AnimatedTarget, FlyingArrow } from "@/components/ArcherySVGAnimations";

const features = [
  // "Olympic-standard archery range (indoor & outdoor)",
  "Professional-grade bows and equipment room",
  "Arrow tuning and maintenance workshop",
  // "High-performance video analysis system",
  "Strength & conditioning training area",
  // "Athlete recovery and physiotherapy support",
    // "Electronic scoring system",
  "Advanced target distance setup (10m–90m)",
  // "Mental conditioning & focus training zone",
  "Customized bow fitting and calibration service",
  // "Sports psychology support",
  // "Biomechanics-based shooting analysis",
  // "Youth development training programs",
  // "Competition simulation arena",
  // "Professional coaching certification workshops",
  // "Equipment retail & pro shop",
  // "Indoor climate-controlled practice range",
  // "Performance tracking & athlete progress reports",
  // "Tournament hosting infrastructure",
  // "Strength endurance training equipment",
  "Beginner-to-elite structured training curriculum"
];


const FacilitiesSection = () => {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reducedMotion ? ["0%", "0%"] : ["-5%", "5%"]);

  return (
    <section id="facilities" className="py-24 bg-background relative overflow-hidden" ref={sectionRef}>
      <AnimatedBow className="top-12 right-6" size={130} delay={0.3} flip />
      <AnimatedTarget className="bottom-16 left-10" size={90} delay={0.5} />
      <FlyingArrow className="top-1/2 left-0" delay={0.7} />
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: reducedMotion ? 0 : 0.7, ease: "easeOut" }}
          >
            <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3 font-semibold">Where Champions Train</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6">
              Top Tier Facilities
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              Our 10,000 sq ft training ground is equipped with everything an athlete needs to reach peak performance.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: reducedMotion ? 0 : 0.3 + i * 0.1, duration: reducedMotion ? 0 : 0.4 }}
                  whileHover={reducedMotion ? undefined : { x: 4 }}
                  className="flex items-center gap-3 group cursor-default"
                >
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="font-body text-sm text-foreground font-medium">{f}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: reducedMotion ? 1 : 0, x: reducedMotion ? 0 : 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : 0.2, ease: "easeOut" }}
            className="relative overflow-hidden rounded-sm"
          >
            <motion.img
              src={ground1}
              alt="Modern sports facility"
              className="w-full"
              style={{ y: imgY }}
            />
            <motion.div
              initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: reducedMotion ? 0 : 0.6, duration: reducedMotion ? 0 : 0.5, type: "spring" }}
              className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary rounded-sm flex items-center justify-center"
            >
              <div className="text-center">
                <span className="font-display text-3xl font-bold text-primary-foreground block">10K</span>
                <span className="font-body text-xs text-primary-foreground/80 font-semibold">SQ FT</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;
