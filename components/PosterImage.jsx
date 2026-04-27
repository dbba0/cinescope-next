"use client";
import { useState } from "react";

function generateGradient(title) {
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return `linear-gradient(135deg, hsl(${hue}, 30%, 12%) 0%, hsl(${(hue + 40) % 360}, 20%, 8%) 100%)`;
}

export default function PosterImage({ src, title, className, initialClassName, children }) {
  const [error, setError] = useState(false);

  return (
    <div
      className={className}
      style={error ? { background: generateGradient(title) } : undefined}
      aria-label={`Affiche de ${title}`}
    >
      {error ? (
        <span className={initialClassName}>{title.charAt(0)}</span>
      ) : (
        <img
          src={src}
          alt={`Affiche de ${title}`}
          onError={() => setError(true)}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      )}
      {children}
    </div>
  );
}
