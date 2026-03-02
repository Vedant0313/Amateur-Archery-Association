import { motion } from "framer-motion";

// Animated arrow that flies across a section
export const FlyingArrow = ({
  className = "",
  delay = 0,
  direction = "right",
}: {
  className?: string;
  delay?: number;
  direction?: "right" | "left";
}) => {
  const isRight = direction === "right";
  return (
    <motion.svg
      width="120"
      height="20"
      viewBox="0 0 120 20"
      className={`absolute pointer-events-none ${className}`}
      initial={{ x: isRight ? -150 : 150, opacity: 0 }}
      whileInView={{ x: 0, opacity: 0.15 }}
      transition={{ duration: 1.5, delay, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* Shaft */}
      <line x1={isRight ? 0 : 120} y1="10" x2={isRight ? 95 : 25} y2="10" stroke="currentColor" strokeWidth="2" className="text-primary" />
      {/* Arrowhead */}
      <polygon
        points={isRight ? "95,4 115,10 95,16" : "25,4 5,10 25,16"}
        fill="currentColor"
        className="text-primary"
      />
      {/* Fletching */}
      <line x1={isRight ? 8 : 112} y1="2" x2={isRight ? 18 : 102} y2="10" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
      <line x1={isRight ? 8 : 112} y1="18" x2={isRight ? 18 : 102} y2="10" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
    </motion.svg>
  );
};

// Animated target with pulsing rings
export const AnimatedTarget = ({
  className = "",
  size = 80,
  delay = 0,
}: {
  className?: string;
  size?: number;
  delay?: number;
}) => {
  const r = size / 2;
  const rings = [
    { radius: r, color: "hsl(var(--foreground) / 0.06)" },
    { radius: r * 0.75, color: "hsl(var(--primary) / 0.08)" },
    { radius: r * 0.5, color: "hsl(var(--primary) / 0.12)" },
    { radius: r * 0.25, color: "hsl(var(--primary) / 0.18)" },
  ];

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`absolute pointer-events-none ${className}`}
      initial={{ scale: 0, opacity: 0, rotate: -20 }}
      whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 0.8, delay, type: "spring", stiffness: 150 }}
      viewport={{ once: true }}
    >
      {rings.map((ring, i) => (
        <motion.circle
          key={i}
          cx={r}
          cy={r}
          r={ring.radius - 1}
          fill="none"
          stroke={ring.color}
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1, delay: delay + i * 0.15 }}
          viewport={{ once: true }}
        />
      ))}
      {/* Bullseye */}
      <motion.circle
        cx={r}
        cy={r}
        r={4}
        fill="hsl(var(--primary))"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: delay + 0.6, type: "spring" }}
        viewport={{ once: true }}
      />
    </motion.svg>
  );
};

// Animated bow shape
export const AnimatedBow = ({
  className = "",
  size = 120,
  delay = 0,
  flip = false,
}: {
  className?: string;
  size?: number;
  delay?: number;
  flip?: boolean;
}) => (
  <motion.svg
    width={size * 0.5}
    height={size}
    viewBox="0 0 50 120"
    className={`absolute pointer-events-none ${className}`}
    style={{ transform: flip ? "scaleX(-1)" : undefined }}
    initial={{ opacity: 0, x: flip ? 30 : -30 }}
    whileInView={{ opacity: 0.12, x: 0 }}
    transition={{ duration: 1, delay }}
    viewport={{ once: true }}
  >
    {/* Bow limb */}
    <motion.path
      d="M 35 10 Q 5 60 35 110"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      className="text-primary"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 1.2, delay }}
      viewport={{ once: true }}
    />
    {/* Bowstring */}
    <motion.line
      x1="35"
      y1="10"
      x2="35"
      y2="110"
      stroke="currentColor"
      strokeWidth="1"
      className="text-foreground"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 0.8, delay: delay + 0.3 }}
      viewport={{ once: true }}
    />
  </motion.svg>
);

// Crosshair / scope animation
export const AnimatedCrosshair = ({
  className = "",
  size = 60,
  delay = 0,
}: {
  className?: string;
  size?: number;
  delay?: number;
}) => {
  const r = size / 2;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={`absolute pointer-events-none ${className}`}
      initial={{ opacity: 0, scale: 1.5 }}
      whileInView={{ opacity: 0.15, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
    >
      <motion.circle
        cx={r}
        cy={r}
        r={r - 4}
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 1, delay }}
        viewport={{ once: true }}
      />
      <line x1={r} y1="2" x2={r} y2={size - 2} stroke="hsl(var(--primary))" strokeWidth="1" />
      <line x1="2" y1={r} x2={size - 2} y2={r} stroke="hsl(var(--primary))" strokeWidth="1" />
    </motion.svg>
  );
};
