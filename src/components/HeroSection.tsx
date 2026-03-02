import { motion, AnimatePresence, useReducedMotion, type Easing } from "framer-motion";
import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import main1 from "@/assets/main1.jpg";
import main2 from "@/assets/main2.jpg";
import main3 from "@/assets/main3.jpg";

const ArcheryArrow3D = lazy(() => import("@/components/ArcheryArrow3D"));

const slides = [
  {
    image: main3,
    subtitle: "Elite Archery Training",
    title: ["Unleash Your", "Full Potential"],
    description: "World-class coaching, cutting-edge facilities, and personalized training programs designed to push your limits.",
  },
  {
    image: main2,
    subtitle: "Precision & Focus",
    title: ["Master The", "Art of Archery"],
    description: "From beginner fundamentals to competition-level precision, our programs are built for every stage of your journey.",
  },
  {
    image: main1,
    subtitle: "Champions Made Here",
    title: ["Train With", "The Best"],
    description: "Join a community of dedicated archers led by Olympic-level coaches with decades of experience.",
  },
];

const HeroSection = () => {
  const reducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  const ease: Easing = [0.25, 0.1, 0.25, 1];

  const imageVariants = reducedMotion
    ? { enter: () => ({ opacity: 1, scale: 1, x: 0 }), center: { opacity: 1, scale: 1, x: 0, transition: { duration: 0 } }, exit: () => ({ opacity: 1, scale: 1, x: 0, transition: { duration: 0 } }) }
    : {
        enter: (dir: number) => ({ opacity: 0, scale: 1.1, x: dir > 0 ? 100 : -100 }),
        center: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.8, ease } },
        exit: (dir: number) => ({ opacity: 0, scale: 1.05, x: dir > 0 ? -100 : 100, transition: { duration: 0.6 } }),
      };

  const textVariants = reducedMotion
    ? { enter: { opacity: 1, y: 0 }, center: () => ({ opacity: 1, y: 0, transition: { duration: 0 } }), exit: { opacity: 1, y: 0, transition: { duration: 0 } } }
    : {
        enter: { opacity: 0, y: 40 },
        center: (delay: number) => ({ opacity: 1, y: 0, transition: { delay, duration: 0.6, ease } }),
        exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
      };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Arrow Scene */}
      <Suspense fallback={null}>
        <ArcheryArrow3D />
      </Suspense>

      {/* Background Carousel */}
      <AnimatePresence custom={direction} mode="popLayout">
        <motion.div
          key={current}
          custom={direction}
          variants={imageVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.subtitle}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div key={current}>
            <motion.p
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              custom={0.1}
              className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4 font-semibold"
            >
              {slide.subtitle}
            </motion.p>

            <motion.h1
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              custom={0.25}
              className="font-display text-6xl md:text-8xl lg:text-9xl font-bold text-foreground leading-[0.95] mb-6"
            >
              {slide.title[0]}
              <br />
              <span className="text-gradient">{slide.title[1]}</span>
            </motion.h1>

            <motion.p
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              custom={0.4}
              className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-medium"
            >
              {slide.description}
            </motion.p>

            <motion.div
              variants={textVariants}
              initial="enter"
              animate="center"
              exit="exit"
              custom={0.55}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#programs"
                className="btn-hover bg-primary text-primary-foreground px-8 py-4 rounded-sm font-display text-lg tracking-wider hover:scale-105 transition-transform glow"
              >
                Explore Programs
              </a>
              <a
                href="#contact"
                className="border border-foreground/30 text-foreground px-8 py-4 rounded-sm font-display text-lg tracking-wider hover:border-primary hover:text-primary hover:scale-105 transition-all"
              >
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary transition-all hover:scale-110 backdrop-blur-sm bg-background/20"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={next}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary transition-all hover:scale-110 backdrop-blur-sm bg-background/20"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === current ? "w-10 bg-primary" : "w-4 bg-foreground/30 hover:bg-foreground/50"
            }`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: reducedMotion ? 0 : [0, 10, 0] }}
        transition={{ repeat: reducedMotion ? 0 : Infinity, duration: reducedMotion ? 0 : 2 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
