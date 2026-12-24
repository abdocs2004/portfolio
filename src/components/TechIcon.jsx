"use client";

import { useState } from "react";

// Technology logo from the Simple Icons CDN. If a slug 404s, shows a short
// monogram (the full name is already printed next to it where it matters).
export default function TechIcon({ icon, color = "F2F0EB", name, size = 28, showLabel = false }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="inline-flex items-center gap-2">
      {failed ? (
        <span
          role="img"
          aria-label={name}
          className="inline-flex items-center justify-center rounded font-mono text-[10px] font-bold uppercase bg-white/10"
          style={{ width: size, height: size }}
        >
          {name.slice(0, 2)}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://cdn.simpleicons.org/${icon}/${color}`}
          alt={name}
          width={size}
          height={size}
          loading="lazy"
          onError={() => setFailed(true)}
          style={{ width: size, height: size, objectFit: "contain" }}
        />
      )}
      {showLabel && <span className="text-sm text-muted">{name}</span>}
    </span>
  );
}
