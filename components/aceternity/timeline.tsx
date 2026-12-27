"use client";
// Adapted from Aceternity UI "Timeline": site colours, no demo heading, resizes with content.
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

type TimelineEntry = { title: string; content: ReactNode };

export function Timeline({ data }: { data: TimelineEntry[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const beam = useTransform(scrollYProgress, [0, 1], [0, height]);

  return (
    <div className="relative">
      <ol ref={ref}>
        {data.map((item) => (
          <li key={item.title} className="flex flex-col pb-14 pl-10 md:flex-row md:gap-10 md:pb-24 md:pl-14">
            <div className="z-10 self-start md:sticky md:top-32 md:w-72 md:shrink-0">
              <span className="absolute -ml-10 mt-1 grid size-6 place-items-center rounded-full border border-line bg-night md:-ml-14">
                <span className="size-2 rounded-full bg-marigold" />
              </span>
              <p className="timeline-date">{item.title}</p>
            </div>
            <div className="w-full">{item.content}</div>
          </li>
        ))}
      </ol>
      <div className="absolute top-2 left-[11px] w-0.5 overflow-hidden bg-line" style={{ height }}>
        <motion.div
          style={{ height: beam }}
          className="w-full rounded-full bg-gradient-to-b from-sky to-marigold"
        />
      </div>
    </div>
  );
}
