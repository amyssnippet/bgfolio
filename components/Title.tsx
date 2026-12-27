"use client";

import VariableProximity from "./reactbits/VariableProximity";

// Letters widen and gain weight as the pointer passes. Each line is animated on its own so words never reflow.
export default function Title({ lines }: { lines: string[] }) {
  return (
    <h1>
      {lines.map((line) => (
        <span className="title-line" key={line}>
          <VariableProximity
            label={line}
            fromFontVariationSettings="'wght' 600, 'wdth' 88"
            toFontVariationSettings="'wght' 800, 'wdth' 125"
            radius={190}
            falloff="gaussian"
            idleWave
          />{" "}
        </span>
      ))}
    </h1>
  );
}
