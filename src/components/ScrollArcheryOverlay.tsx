import { createPortal } from "react-dom";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";
import { useState, useEffect } from "react";

const BOW_OFFSET_LEFT = 24;
const BOW_OFFSET_TOP = 88;
const TARGET_OFFSET_RIGHT = 24;
const TARGET_OFFSET_BOTTOM = 24;
const TARGET_SIZE = 80;
const ARROW_WIDTH = 120;
const ARROW_HEIGHT = 20;

function useViewportSize() {
  const [size, setSize] = useState(() =>
    typeof window !== "undefined"
      ? { width: window.innerWidth, height: window.innerHeight }
      : { width: 0, height: 0 }
  );
  useEffect(() => {
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return size;
}

export default function ScrollArcheryOverlay() {
  const reducedMotion = useReducedMotion();
  const { width: vw, height: vh } = useViewportSize();
  const { scrollYProgress } = useScroll();

  const startX = BOW_OFFSET_LEFT + 36;
  const startY = BOW_OFFSET_TOP + 50;
  const endX = vw > 0 ? vw - TARGET_OFFSET_RIGHT - TARGET_SIZE / 2 - ARROW_WIDTH / 2 : startX;
  const endY = vh > 0 ? vh - TARGET_OFFSET_BOTTOM - TARGET_SIZE / 2 - ARROW_HEIGHT / 2 : startY;

  // Path: right → down → left → down → right → left end → down → right to target
  const drop1 = Math.min(80, vh * 0.1);
  const drop2 = Math.min(160, vh * 0.22);
  const pathProgress = [0, 0.12, 0.22, 0.35, 0.45, 0.65, 0.73, 0.82, 1];
  const pathX = [startX, endX, endX, startX, startX, endX, startX, startX, endX];
  const pathY = [
    startY,
    startY,
    startY + drop1,
    startY + drop1,
    startY + drop2,
    startY + drop2,
    startY + drop2,
    endY,
    endY,
  ];
  const pathRotate = [0, 0, 90, 180, 90, 0, 180, 90, 0];

  const arrowX = useTransform(scrollYProgress, pathProgress, pathX);
  const arrowY = useTransform(scrollYProgress, pathProgress, pathY);
  const turnWindow = 0.025;
  const arrowRotate = useTransform(scrollYProgress, (v) => {
    const lerp = (from: number, to: number, t: number) => from + t * (to - from);
    if (v <= pathProgress[1] - turnWindow) return pathRotate[0];
    if (v < pathProgress[1] + turnWindow) {
      const t = (v - (pathProgress[1] - turnWindow)) / (2 * turnWindow);
      return lerp(pathRotate[0], pathRotate[2], t);
    }
    if (v <= pathProgress[2] - turnWindow) return pathRotate[2];
    if (v < pathProgress[2] + turnWindow) {
      const t = (v - (pathProgress[2] - turnWindow)) / (2 * turnWindow);
      return lerp(pathRotate[2], pathRotate[3], t);
    }
    if (v <= pathProgress[3] - turnWindow) return pathRotate[3];
    if (v < pathProgress[3] + turnWindow) {
      const t = (v - (pathProgress[3] - turnWindow)) / (2 * turnWindow);
      return lerp(pathRotate[3], pathRotate[4], t);
    }
    if (v <= pathProgress[4] - turnWindow) return pathRotate[4];
    if (v < pathProgress[4] + turnWindow) {
      const t = (v - (pathProgress[4] - turnWindow)) / (2 * turnWindow);
      return lerp(pathRotate[4], pathRotate[5], t);
    }
    if (v <= pathProgress[5] - turnWindow) return pathRotate[5];
    if (v < pathProgress[5] + turnWindow) {
      const t = (v - (pathProgress[5] - turnWindow)) / (2 * turnWindow);
      return lerp(pathRotate[5], pathRotate[6], t);
    }
    if (v <= pathProgress[6] - turnWindow) return pathRotate[6];
    if (v < pathProgress[6] + turnWindow) {
      const t = (v - (pathProgress[6] - turnWindow)) / (2 * turnWindow);
      return lerp(pathRotate[6], pathRotate[7], t);
    }
    if (v <= pathProgress[7] - turnWindow) return pathRotate[7];
    if (v < pathProgress[7] + turnWindow) {
      const t = (v - (pathProgress[7] - turnWindow)) / (2 * turnWindow);
      return lerp(pathRotate[7], pathRotate[8], t);
    }
    return pathRotate[8];
  });

  const hitProgress = useTransform(scrollYProgress, [0.92, 1], [0, 1]);

  if (reducedMotion) return null;

  const overlay = (
    <div
      className="fixed inset-0 z-[30] pointer-events-none overflow-hidden"
      aria-hidden
    >
      {/* Bow fixed at top-left of viewport (portal keeps it fixed when scrolling) */}
      <svg
        width={60}
        height={120}
        viewBox="0 0 50 120"
        className="text-primary origin-center"
        style={{
          position: "fixed",
          left: BOW_OFFSET_LEFT,
          top: BOW_OFFSET_TOP,
          opacity: 0.9,
          transform: "scaleX(-1)",
          transformOrigin: "left center",
        }}
      >
        <path
          d="M 35 10 Q 5 60 35 110"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <line
          x1="35"
          y1="10"
          x2="35"
          y2="110"
          stroke="currentColor"
          strokeWidth="1"
          className="text-foreground"
        />
      </svg>

      {/* Arrow: position and rotation driven by scroll */}
      <motion.svg
        width={ARROW_WIDTH}
        height={ARROW_HEIGHT}
        viewBox="0 0 120 20"
        className="absolute text-primary origin-center"
        style={{
          x: arrowX,
          y: arrowY,
          rotate: arrowRotate,
          left: 0,
          top: 0,
        }}
      >
        <line
          x1="0"
          y1="10"
          x2="95"
          y2="10"
          stroke="currentColor"
          strokeWidth="2"
        />
        <polygon points="95,4 115,10 95,16" fill="currentColor" />
        <line x1="8" y1="2" x2="18" y2="10" stroke="currentColor" strokeWidth="1.5" />
        <line x1="8" y1="18" x2="18" y2="10" stroke="currentColor" strokeWidth="1.5" />
      </motion.svg>

      {/* Target at bottom-right with hit reaction */}
      <TargetWithHit hitProgress={hitProgress} />
    </div>
  );

  if (typeof document !== "undefined" && document.body) {
    return createPortal(overlay, document.body);
  }
  return overlay;
}

function TargetWithHit({ hitProgress }: { hitProgress: MotionValue<number> }) {
  const r = TARGET_SIZE / 2;
  const rings = [
    { radius: r, color: "hsl(var(--foreground) / 0.06)" },
    { radius: r * 0.75, color: "hsl(var(--primary) / 0.08)" },
    { radius: r * 0.5, color: "hsl(var(--primary) / 0.12)" },
    { radius: r * 0.25, color: "hsl(var(--primary) / 0.18)" },
  ];

  const targetScale = useTransform(hitProgress, (v) => 1 + v * 0.08);
  const rippleOpacity = useTransform(hitProgress, (v) => v * 0.4);
  const rippleScale = useTransform(hitProgress, (v) => 1 + v * 0.3);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        right: TARGET_OFFSET_RIGHT,
        bottom: TARGET_OFFSET_BOTTOM,
        scale: targetScale,
      }}
    >
      <svg
        width={TARGET_SIZE}
        height={TARGET_SIZE}
        viewBox={`0 0 ${TARGET_SIZE} ${TARGET_SIZE}`}
        className="text-foreground"
      >
        {rings.map((ring, i) => (
          <circle
            key={i}
            cx={r}
            cy={r}
            r={ring.radius - 1}
            fill="none"
            stroke={ring.color}
            strokeWidth="2"
          />
        ))}
        <circle cx={r} cy={r} r={4} fill="hsl(var(--primary))" />
      </svg>
      {/* Hit ripple */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-primary opacity-0"
        style={{
          opacity: rippleOpacity,
          scale: rippleScale,
        }}
      />
    </motion.div>
  );
}
