"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (callback) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

export default function CustomCursor() {
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  return enabled ? <Cursor /> : null;
}

function Cursor() {
  const { t } = useLanguage();
  const [mode, setMode] = useState("default");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 450, damping: 35, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 450, damping: 35, mass: 0.6 });

  useEffect(() => {
    const root = document.documentElement;
    const move = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      root.classList.add("has-cursor");
    };
    const over = (event) => {
      const target = event.target;
      // Buttons and links inside a card win over the card's VIEW label.
      if (target.closest("[data-cursor='link'], button, a:not([data-cursor='view'])")) setMode("link");
      else if (target.closest("[data-cursor='view']")) setMode("view");
      else setMode("default");
    };
    const leave = () => setVisible(false);
    const reset = () => setMode("default");

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    document.addEventListener("click", reset);
    root.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("click", reset);
      root.removeEventListener("pointerleave", leave);
      root.classList.remove("has-cursor");
    };
  }, [x, y]);

  const size = mode === "view" ? 72 : mode === "link" ? 52 : 30;

  // Outer layers are positioned with physical left/top so RTL doesn't offset them.
  return (
    <div aria-hidden="true" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div className="cursor-layer" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="cursor-ring"
          animate={{
            width: size,
            height: size,
            backgroundColor: mode === "view" ? "rgba(255,106,61,1)" : "rgba(255,106,61,0)",
            borderColor: mode === "default" ? "rgba(255,255,255,0.35)" : "rgba(255,106,61,0.9)",
          }}
          transition={{ duration: 0.2 }}
        >
          {mode === "view" && <span className="cursor-label">{t.cursor.view}</span>}
        </motion.div>
      </motion.div>
      {mode !== "view" && (
        <motion.div className="cursor-layer" style={{ x, y }}>
          <div className="cursor-dot" />
        </motion.div>
      )}
    </div>
  );
}
