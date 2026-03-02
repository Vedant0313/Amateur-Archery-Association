import { motion, useInView, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { FlyingArrow, AnimatedTarget, AnimatedCrosshair } from "@/components/ArcherySVGAnimations";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import groundA1 from "@/assets/galleryA1.webp";
import groundA2 from "@/assets/galleryA2.webp";
import groundA3 from "@/assets/galleryA3.webp";
import groundA4 from "@/assets/galleryA4.jpg";
import groundA5 from "@/assets/galleryA5.jpg";
import groundA6 from "@/assets/galleryA6.jpeg";
import groundA7 from "@/assets/galleryA7.jpeg";
import groundA8 from "@/assets/galleryA8.jpeg";
import groundA9 from "@/assets/galleryA9.jpeg";



const images = [
  { src: groundA1, alt: "Archery academy outdoor range and training ground", span: "md:col-span-1 md:row-span-1" },
  { src: groundA2, alt: "Archers practicing at the academy facility", span: "md:col-span-1 md:row-span-1" },
  { src: groundA3, alt: "Youth archery training session in progress", span: "md:col-span-1 md:row-span-1" },
  { src: groundA4, alt: "Archery equipment and target setup at the range", span: "md:col-span-1 md:row-span-1" },
  { src: groundA5, alt: "Academy grounds and archery practice area", span: "md:col-span-1 md:row-span-1" },
  { src: groundA6, alt: "Academy grounds and archery practice area", span: "md:col-span-1 md:row-span-1" },
  { src: groundA7, alt: "Academy grounds and archery practice area", span: "md:col-span-1 md:row-span-1" },
  { src: groundA8, alt: "Academy grounds and archery practice area", span: "md:col-span-1 md:row-span-1" },
  { src: groundA9, alt: "Academy grounds and archery practice area", span: "md:col-span-1 md:row-span-1" },
];

const GallerySection = () => {
  const reducedMotion = useReducedMotion();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [lightbox, setLightbox] = useState<number | null>(null);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);

  return (
    <>
      <section id="gallery" className="py-24 bg-background relative overflow-hidden" ref={sectionRef}>
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-primary/[0.02] to-transparent pointer-events-none"
          style={{ y: bgY }}
        />
        <FlyingArrow className="top-16 left-0" delay={0.2} />
        <FlyingArrow className="bottom-12 right-0" delay={0.5} direction="left" />
        <AnimatedTarget className="bottom-8 right-16" size={70} delay={0.6} />
        <AnimatedCrosshair className="top-10 right-24" size={50} delay={0.3} />
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: reducedMotion ? 0 : 0.6 }}
            className="text-center mb-16"
          >
            <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-3 font-semibold">Our Moments</p>
            <h2 className="font-display text-5xl md:text-6xl font-bold text-foreground">Photo Gallery</h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[250px]">
            {images.map((img, i) => (
              <motion.div
                key={img.alt}
                initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.85 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: reducedMotion ? 0 : i * 0.1, duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
                whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                className={`${img.span} group relative overflow-hidden rounded-sm cursor-pointer`}
                onClick={() => setLightbox(i)}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/50 transition-all duration-500 flex items-center justify-center">
                  <motion.span
                    className="font-display text-lg text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-widest"
                    initial={false}
                  >
                    View
                  </motion.span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors hover:scale-110 transform"
            >
              <X size={32} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + images.length) % images.length); }}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-foreground/60 hover:text-primary transition-colors"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % images.length); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-foreground/60 hover:text-primary transition-colors"
            >
              <ChevronRight size={40} />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: reducedMotion ? 1 : 0, scale: reducedMotion ? 1 : 0.9 }}
              transition={{ duration: reducedMotion ? 0 : 0.3 }}
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-sm"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GallerySection;
