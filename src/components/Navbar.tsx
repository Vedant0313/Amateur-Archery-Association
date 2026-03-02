import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import mainLogo from "@/assets/Main-Logo.jpeg";

const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Coach", href: "#coach", id: "coach" },
  { label: "Programs", href: "#programs", id: "programs" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Facilities", href: "#facilities", id: "facilities" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const Navbar = () => {
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = 200;
      const sectionsWithTop = sectionIds
        .map((id) => ({ id, offsetTop: document.getElementById(id)?.offsetTop ?? 0 }))
        .filter((s) => document.getElementById(s.id))
        .sort((a, b) => a.offsetTop - b.offsetTop);
      let current = sectionIds[0];
      for (const { id, offsetTop } of sectionsWithTop) {
        if (offsetTop <= scrollY + offset) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: reducedMotion ? 0 : -100 }}
      animate={{ y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <a href="#home" className="flex items-center gap-3 group">
          <motion.img
            src={mainLogo}
            alt="Amateur Archery Association"
            className="w-11 h-11 rounded-full object-cover border-2 border-primary/30 ring-2 ring-background"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
          <span className="font-display text-2xl font-bold tracking-widest text-foreground">
            Amateur Archery<span className="text-primary">.</span>Association
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`font-body text-sm font-semibold uppercase tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary after:transition-transform after:duration-300 ${
                  isActive
                    ? "text-primary after:scale-x-100 after:origin-left"
                    : "text-muted-foreground hover:text-primary after:scale-x-0 after:origin-right hover:after:scale-x-100 hover:after:origin-left"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <Link to="/enquire">
            <motion.span
              className="btn-hover inline-block bg-primary text-primary-foreground px-5 py-2 rounded-sm font-display text-sm tracking-wider glow"
              whileHover={reducedMotion ? undefined : { scale: 1.05 }}
              whileTap={reducedMotion ? undefined : { scale: 0.95 }}
            >
              Enquire Now
            </motion.span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-foreground"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: reducedMotion ? 1 : 0, height: reducedMotion ? "auto" : 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: reducedMotion ? 1 : 0, height: reducedMotion ? "auto" : 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.3 }}
            className="md:hidden bg-background/98 backdrop-blur-md border-t border-border"
          >
            <div className="flex flex-col items-center gap-4 py-6">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : i * 0.05 }}
                    className={`font-display text-lg tracking-wider transition-colors ${isActive ? "text-primary" : "text-foreground hover:text-primary"}`}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <Link
                to="/enquire"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-6 py-2.5 bg-primary text-primary-foreground rounded-sm font-display text-lg tracking-wider"
              >
                Enquire Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
