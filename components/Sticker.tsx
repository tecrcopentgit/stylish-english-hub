"use client";
import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

type Props = {
  x: MotionValue<number>;
  y: MotionValue<number>;
  /** larger = closer to the viewer, so it shifts more with the pointer */
  depth: number;
  from: [number, number];
  delay?: number;
  idle?: "bob" | "drift" | "twinkle" | "rock";
  className: string;
  children: ReactNode;
};

/** A sticker that is thrown in on load, floats, follows the pointer, and can be dragged. */
export default function Sticker({ x, y, depth, from, delay = 0, idle = "bob", className, children }: Props) {
  const still = useReducedMotion();
  // The server cannot know the visitor's motion setting, so dragging is switched on
  // only after the page has loaded. This keeps server and browser HTML identical.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const canDrag = ready && !still;
  const px = useSpring(useTransform(x, (v) => (still ? 0 : v * depth)), { stiffness: 60, damping: 14 });
  const py = useSpring(useTransform(y, (v) => (still ? 0 : v * depth)), { stiffness: 60, damping: 14 });

  return (
    <motion.div className={`absolute z-0 ${className}`} style={{ x: px, y: py }} aria-hidden="true">
      <motion.div
        initial={{ x: from[0], y: from[1], rotate: from[0] / 8, opacity: 0 }}
        animate={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 11, mass: 1.1, delay }}
      >
        <motion.div
          drag={canDrag}
          dragSnapToOrigin
          dragElastic={0.5}
          dragTransition={{ bounceStiffness: 260, bounceDamping: 12 }}
          whileDrag={{ scale: 1.08, rotate: 6 }}
          className="cursor-grab touch-pan-y active:cursor-grabbing"
        >
          <div className={idle} style={{ animationDelay: `${-delay * 5}s` }}>{children}</div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
