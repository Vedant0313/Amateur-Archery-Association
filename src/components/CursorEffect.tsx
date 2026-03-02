import { useEffect, useRef, useState } from "react";

const CursorEffect = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const isPointerRef = useRef(false);
  const mouseRef = useRef({ x: 0, y: 0 });
  const dotPosRef = useRef({ x: 0, y: 0 });
  const ringPosRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  isPointerRef.current = isPointer;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handlePointerCheck = () => {
      const target = document.elementFromPoint(mouseRef.current.x, mouseRef.current.y);
      const interactive = target?.closest("a, button, [role='button'], input, select, textarea, [data-cursor-pointer]");
      const next = !!interactive;
      isPointerRef.current = next;
      setIsPointer(next);
    };

    const animate = () => {
      const { x: mx, y: my } = mouseRef.current;
      const dot = dotPosRef.current;
      const ring = ringPosRef.current;

      // Dot follows cursor closely (fast lerp)
      dot.x += (mx - dot.x) * 0.35;
      dot.y += (my - dot.y) * 0.35;

      // Ring lags behind (slower lerp)
      ring.x += (mx - ring.x) * 0.12;
      ring.y += (my - ring.y) * 0.12;

      const dotScale = isPointerRef.current ? 0.5 : 1;
      const ringScale = isPointerRef.current ? 1.4 : 1;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${dot.x}px, ${dot.y}px) translate(-50%, -50%) scale(${dotScale})`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%) scale(${ringScale})`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousemove", handlePointerCheck);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousemove", handlePointerCheck);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible]);

  // Don't render on touch devices to avoid double cursor
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  if (isTouch) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed left-0 top-0 z-[9999]"
        aria-hidden
      >
        {/* Dot cursor */}
        <div
          ref={dotRef}
          className="absolute left-0 top-0 h-2 w-2 rounded-full bg-primary transition-opacity duration-150"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: "translate(-100%, -100%) translate(-50%, -50%)",
          }}
        />
        {/* Ring cursor */}
        <div
          ref={ringRef}
          className="absolute left-0 top-0 h-8 w-8 rounded-full border-2 border-primary/80 transition-opacity duration-150"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: "translate(-100%, -100%) translate(-50%, -50%)",
          }}
        />
      </div>
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          *, *::before, *::after { cursor: none !important; }
        }
      `}</style>
    </>
  );
};

export default CursorEffect;
