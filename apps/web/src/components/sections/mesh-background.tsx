// src/components/sections/mesh-background.tsx
"use client";

import { useEffect, useRef } from "react";

const PATH_COUNT = 20;

function generatePath(index: number) {
  const yBase = 60 + index * 22;
  const curveA = 40 + (index % 5) * 15;
  const curveB = 30 + (index % 7) * 12;
  return `M-200 ${yBase} C 300 ${yBase - curveA}, 700 ${yBase + curveB}, 1200 ${yBase - curveA / 2}, S 2000 ${yBase + curveB}, 2400 ${yBase}`;
}

export const MeshBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        containerRef.current?.style.setProperty("--mx", x.toString());
        containerRef.current?.style.setProperty("--my", y.toString());
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  const paths = Array.from({ length: PATH_COUNT }, (_, i) => i);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ "--mx": 0, "--my": 0 } as React.CSSProperties}
    >
      <svg
        className="h-full w-full opacity-[0.35]"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
      >
        {paths.map((i) => {
          const depth = 4 + (i % 6) * 3; // how much this layer reacts to the mouse
          return (
            <g
              key={i}
              style={{
                transform:
                  "translate(calc(var(--mx) * " +
                  depth +
                  "px), calc(var(--my) * " +
                  depth +
                  "px))",
                transition: "transform 0.4s ease-out",
              }}
            >
              <path
                d={generatePath(i)}
                fill="none"
                className={
                  i % 3 === 0
                    ? "text-primary"
                    : i % 3 === 1
                      ? "text-success"
                      : "text-muted-foreground"
                }
                stroke="currentColor"
                strokeWidth={0.6 + (i % 4) * 0.15}
                strokeOpacity={0.15 + (i % 5) * 0.06}
                style={{
                  animation: `path-drift ${14 + (i % 6) * 4}s ease-in-out infinite`,
                  animationDelay: `${(i % 5) * -3}s`,
                }}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};