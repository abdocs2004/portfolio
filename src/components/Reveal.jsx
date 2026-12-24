"use client";

import { motion } from "framer-motion";

// Fades/slides a block in once when it enters the viewport. `delay` is in ms.
export default function Reveal({ children, as = "div", delay = 0, className = "", ...rest }) {
  const Tag = motion[as] ?? motion.div;

  return (
    <Tag
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
