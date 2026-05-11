"use client";

import { ReactNode } from "react";
import { motion, useMotionValue } from "framer-motion";

type Props = {
  children: ReactNode;
};

export default function InteractiveText({ children }: Props) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  return (
    <motion.span
      onMouseMove={(e) => {
        const rect = (e.target as HTMLElement).getBoundingClientRect();
        mouseX.set(e.clientX - rect.left);
        mouseY.set(e.clientY - rect.top);
      }}
      className="relative inline-block text-white transition-colors duration-300 hover:text-main"
      style={{
        background: `radial-gradient(
          120px circle at ${mouseX.get()}px ${mouseY.get()}px,
          rgba(59,130,246,0.25),
          transparent 80%
        )`,
      }}
    >
      {children}
    </motion.span>
  );
}
