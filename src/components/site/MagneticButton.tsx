import { useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Wraps any child with a magnetic spring-based hover translation.
 * The outer motion.div moves toward the cursor; the inner child stays
 * as-is so Link/button semantics are fully preserved.
 *
 * Respects prefers-reduced-motion — if the user has that set, the
 * spring values stay at 0 and no motion is applied.
 */
export function MagneticButton({
  children,
  strength = 0.32,
  className = "",
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Tight, physical spring feel
  const springConfig = { stiffness: 400, damping: 22, mass: 0.6 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      // Bail on reduced-motion preference
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      // Cap movement at 8px regardless of strength setting
      const maxPx = 8;
      x.set(Math.max(-maxPx, Math.min(maxPx, (e.clientX - cx) * strength)));
      y.set(Math.max(-maxPx, Math.min(maxPx, (e.clientY - cy) * strength)));
    },
    [x, y, strength]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <motion.div
      ref={wrapperRef}
      style={{ x: springX, y: springY, display: "inline-flex" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}


