import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import coach1 from "@/assets/coach-1.jpg";
import coach2 from "@/assets/coach-2.jpg";
import coach3 from "@/assets/coach-3.jpg";
import coachA1 from "@/assets/coachA1.jpg";
import coachA2 from "@/assets/coachA2.jpeg";

const coaches = [
  { name: "Sanjay Kahurke", role: "Head Coach", image: coachA1, exp: "25+ Years" },
  { name: "Atharva Kahurke", role: "Coach", image: coachA2, exp: "5+ Years" },
  // { name: "Alex Torres", role: "Speed & Agility Specialist", image: coach3, exp: "10+ Years" },
];

const CoachesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="coaches" className="py-24 bg-card">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3">Meet The Team</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">Expert Coaches</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {coaches.map((coach, i) => {
            const cardRef = useRef(null);
            const cardInView = useInView(cardRef, { once: true, margin: "-50px" });
            return (
              <motion.div
                key={coach.name}
                ref={cardRef}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={cardInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="group relative overflow-hidden rounded-sm"
              >
                <div className="h-[450px]overflow-hidden">
                  <img
                    src={coach.image}
                    alt={coach.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-primary text-primary-foreground text-xs font-body font-semibold px-3 py-1 rounded-sm mb-3">
                    {coach.exp}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-foreground">{coach.name}</h3>
                  <p className="font-body text-sm text-muted-foreground">{coach.role}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoachesSection;
