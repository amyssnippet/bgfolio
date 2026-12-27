"use client";

import dynamic from "next/dynamic";

const NIGHT = "#06163a";
const SKY = "#4fb3ff";
const MARIGOLD = "#ffb627";

const Threads = dynamic(() => import("./reactbits/Threads"), { ssr: false });
const MetaBalls = dynamic(() => import("./reactbits/MetaBalls"), { ssr: false });
const Prism = dynamic(() => import("./reactbits/Prism"), { ssr: false });
const RippleGrid = dynamic(() => import("./reactbits/RippleGrid"), { ssr: false });
const MagnetLines = dynamic(() => import("./reactbits/MagnetLines"), { ssr: false });
const Galaxy = dynamic(() => import("./reactbits/Galaxy"), { ssr: false });
const Radar = dynamic(() => import("./reactbits/Radar"), { ssr: false });

// One physical phenomenon per page.
const fields = {
  signal: () => <Threads color={SKY} accentColor={MARIGOLD} enableMouseInteraction angle={0} amplitude={1.5} lineCount={70} />,
  nuclei: () => (
    <MetaBalls color={SKY} cursorBallColor={MARIGOLD} enableTransparency variant="contour" ballCount={14} cursorBallSize={2.5} />
  ),
  prism: () => <Prism glow={0.9} scale={3} timeScale={0.35} />,
  ripples: () => <RippleGrid color={SKY} tilt={50} cellSize={54} opacity={0.8} />,
  magnet: () => <MagnetLines lineColor={SKY} accentColor={MARIGOLD} mode="dipole" shape="needle" radius={420} spacing={38} idle />,
  sky: () => <Galaxy backgroundColor={NIGHT} hueShift={210} saturation={0.5} density={1.2} glowIntensity={0.35} speed={0.6} />,
  radar: () => <Radar color={SKY} centerX={0.72} scale={1.1} speed={0.6} />,
};

export type FieldName = keyof typeof fields;

export default function Field({ name }: { name: FieldName }) {
  return (
    <div className={`field field-${name}`} aria-hidden="true">
      {fields[name]()}
    </div>
  );
}
