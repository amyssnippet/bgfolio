"use client";

import type { ReactNode } from "react";
import SpotlightCard from "./reactbits/SpotlightCard";

export default function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <SpotlightCard className={`card ${className}`} spotlightColor="#4fb3ff" intensity={0.22} spotlightSize={380}>
      {children}
    </SpotlightCard>
  );
}
