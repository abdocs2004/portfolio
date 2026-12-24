"use client";

import { MotionConfig } from "framer-motion";
import { LanguageProvider } from "../context/LanguageContext";
import SmoothScroll from "./SmoothScroll";
import CustomCursor from "./CustomCursor";

export default function Providers({ children }) {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          {children}
          <CustomCursor />
        </SmoothScroll>
      </MotionConfig>
    </LanguageProvider>
  );
}
