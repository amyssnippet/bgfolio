"use client";

import { useReducedMotion } from "motion/react";
import ScrollVelocity from "./reactbits/ScrollVelocity";

export default function ProjectMarquee({ names }: { names: string[] }) {
  const still = useReducedMotion();
  const third = Math.ceil(names.length / 3);
  const rows = [0, 1, 2].map((i) => names.slice(i * third, (i + 1) * third).join("   /   ") + "   /   ");
  return (
    <div className="marquee" aria-hidden="true">
      <ScrollVelocity texts={rows} velocity={still ? 0 : 45} numCopies={4} skewWithVelocity={4} />
    </div>
  );
}
