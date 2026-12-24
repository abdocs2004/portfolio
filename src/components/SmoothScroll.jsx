"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (callback) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

// Keeps Lenis in step with wherever Next.js put the page after a route change.
function RouteSync() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    lenis.resize();
    lenis.scrollTo(window.scrollY, { immediate: true, force: true });
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({ children }) {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);

  // `root` drives the window itself, so children never remount.
  return (
    <>
      {!reduced && <ReactLenis root options={{ lerp: 0.1, anchors: true }} />}
      {!reduced && <RouteSync />}
      {children}
    </>
  );
}
