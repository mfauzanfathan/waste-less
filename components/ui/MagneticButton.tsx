"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

export default function MagneticButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);

  const springConfig = {
    stiffness: 80,
    damping: 18,
    mass: 1,
  };

  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);
  const springScale = useSpring(scale, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = e.clientX - centerX;
    const offsetY = e.clientY - centerY;

    // 🔥 BOOSTED FEEL (ini kunci biar terasa)
    const strength = 0.18;

    x.set(offsetX * strength);
    y.set(offsetY * strength);

    rotateY.set(offsetX * 0.12);
    rotateX.set(-offsetY * 0.12);
  };

  const handleMouseEnter = () => {
    scale.set(1.04);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        x: springX,
        y: springY,
        rotateX: springRotateX,
        rotateY: springRotateY,
        scale: springScale,
        transformPerspective: 1000,
      }}
      className={`relative inline-flex cursor-pointer will-change-transform ${className}`}
    >
      {/* glow */}
      <div className="absolute inset-0 rounded-full bg-emerald-400/25 blur-2xl opacity-0 hover:opacity-100 transition duration-500" />

      {/* content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}